import { Check, Copy } from "@phosphor-icons/react";
import { Button, Icon } from "@skeletal";
import { useEffect, useState } from "react";
import { copyText } from "@/docs/code";

export type PackageManager = "pnpm" | "npm" | "yarn" | "bun";

const MANAGERS: PackageManager[] = ["pnpm", "npm", "yarn", "bun"];
const STORAGE_KEY = "skeletal:pm";
const CHANGE_EVENT = "skeletal:pm-change";

function isPackageManager(value: string | null): value is PackageManager {
  return value === "pnpm" || value === "npm" || value === "yarn" || value === "bun";
}

function readPackageManager(): PackageManager {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return isPackageManager(stored) ? stored : "pnpm";
  } catch {
    return "pnpm";
  }
}

/** Shared, persisted package-manager choice used by every install snippet. */
export function usePackageManager(): [PackageManager, (pm: PackageManager) => void] {
  const [pm, setPmState] = useState<PackageManager>(readPackageManager);

  useEffect(() => {
    const onChange = () => setPmState(readPackageManager());
    window.addEventListener(CHANGE_EVENT, onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener(CHANGE_EVENT, onChange);
      window.removeEventListener("storage", onChange);
    };
  }, []);

  const setPm = (next: PackageManager) => {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage unavailable — still update the in-memory choice */
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
    setPmState(next);
  };

  return [pm, setPm];
}

export function installCommand(pm: PackageManager, packages: string): string {
  switch (pm) {
    case "pnpm":
      return `pnpm add ${packages}`;
    case "npm":
      return `npm install ${packages}`;
    case "yarn":
      return `yarn add ${packages}`;
    case "bun":
      return `bun add ${packages}`;
  }
}

export function PmTabs({ packages = "@vikram-hegde/skeletal @phosphor-icons/react" }: { packages?: string }) {
  const [pm, setPm] = usePackageManager();
  const [copied, setCopied] = useState(false);
  const command = installCommand(pm, packages);

  const copy = async () => {
    await copyText(command);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="docs-pm-tabs">
      <div className="docs-pm-tabs__list" role="tablist" aria-label="Package manager">
        {MANAGERS.map((manager) => (
          <button
            key={manager}
            type="button"
            role="tab"
            aria-selected={manager === pm}
            className="docs-pm-tabs__tab"
            onClick={() => setPm(manager)}
          >
            {manager}
          </button>
        ))}
      </div>
      <div className="docs-pm-tabs__panel">
        <code>{command}</code>
        <Button variant="ghost" size="sm" onClick={copy} aria-label="Copy install command">
          <Icon name={copied ? Check : Copy} size={14} />
          {copied ? "Copied" : "Copy"}
        </Button>
      </div>
    </div>
  );
}
