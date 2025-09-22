export default function Toggle({ handleClick, toggled, size = 3 }) {
  return (
    <div
      className="bg-gray-200 rounded-full w-9 p-0.5 flex h-fit"
      onClick={(e) => handleClick(e)}
    >
      <div
        className={`w-4 h-4 bg-blue-400 rounded-full bg-gradient-to-br from-blue-400 to-blue-500 ${
          toggled && "translate-x-full"
        } transition-all`}
      ></div>
    </div>
  );
}
