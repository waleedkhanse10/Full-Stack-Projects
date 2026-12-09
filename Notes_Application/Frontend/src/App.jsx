import React from 'react'
import Navbar from './components/Navbar'
import NoteCard from './components/NoteCard'
import { Pin } from 'lucide-react'

const App = () => {
    
    return (
        <div className='w-full min-h-screen'>
            <Navbar />

            <main className='max-w-300 mx-auto px-4 py-7 '>
                <section>
                    <div className='inline-flex items-center justify-center gap-2 mb-5'>
                        <Pin size={18} />
                        <h2 className='text-xl font-bold'>Pinned</h2>
                        <p className='bg-[#EEF2FF] p-1 text-sm rounded-lg text-blue-900'>1</p>
                    </div>

                    <div className='grid grid-cols-3 gap-3'>
                        <NoteCard
                            title={'python notes'}
                            isPinned={false}
                            content={"this is the dummy text that i use to test the card"}
                            date={"Dec 3, 2026"}
                        />
                        <NoteCard
                            title={'python notes'}
                            isPinned={true}
                            content={"this is the dummy text that i use to test the card"}
                            date={"Dec 3, 2026"}
                        />
                        <NoteCard
                            title={'python notes'}
                            isPinned={true}
                            content={"this is the dummy text that i use to test the card"}
                            date={"Dec 3, 2026"}
                        />
                        <NoteCard
                            title={'python notes'}
                            isPinned={true}
                            content={"this is the dummy text that i use to test the card"}
                            date={"Dec 3, 2026"}
                        />
                    </div>
                </section>

                <section>
                    <div className='inline-flex items-center justify-center gap-2 my-5'>
                        <h2 className='text-xl font-bold'>All Notes</h2>
                        <p className='bg-[#EEF2FF] p-1 text-sm rounded-lg text-blue-900'>1</p>
                    </div>

                    <div className='grid grid-cols-3 gap-3'>
                        <NoteCard
                            title={'python notes'}
                            isPinned={false}
                            content={"this is the dummy text that i use to test the card"}
                            date={"Dec 3, 2026"}
                        />
                        <NoteCard
                            title={'python notes'}
                            isPinned={false}
                            content={"this is the dummy text that i use to test the card"}
                            date={"Dec 3, 2026"}
                        />
                        <NoteCard
                            title={'python notes'}
                            isPinned={true}
                            content={"this is the dummy text that i use to test the card"}
                            date={"Dec 3, 2026"}
                        />
                        <NoteCard
                            title={'python notes'}
                            isPinned={true}
                            content={"this is the dummy text that i use to test the card"}
                            date={"Dec 3, 2026"}
                        />
                    </div>
                </section>


            </main>

            <footer>

            </footer>

        </div>
    )
}

export default App