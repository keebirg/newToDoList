type PropsTypeButton = {
    title: string;
    onClick?: () => void;
    className?: string;
};

export const Button = (props: PropsTypeButton) => {
    return <button className={props.className}
                   onClick={props.onClick}>
        {props.title}
    </button>
}