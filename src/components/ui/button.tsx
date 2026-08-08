"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRight, Loader2 } from "lucide-react";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold tracking-tight transition-[transform,box-shadow,background-color,color,border-color] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 shrink-0 overflow-hidden",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground shadow-[0_18px_40px_rgba(37,99,235,0.22)] hover:shadow-[0_24px_60px_rgba(37,99,235,0.28)] hover:-translate-y-0.5 active:translate-y-0",
        secondary:
          "bg-white/70 text-foreground backdrop-blur-[18px] border border-white/50 shadow-[0_16px_36px_rgba(2,8,23,0.10)] hover:-translate-y-0.5 hover:shadow-[0_24px_60px_rgba(2,8,23,0.14)] active:translate-y-0",
        ghost:
          "text-foreground hover:bg-black/[0.04] active:bg-black/[0.06]",
        outline:
          "border border-black/[0.08] bg-white/40 text-foreground shadow-[0_16px_36px_rgba(2,8,23,0.08)] backdrop-blur-[18px] hover:-translate-y-0.5 hover:shadow-[0_24px_60px_rgba(2,8,23,0.12)]",
        glass:
          "border border-white/55 bg-white/55 text-foreground shadow-[0_16px_36px_rgba(2,8,23,0.10)] backdrop-blur-[18px] hover:-translate-y-0.5 hover:shadow-[0_24px_60px_rgba(2,8,23,0.14)]",
        gradient:
          "text-primary-foreground shadow-[0_18px_40px_rgba(37,99,235,0.22)] hover:-translate-y-0.5 hover:shadow-[0_24px_60px_rgba(37,99,235,0.28)] active:translate-y-0 before:absolute before:inset-0 before:bg-[linear-gradient(135deg,#2563EB,#60A5FA)]",
        cta: "text-primary-foreground shadow-[0_18px_40px_rgba(37,99,235,0.22)] hover:-translate-y-0.5 hover:shadow-[0_24px_60px_rgba(37,99,235,0.28)] active:translate-y-0 before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_var(--spot-x,50%)_var(--spot-y,35%),rgba(96,165,250,0.65),rgba(37,99,235,0.95))]",
      },
      size: {
        sm: "h-10 px-5",
        md: "h-12 px-7",
        lg: "h-14 px-8 text-base",
        icon: "h-11 w-11",
      },
      withArrow: {
        true: "group",
        false: "",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
      withArrow: false,
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
  withArrow?: boolean;
  ripple?: boolean;
  magnetic?: boolean;
}

type Ripple = { id: number; x: number; y: number };

export const Button = React.forwardRef<HTMLElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      loading,
      withArrow,
      ripple = true,
      magnetic = true,
      disabled,
      onPointerMove,
      onPointerLeave,
      onClick,
      children,
      ...props
    },
    ref
  ) => {
    const [ripples, setRipples] = React.useState<Ripple[]>([]);
    const localRef = React.useRef<HTMLElement | null>(null);

    const setSpot = React.useCallback((e: React.PointerEvent<HTMLElement>) => {
      if (!magnetic) return;
      const el = e.currentTarget as HTMLElement;
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      el.style.setProperty("--spot-x", `${x}%`);
      el.style.setProperty("--spot-y", `${y}%`);
    }, [magnetic]);

    const onInternalPointerMove = (e: React.PointerEvent<HTMLElement>) => {
      setSpot(e);
      onPointerMove?.(
        e as unknown as React.PointerEvent<HTMLButtonElement>
      );
    };

    const onInternalPointerLeave = (e: React.PointerEvent<HTMLElement>) => {
      if (magnetic) {
        const el = e.currentTarget as HTMLElement;
        el.style.setProperty("--spot-x", "50%");
        el.style.setProperty("--spot-y", "35%");
      }
      onPointerLeave?.(
        e as unknown as React.PointerEvent<HTMLButtonElement>
      );
    };

    const onInternalClick = (e: React.MouseEvent<HTMLElement>) => {
      if (ripple && !loading && !disabled) {
        const el = e.currentTarget as HTMLElement;
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const id = Date.now() + Math.floor(Math.random() * 1000);
        setRipples((prev) => [...prev, { id, x, y }].slice(-3));
        window.setTimeout(() => {
          setRipples((prev) => prev.filter((r) => r.id !== id));
        }, 700);
      }
      onClick?.(e as unknown as React.MouseEvent<HTMLButtonElement>);
    };

    const baseClassName = cn(
      buttonVariants({ variant, size, withArrow, className })
    );

    const label = asChild
      ? (React.Children.only(children) as React.ReactElement<{ children?: React.ReactNode }>).props
          .children
      : children;

    const inner = (
      <>
        <span
          className={cn(
            "relative z-[1] inline-flex items-center gap-2",
            variant === "gradient" || variant === "cta"
              ? "text-primary-foreground"
              : ""
          )}
        >
          {loading ? <Loader2 className="size-4 animate-spin" /> : null}
          <span className={cn(loading ? "opacity-70" : "")}>{label}</span>
          {withArrow ? (
            <ArrowRight className="size-4 translate-x-0 transition-transform group-hover:translate-x-0.5" />
          ) : null}
        </span>

        {variant === "gradient" || variant === "cta" ? (
          <span className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.20),transparent)]" />
        ) : null}

        <span className="pointer-events-none absolute inset-0 bg-[url('/noise.svg')] opacity-[0.14] mix-blend-overlay" />

        {ripples.map((r) => (
          <span
            key={r.id}
            className="pointer-events-none absolute z-[0] size-64 rounded-full bg-white/60 blur-[1px] animate-ripple"
            style={{ left: r.x, top: r.y }}
          />
        ))}
      </>
    );

    const setRef = (node: HTMLElement | null) => {
      localRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref)
        (ref as React.MutableRefObject<HTMLElement | null>).current = node;
    };

    if (asChild) {
      const child = React.Children.only(children) as React.ReactElement<{
        className?: string;
        children?: React.ReactNode;
        onPointerMove?: React.PointerEventHandler<HTMLElement>;
        onPointerLeave?: React.PointerEventHandler<HTMLElement>;
        onClick?: React.MouseEventHandler<HTMLElement>;
      }>;

      return React.cloneElement(child, {
        className: cn(baseClassName, child.props.className),
        onPointerMove: onInternalPointerMove,
        onPointerLeave: onInternalPointerLeave,
        onClick: onInternalClick,
        children: inner,
      });
    }

    return (
      <button
        className={baseClassName}
        ref={setRef as unknown as React.Ref<HTMLButtonElement>}
        disabled={disabled || loading}
        onPointerMove={onInternalPointerMove}
        onPointerLeave={onInternalPointerLeave}
        onClick={onInternalClick}
        {...props}
      >
        {inner}
      </button>
    );
  }
);


Button.displayName = "Button";
