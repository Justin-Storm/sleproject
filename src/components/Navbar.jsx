import { House } from 'lucide-react';
import { BadgeQuestionMark } from 'lucide-react';
import { HandPlatter } from 'lucide-react';
import { XIcon } from 'lucide-react';
import { User } from 'lucide-react';
import './Navbar.css';
import { useState } from 'react';
import { Menu } from 'lucide-react';

export default function Navbar({ scrolled }) {

    const links = [
        {
            text: 'Home',
            icon: <House />
        },
        {
            text: 'About',
            icon: <BadgeQuestionMark />,
        },
        {
            text: 'Services',
            icon: <HandPlatter />,
        },
        {
            text: 'Contact',
            icon: <User />,
        }
    ];

    const [open, setOpen] = useState(false);

    return (
        <nav>
            <div className="top">
                <div className='logo'></div>
                <button
                    className='menuBtn small'
                    onClick={() => setOpen(!open)}
                >
                    <Menu />
                </button>
            </div>
            <div className={`links ${open && 'open'}`}>
                {links.map((link, index) => (
                    <button className="link" key={index}>
                        <div>
                            {link.icon}
                            <span>{link.text}</span>
                        </div>
                    </button>
                ))}
                <button className="close small" onClick={() => setOpen(false)}>
                    <XIcon size={26} />
                </button>
            </div>
        </nav>
    )
}