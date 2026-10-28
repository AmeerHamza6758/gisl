"use client";

import React from "react";
import Link from "next/link";
import "./Button.css";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "outline-dark"
  | "outline-gray"
  | "neutral"
  | "ghost";
export type ButtonSize = "sm" | "md" | "lg" | "xl";

export const BUTTON_ICON_SIZES: Record<ButtonSize, number> = {
  sm: 16,
  md: 20,
  lg: 24,
  xl: 32,
};

export interface ArrowRightIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | "16px" | "20px" | "24px" | "32px";
}

export function ArrowRightIcon({
  size = 20,
  className = "",
  stroke = "currentColor",
  ...props
}: ArrowRightIconProps) {
  const numericSize =
    typeof size === "string" ? parseInt(size, 10) || 20 : size;

  if (numericSize <= 16) {
    return (
      <svg
        width={numericSize}
        height={numericSize}
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
        {...props}
      >
        <path
          d="M3.33398 8.00065H12.6673M8.00065 12.6673L12.6673 8.00065L8.00065 3.33398"
          stroke={stroke}
          strokeWidth="1.33333"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (numericSize <= 20) {
    return (
      <svg
        width={numericSize}
        height={numericSize}
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
        {...props}
      >
        <path
          d="M4.16602 9.99935H15.8327M9.99935 15.8327L15.8327 9.99935L9.99935 4.16602"
          stroke={stroke}
          strokeWidth="1.66667"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (numericSize <= 24) {
    return (
      <svg
        width={numericSize}
        height={numericSize}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
        {...props}
      >
        <path
          d="M5 12H19M12 19L19 12L12 5"
          stroke={stroke}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      width={numericSize}
      height={numericSize}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M6.66602 16H25.3327M15.9993 25.3327L25.3327 16L15.9993 6.66602"
        stroke={stroke}
        strokeWidth="2.66667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export interface ArrowLeftIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | "16px" | "20px" | "24px" | "32px";
}

export function ArrowLeftIcon({
  size = 20,
  className = "",
  stroke = "currentColor",
  ...props
}: ArrowLeftIconProps) {
  const numericSize =
    typeof size === "string" ? parseInt(size, 10) || 20 : size;

  if (numericSize <= 16) {
    return (
      <svg
        width={numericSize}
        height={numericSize}
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
        {...props}
      >
        <path
          d="M12.666 8.00065H3.33268M7.99935 3.33398L3.33268 8.00065L7.99935 12.6673"
          stroke={stroke}
          strokeWidth="1.33333"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (numericSize <= 20) {
    return (
      <svg
        width={numericSize}
        height={numericSize}
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
        {...props}
      >
        <path
          d="M15.8327 9.99935H4.16602M9.99935 4.16602L4.16602 9.99935L9.99935 15.8327"
          stroke={stroke}
          strokeWidth="1.66667"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (numericSize <= 24) {
    return (
      <svg
        width={numericSize}
        height={numericSize}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
        {...props}
      >
        <path
          d="M19 12H5M12 5L5 12L12 19"
          stroke={stroke}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      width={numericSize}
      height={numericSize}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M25.3327 16H6.66602M15.9993 6.66602L6.66602 16L15.9993 25.3327"
        stroke={stroke}
        strokeWidth="2.66667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children?: React.ReactNode;
  icon?: React.ReactNode | boolean;
  showIcon?: boolean;
  iconPosition?: "left" | "right";
  iconSize?: number;
  className?: string;
}

export type ButtonAsButton = ButtonBaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> & {
    href?: undefined;
  };

export type ButtonAsLink = ButtonBaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export const Button = React.forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  ButtonProps
>(function Button(
  {
    variant = "primary",
    size = "md",
    children,
    icon,
    showIcon = true,
    iconPosition = "right",
    iconSize,
    className = "",
    ...props
  },
  ref
) {
  const classNames = [
    "btn",
    `btn-${variant}`,
    `btn-${size}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const shouldShowIcon =
    showIcon !== false && icon !== false && icon !== null;

  const currentIconSize = iconSize ?? BUTTON_ICON_SIZES[size] ?? 20;

  let resolvedIcon: React.ReactNode = null;
  if (shouldShowIcon) {
    if (icon && typeof icon !== "boolean") {
      resolvedIcon = icon;
    } else {
      resolvedIcon = <ArrowRightIcon size={currentIconSize} />;
    }
  }

  const content = (
    <>
      {resolvedIcon && iconPosition === "left" && (
        <span className="btn-icon">{resolvedIcon}</span>
      )}
      {children}
      {resolvedIcon && iconPosition === "right" && (
        <span className="btn-icon">{resolvedIcon}</span>
      )}
    </>
  );

  if ("href" in props && typeof props.href === "string") {
    const { href, ...anchorProps } = props as ButtonAsLink;
    return (
      <Link
        href={href}
        ref={ref as React.Ref<HTMLAnchorElement>}
        className={classNames}
        {...anchorProps}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      className={classNames}
      {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {content}
    </button>
  );
});

export default Button;
