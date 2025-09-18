import { Link } from "react-router-dom";

export function Buttonwarning({ label, buttomtext, to }) {
    return (
        <div className="py-2 text-sm flex justify-center">
            <div>{label}</div>
            <Link to={to} className="pointer underline pl-1 cursor-pointer">
                {buttomtext}
            </Link>
        </div>
    );
}
