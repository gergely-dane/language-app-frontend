"use client";

import {
  type Icon,
  IconCircleCheck,
  IconCircleX,
  IconInfoCircle,
} from "@tabler/icons-react";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  ACTION_ALERT_DURATION_MS,
  ALERT_DURATION_MS,
  ALERT_FADE_MS,
} from "@/constants";
import { cn } from "@/lib/utils";

type AlertCloseReason = "timeout" | "action" | "replaced" | "dismissed";

type AlertOptions = {
  title: string;
  message?: string;
  variant?: "default" | "destructive" | "neutral";
  icon?: Icon;
  action?: { label: string; onClick: () => void };
  onClose?: (reason: AlertCloseReason) => void;
};

type ActiveAlert = AlertOptions & { id: number };

type AlertContextProps = {
  showAlert: (options: AlertOptions) => void;
  dismissAlert: () => void;
};

const AlertContext = createContext<AlertContextProps | undefined>(undefined);

const DEFAULT_ICONS: Record<NonNullable<AlertOptions["variant"]>, Icon> = {
  default: IconCircleCheck,
  destructive: IconCircleX,
  neutral: IconInfoCircle,
};

export const AlertProvider = ({ children }: { children: ReactNode }) => {
  const [alert, setAlert] = useState<ActiveAlert | null>(null);
  const [visible, setVisible] = useState(false);

  const activeRef = useRef<ActiveAlert | null>(null);
  const nextIdRef = useRef(0);
  const hideTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const removeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const remainingMsRef = useRef(0);
  const startedAtRef = useRef(0);

  const clearHideTimeout = () => {
    if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
    hideTimeoutRef.current = null;
  };

  const close = useCallback((reason: AlertCloseReason) => {
    const active = activeRef.current;
    if (!active) return;

    activeRef.current = null;
    clearHideTimeout();
    setVisible(false);

    removeTimeoutRef.current = setTimeout(() => {
      setAlert((current) => (current?.id === active.id ? null : current));
    }, ALERT_FADE_MS);

    active.onClose?.(reason);
  }, []);

  const startHideTimeout = useCallback(() => {
    clearHideTimeout();
    startedAtRef.current = Date.now();
    hideTimeoutRef.current = setTimeout(
      () => close("timeout"),
      remainingMsRef.current,
    );
  }, [close]);

  const showAlert = useCallback(
    (options: AlertOptions) => {
      close("replaced");
      if (removeTimeoutRef.current) clearTimeout(removeTimeoutRef.current);

      const next = { ...options, id: nextIdRef.current++ };
      activeRef.current = next;
      remainingMsRef.current = options.action
        ? ACTION_ALERT_DURATION_MS
        : ALERT_DURATION_MS;

      setAlert(next);
      setVisible(true);
      startHideTimeout();
    },
    [close, startHideTimeout],
  );

  const dismissAlert = useCallback(() => close("dismissed"), [close]);

  const pause = () => {
    if (!activeRef.current || !hideTimeoutRef.current) return;

    clearHideTimeout();
    remainingMsRef.current = Math.max(
      0,
      remainingMsRef.current - (Date.now() - startedAtRef.current),
    );
  };

  const resume = () => {
    if (!activeRef.current || hideTimeoutRef.current) return;
    startHideTimeout();
  };

  const value = useMemo(
    () => ({ showAlert, dismissAlert }),
    [showAlert, dismissAlert],
  );

  const variant = alert?.variant ?? "default";
  const AlertIcon = alert?.icon ?? DEFAULT_ICONS[variant];

  return (
    <AlertContext.Provider value={value}>
      {children}

      {alert && (
        <div
          className={cn(
            "fixed right-6 bottom-6 z-50 transition-opacity duration-500 max-lg:inset-x-3 max-lg:bottom-[calc(env(safe-area-inset-bottom)+4.75rem)]",
            visible ? "opacity-100" : "pointer-events-none opacity-0",
          )}
          onPointerEnter={pause}
          onPointerLeave={resume}
          onFocus={pause}
          onBlur={resume}
        >
          <Alert
            className={cn(
              alert.action &&
                "has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr_auto]",
            )}
            variant={variant}
          >
            <AlertIcon
              className={cn(variant === "default" && "text-success")}
            />

            <AlertTitle>{alert.title}</AlertTitle>

            {alert.message && (
              <AlertDescription>{alert.message}</AlertDescription>
            )}

            {alert.action && (
              <Button
                className="col-start-3 row-span-2 row-start-1 -my-1 ml-2 self-center"
                variant="outline"
                size="sm"
                onClick={() => {
                  alert.action?.onClick();
                  close("action");
                }}
              >
                {alert.action.label}
              </Button>
            )}
          </Alert>
        </div>
      )}
    </AlertContext.Provider>
  );
};

export const useAlert = () => {
  const context = useContext(AlertContext);

  if (!context) {
    throw new Error("useAlert must be used within an AlertProvider");
  }

  return context;
};
