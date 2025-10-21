import {useEffect, useState} from "react";

const TimeWatch = () => {

    const [time, setTime] = useState(0);
    const [running , setRunning] = useState(false);

    useEffect(() => {
        let interval;
        if (running){
            interval = setInterval(() => {
                setTime(prevTime => prevTime + 10);
            }, 10);
        }else if (!running){
            clearInterval(interval)
        }
        return () => clearInterval(interval);
    }, [running]);


    return (

        <>
            <div
                className='
                    text-center m-auto border-2 rounded-2xl py-10 mt-20
                    w-[90%] sm:w-[500px] md:w-[600px] lg:w-[700px]
                    h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px]'>
                <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl pb-2 text-pink-500'>
                    Time Watch
                </h1>

                <div className='text-2xl sm:text-3xl md:text-4xl pb-2'>
                    <span>{("0" + Math.floor((time / 60000) % 60 )).slice(-2)}:</span>
                    <span>{("0" + Math.floor((time / 1000) % 60)).slice(-2)}:</span>
                    <span>{("0" + ((time / 10) % 100 )).slice(-2)}</span>
                </div>

                <div className='flex justify-center flex-wrap gap-2 sm:gap-3 mt-3'>
                    <button
                        className='border-2 w-[80px] sm:w-[100px] md:w-[120px]
                        border-yellow-100 text-base sm:text-lg md:text-xl
                         p-1 sm:p-2 md:p-3 rounded hover:bg-yellow-100 cursor-pointer'
                        onClick={() => setRunning(true)}>
                        Start
                    </button>
                    <button
                        className='border-2 w-[80px] sm:w-[100px] md:w-[120px]
                          border-yellow-100 text-base sm:text-lg md:text-xl
                          p-1 sm:p-2 md:p-3 rounded hover:bg-yellow-100 cursor-pointer'
                        onClick={() => setRunning(false)}>
                        Stop
                    </button>
                    <button
                        className='border-2 w-[80px] sm:w-[100px] md:w-[120px]
                      border-yellow-100 text-base sm:text-lg md:text-xl
                      p-1 sm:p-2 md:p-3 rounded hover:bg-yellow-100 cursor-pointer'
                        onClick={() => setTime(0)}>
                        Reset
                    </button>
                </div>
            </div>


        </>
    )
}
export default TimeWatch