import Link from 'next/link'
import { SiGmail, SiGithub, SiTelegram } from "react-icons/si";


const socials = [
    { href: 'https://gmail.com', component: <SiGmail className='z-1'/> },
    { href: 'https://telegram.com', component: <SiTelegram className='z-1'/> },
    { href: 'https://github.com', component: <SiGithub className='z-1'/> },
]

const styleAfterLink = 'after:content-[""] after:absolute after:top-1/2 after:left-1/2 after:-translate-1/2 after:w-0 after:h-0 hover:after:w-full hover:after:h-full after:bg-primary/80 after:transition-all after:duration-300 after:rounded-full after:-z-[0]'

const Socials = () => {
  return (
    <div className='flex gap-4'>
        {socials.map((social) => (
            <Link
                key={social.href}
                href={social.href}
                className={`relative h-11 w-11 flex justify-center items-center text-white transition-colors duration-300 rounded-full bg-gray-800/50 ${styleAfterLink}`}
            >
                {social.component}
            </Link>
        ))}
    </div>
  )
}

export default Socials