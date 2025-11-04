import React, { MouseEventHandler, ReactNode } from 'react';

interface ButtonProps {
    onClick?: MouseEventHandler<HTMLButtonElement>;
    children: ReactNode;
    className?: string;
    disabled?: boolean;
    type?: 'button' | 'submit' | 'reset';
    ariaLabel?: string;
}

const Button = ({
    onClick,
    children,
    className = '',
    disabled = false,
    type = 'button',
    ariaLabel,
}: ButtonProps): JSX.Element => {
    return (
        <button
            type={type}
            onClick={onClick}
            className={`btn ${className}`.trim()}
            disabled={disabled}
            aria-label={ariaLabel}
        >
            {children}
        </button>
    );
};

export default Button;