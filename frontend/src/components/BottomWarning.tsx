import { Link } from "react-router-dom"

interface warningType {
    label: string,
    buttonText: string,
    to: string
}

export function BottomWarning({ label, buttonText, to }: warningType) {
    return (
        <div className="py-2 text-sm flex justify-center">
            <div>{label}</div>
            <Link className="underline pl-1 cursor-pointer" to={to}>
                {buttonText}
            </Link>
        </div>
    )
}