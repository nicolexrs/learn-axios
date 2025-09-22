export default function PopUp({ onchange, value, add , close }) {
  return (
    <div className="bg-black/80 h-screen w-full fixed top-0 left-0 flex justify-center items-center">
      <div className="p-4 bg-white w-[40vw] rounded-2xl flex flex-col items-center gap-4 ">
        <button onClick={close} className="self-end text-2xl">❌</button>
        <form className="w-full flex flex-col gap-4">
          <textarea
            className="border-2 shadow-2xl rounded-2xl w-full p-4"
            rows={4}
            value={value}
            onChange={onchange}
            placeholder="Your secrets are safe here..."
          />
          <button onClick={add} className=" bg-blue-700 text-white font-extrabold text-lg shadow-2xl p-4 rounded-xl">
            Add
          </button>
        </form>
      </div>
    </div>
  );
}
