import { Pin } from 'lucide-react'
import NoteCard from '../components/NoteCard'
import { useEffect, useState } from 'react'
import { getNotes } from '../api/notes.api'
import { pinNote } from '../api/notes.api'

const HomePage = () => {
    const [notes, setNotes] = useState([])
    const [isLoading, setIsLoading] = useState(true)

    const pinnedNotes = notes.filter((note) => note.isPinned);
    const allNotes = notes.filter((note) => !note.isPinned);

    useEffect(() => {
        const fetchNotes = async () => {
            try {
                const response = await getNotes()
                setNotes(response.data.data)

                console.log(response.data.data)

            } catch (error) {
                console.log(error.response?.data?.message)
            } finally {
                setIsLoading(false)
            }
        }
        fetchNotes()
    }, [])

    const handleTogglePin = async (id) => {
        try {
            const res = await pinNote(id)

            setNotes(notes.map((note) => (
                note._id === id ? { ...note, isPinned: !note.isPinned } : note
            )))

            console.log(res.data)
        } catch (error) {
            console.log(error.response?.data?.message)
        }
    }

    if (isLoading) {
        return <p className='text-center py-10 text-2xl'>Loading ......</p>
    }

    if (notes.length === 0) {
        return <p className='text-center py-10 text-2xl'>No Notes yet. Add one!</p>
    }

    return (
        <div className='max-w-300 mx-auto px-4 py-7 '>
            <section>
                <div className='inline-flex items-center justify-center gap-2 mb-5'>
                    <Pin size={18} />
                    <h2 className='text-xl font-bold'>Pinned</h2>
                    <p className='bg-[#EEF2FF] p-1 text-sm rounded-lg text-blue-900'>{pinnedNotes.length}</p>
                </div>

                <div className='grid grid-cols-3 gap-3'>
                    {
                        pinnedNotes.map((note) => (
                            <NoteCard
                                onPin={() => handleTogglePin(note._id)}
                                key={note._id}
                                title={note.title}
                                isPinned={note.isPinned}
                                content={note.content}
                                date={note.createdAt}
                            />
                        ))
                    }
                </div>
            </section>

            <section>
                <div className='inline-flex items-center justify-center gap-2 my-5'>
                    <h2 className='text-xl font-bold'>All Notes</h2>
                    <p className='bg-[#EEF2FF] p-1 text-sm rounded-lg text-blue-900'>{allNotes.length}</p>
                </div>

                <div className='grid grid-cols-3 gap-3'>
                    {allNotes.map((note) => (
                        <NoteCard
                            onPin={() => handleTogglePin(note._id)}
                            key={note._id}
                            title={note.title}
                            content={note.content}
                            date={note.createdAt}
                            isPinned={note.isPinned}
                        />
                    ))}
                </div>
            </section>
        </div>
    )
}

export default HomePage