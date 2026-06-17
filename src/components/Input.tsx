type InputProps = {
  type: string;
  placeholder: string;
};

function Input({ type, placeholder }: InputProps) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className="w-full rounded-xl bg-white/10 border border-white/10 px-4 py-3 outline-none text-white placeholder:text-slate-400"
    />
  );
}

export default Input;