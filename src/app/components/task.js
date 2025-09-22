export default function Task ({text , date}){
    return(
        <div className=" w-100 p-4 rounded-2xl shadow-2xl space-y-2">
            <p className="text-2xl">{text}</p>
            <p>{date}</p>
        </div>
    )
}