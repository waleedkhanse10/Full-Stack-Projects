import { DeleteIcon, PencilIcon, Pin, Trash } from "lucide-react"

const NoteCard = ({ title, content, date, isPinned, onPin }) => {
    const createdAt = new Date(date)

    return (
        <article className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm flex gap-3 flex-col ">

            <div className="flex flex-col gap-4 border-b border-gray-200 pb-3">
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-bold">{title}</h2>
                    <span className="bg-[#e2e7f9d6] w-8 h-8 inline-flex items-center justify-center rounded-md cursor-pointer hover:bg-[#e2e7f9]">
                        <Pin
                            onClick={onPin}
                            size={17}
                            color={isPinned ? "blue" : "#94A3B8"}
                        />
                    </span>
                </div>

                <p className="text-sm tracking-wide text-gray-700 w-full line-clamp-3">{content}</p>
            </div>

            <footer className="flex justify-between items-center">
                <p className="text-sm text-gray-700">{createdAt.toLocaleDateString()}</p>

                <div className="flex gap-2">
                    <span className="hover:bg-[#F1F5F9] cursor-pointer w-8 h-8 inline-flex items-center justify-center rounded-lg">
                        <PencilIcon size={17} />
                    </span>
                    <span className="hover:bg-[#FEF2F2] hover:text-red-700 cursor-pointer w-8 h-8 inline-flex items-center justify-center rounded-lg">
                        <Trash size={17} />
                    </span>
                </div>
            </footer>
        </article>
    )
}

export default NoteCard