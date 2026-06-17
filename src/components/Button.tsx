type ButtonProps = {
  text: string;
  onClick?: () => void;
};

function Button({ text, onClick }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className="w-full rounded-xl bg-blue-600 py-3 font-semibold hover:bg-blue-700 transition"
    >
      {text}
    </button>
  );
}

export default Button;