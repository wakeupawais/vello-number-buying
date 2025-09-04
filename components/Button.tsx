import React, { ReactNode, MouseEventHandler } from "react";
import { HTMLMotionProps, motion } from "framer-motion";
import { ClipLoader } from "react-spinners";

type ButtonProps = {
  title?: string;
  children?: null | ReactNode;
  className?: string;
  isLoading?: boolean;
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement> | undefined;
  rest?: HTMLMotionProps<"button">;
};

const Button = ({
  title,
  onClick,
  children,
  className,
  isLoading = false,
  disabled = false,
  rest,
}: ButtonProps) => {
  return (
    <motion.button
      onClick={onClick}
      className={className}
      disabled={isLoading || disabled}
      whileTap={{ scale: 0.9 }}
      {...rest}
    >
      {/* For Children */}
      {children && isLoading ? <ClipLoader size={15} color="white"/> : children}

      {/* Wihtout children */}
      {!children && isLoading ? <ClipLoader size={15} color="white" /> : title}
    </motion.button>
  );
};

export default Button;
