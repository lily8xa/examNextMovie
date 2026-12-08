import Image from "next/image";
import rubyAvatar from "@/src/images/ruby.jpg"
import './MyCabinet.css'
export const MyCabinet = () => {
    return (
        <div className={'main-cabinet'}>
            <Image src={rubyAvatar} className={'avatar'} alt="Avatar"/>
            <h1>Ruby Rod</h1>
        </div>
    );
};
