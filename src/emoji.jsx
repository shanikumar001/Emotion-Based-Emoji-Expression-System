import { useState, useEffect } from "react";
import { SiWesterndigital } from "react-icons/si";

const Emoji = () => {
    const [speak, setSpeak] = useState('close-mouth');
    const [dark, setDark] = useState(false);
    const [mouthExpression, setMouthExpression] = useState('normal');
    const [eyeExpression, setEyeExpression] = useState('close');

    // NEW: Eye movement state
    const [eyeDirection, setEyeDirection] = useState("center"); // left, center, right

    // Render eyeball
    const eyeBallRender = () => {
        let marginLeft = "25%"; // center by default
        if (eyeDirection === "left") marginLeft = "10%";
        else if (eyeDirection === "right") marginLeft = "40%";

        return (
            <div
                className="h-[20%] w-[25%] rounded-full bg-white transition-all duration-500"
                style={{ marginLeft }}
            ></div>
        );
    };

    // Automatic eyeball movement
    useEffect(() => {
        const directions = ["left", "center", "right", "center"];
        let index = 0;

        const interval = setInterval(() => {
            setEyeDirection(directions[index]);
            index = (index + 1) % directions.length;
        }, 1000); // change every 1 second

        return () => clearInterval(interval);
    }, []);

    // Blink effect
    useEffect(() => {
        const blink = setInterval(() => {
            setEyeExpression("close");
            setTimeout(() => setEyeExpression("open"), 200);
        }, 5000);
        return () => clearInterval(blink);
    }, []);

    // Existing render functions
    const renderMouth = () => {
        if(mouthExpression === 'sad'){
            return(
                <div style={{ "--h": "200px" }} className="h-[80%] w-[30%] border-t-[calc(var(--h)*0.04)] border-black border-solid rounded-t-[70px]"></div>
            )
        } else if(mouthExpression === 'normal'){
            return(
                <div style={{ "--h": "200px" }} className="h-[10%] w-[22%] mb-8 border-b-[calc(var(--h)*0.03)] border-black border-solid rounded-b-[10px]"></div>
            )
        } else if(mouthExpression === 'happy'){
            return(
                <div className="h-[85%] w-[35%] border-1 border-b-4 rounded-b-full overflow-auto flex justify-end bg-[#f122a5]">
                    <div className="h-[100%] w-[50%] rounded-tl-[50px] mt-[5%] bg-[#f155b8]"></div>
                </div>
            )
        } else if(mouthExpression === 'speak'){
            return(
                <div className="h-[60%] w-[25%] border-1 border-b-3 rounded-b-full overflow-auto flex justify-end bg-[#f122a5]">
                    {/* <div className="h-[100%] w-[50%] rounded-tl-[50px] mt-[5%] bg-[#f155b8]"></div> */}
                </div>
            )
        }
    };

    const eyebrowRender = () => {
        if(mouthExpression === 'sad'){
            return(
                <div className="w-full h-[10%] absolute top-[25%] flex justify-evenly items-center">
                    <div style={{ "--h": "200px" }} className="h-[160%] w-[25%] border-t-[calc(var(--h)*0.04)] border-black border-solid rounded-t-[40px] mb-[5%]"></div>
                    <div style={{ "--h": "200px" }} className="h-[160%] w-[25%] border-t-[calc(var(--h)*0.04)] border-black border-solid rounded-t-[40px]"></div>
                </div>
            )
        } else {
            return(
                <div className="w-full h-[10%] absolute top-[25%] flex justify-evenly items-center">
                    <div style={{ "--h": "200px" }} className="h-[160%] w-[25%] border-t-[calc(var(--h)*0.04)] border-black border-solid rounded-t-full mb-[5%]"></div>
                    <div style={{ "--h": "200px" }} className="h-[160%] w-[25%] border-t-[calc(var(--h)*0.04)] border-black border-solid rounded-t-full mb-[5%]"></div>
                </div>
            )
        }
    };

        // Automatic black ball (pupil) movement
    const [blackDirection, setBlackDirection] = useState("center"); // left, center, right

    useEffect(() => {
        const directions = ["left", "center", "right", "center"];
        let index = 0;

        const interval = setInterval(() => {
            setBlackDirection(directions[index]);
            index = (index + 1) % directions.length;
        }, 800); // move every 0.8s

        return () => clearInterval(interval);
    }, []);

    const blackBallRender = () => {
        let marginLeft = "25%"; // center
        if (blackDirection === "left") marginLeft = "-60%";
        else if (blackDirection === "right") marginLeft = "60%";
        else if (blackDirection === "center") marginLeft = "10%";
        

        return (
            <div
                className="h-[60%] w-[55%] bg-black rounded-t-[50px] rounded-b-[10px] mt-[40%] transition-all duration-10000 flex items-center justify-center"
                style={{ marginLeft }}
            >
                {eyeBallRender()}
            </div>
        );
    };

 const speakEmoji = () => {
    if (speak === 'speaking') {
        setSpeak('close-mouth');
        return;
    }

    setSpeak('speaking');
    let open = false;

    // Mouth animation
    const interval = setInterval(() => {
        setMouthExpression(open ? 'normal' : 'speak');
        open = !open;
    }, 300);

    // Create speech
    const utterance = new SpeechSynthesisUtterance("Hello sir, How are You!! ");

    // 👇 Customize voice, pitch, and rate
    const voices = window.speechSynthesis.getVoices();
    // Try different voice names from voices[] list
    const selectedVoice = voices.find(v => v.name.includes("Google UK English Male")) 
        || voices.find(v => v.lang === "en-IN") 
        || voices[0]; // fallback

    utterance.voice = selectedVoice;
    utterance.pitch = 1.2;  // 1 = normal, >1 = higher pitch
    utterance.rate = 1.1;     // 1 = normal, <1 = slower, >1 = faster

    window.speechSynthesis.speak(utterance);

    utterance.onend = () => {
        clearInterval(interval);
        setMouthExpression('normal');
        setSpeak('close-mouth');
    };
};






    const eyeRender = () => {
        if(eyeExpression === 'open'){
            return(
                <div className="w-full h-[19%] absolute top-[33%] flex justify-evenly items-center">
                    <div className="h-full w-[20%] border-2 border-t-5 border-t-[#000000] bg-amber-50 overflow-auto rounded-t-[50px] rounded-br-[10px] rounded-bl-[10px] flex items-center justify-center">
                        {blackBallRender()}
                    </div>
                    <div className="h-full w-[20%] border-2 border-t-5 bg-amber-50 overflow-auto rounded-t-[50px] rounded-br-[10px] rounded-bl-[10px] flex items-center justify-center">
                        {blackBallRender()}
                    </div>
                </div>
            )
        } else {
            return(
                <div className="w-full h-[19%] absolute top-[33%] flex justify-evenly items-center">
                    <div className="h-full w-[20%] border-b-5 mb-5 overflow-auto rounded-t-[50px] rounded-br-[10px] rounded-bl-[10px] flex items-center justify-center"></div>
                    <div className="h-full w-[20%] border-b-5 mb-5 bg-transparent overflow-auto rounded-t-[50px] rounded-br-[10px] rounded-bl-[10px] flex items-center justify-center"></div>
                </div>
            )
        }
    };

    const EmojiFace = () => {
        return(
            <div className="">
                {eyebrowRender()}
                {eyeRender()}
                {/* Nose */}
                <div className="w-full h-[10%] absolute top-[53%] flex justify-center items-center">
                    <div className="h-[90%] w-[10%] border-b-8 border-black rounded-b-[50px] "></div>
                </div>
                {/* Mouth */}
                <div className="w-full h-[20%] absolute inset-0 top-[70%] flex justify-center items-center">
                    {renderMouth()}
                </div>
            </div>
        )
    };

    const btnStyle = 'hover:scale-110 transition-all ease-in duration-200 shadow shadow-black px-3 py-1 rounded-[5px] cursor-pointer'

    return(
        <div>
            <div className={`h-screen w-full flex justify-center items-center transition-all ease-in duration-300 ${dark? '' : 'bg-light'}`}>
                <div className={` h-[300px] w-[300px] rounded-full relative bounced ${dark? 'bg-transparent shadow-2xl shadow-black' : 'bg-emoji '}`} >
                    {EmojiFace()}
                </div>
                <div className="h-[4%] w-[20%] mx-auto border-2 shadow-bg scaled rounded-full absolute inset-0 top-[68%]"></div>
                <div className=" h-10 w-full absolute top-[80%] gap-5 flex justify-center items-center ">
                    <button className={btnStyle} onClick={() => setMouthExpression("sad")}>S</button>
                    <button className={btnStyle} onClick={() => setMouthExpression("normal")}>N</button>
                    <button className={btnStyle} onClick={() => setMouthExpression("happy")}>H</button>
                    <button className={btnStyle} onClick={() => setDark(!dark)}>D</button>
                    <button className={btnStyle} onClick={speakEmoji}>Speak</button>
                </div>
            </div>
        </div>
    )
}

export default Emoji;
