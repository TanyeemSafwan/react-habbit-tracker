
type ButtonProps = {
    text: string;
};

export function Button({ text }: ButtonProps) {
    return (
        <button className="px-4 py-2 bg-zinc-800 text-zinc-100 rounded-md hover:bg-zinc-700 transition-colors">
            {text}
        </button>
    )
}