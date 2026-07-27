import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const ScrollProgress = () => {

    const [progress, setProgress] = useState(0);

    useEffect(() => {

        const handleScroll = () => {

            const totalHeight =
                document.documentElement.scrollHeight -
                window.innerHeight;

            const percentage =
                (window.scrollY / totalHeight) * 100;

            setProgress(percentage);

        };

        window.addEventListener("scroll", handleScroll);

        return () =>
            window.removeEventListener("scroll", handleScroll);

    }, []);

    return (
        <motion.div
            className="fixed top-0 left-0 z-[60] h-[3px] bg-[#D4AF37]"
            animate={{ width: `${progress}%` }}
            transition={{ ease: "linear" }}
        />
    );

};

export default ScrollProgress;