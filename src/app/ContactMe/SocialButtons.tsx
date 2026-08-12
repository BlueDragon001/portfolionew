'use client';

import { motion } from 'framer-motion';
import styles from './ContactMe.module.css';
import { FaInstagram, FaFacebook, FaTiktok, FaGithub, FaLinkedin } from "react-icons/fa";
import userdata from '@/data/userdata';

const links = userdata.socialLinks;
const socialLinks = [
	{
		id: 1,
		icon: <FaGithub />,
		label: 'GitHub',
		href: links.find(link => link.platform === 'GitHub'),
		delay: 0,
	},
	{
		id: 2,
		icon: <FaLinkedin />,
		label: 'LinkedIn',
		href: links.find(link => link.platform === 'LinkedIn'),
		delay: 0.1,
	},
	
	{
		id: 3,
		icon: <FaInstagram />,
		label: 'Instagram',
		href: links.find(link => link.platform === 'Instagram'),
		delay: 0.3,
	},

	{
		id: 4,
		icon: <FaTiktok />,
		label: 'TikTok',
		href: links.find(link => link.platform === 'TikTok'),
		delay: 0.4,
	},
	{
		id: 5,
		icon: <FaFacebook />,
		label: 'Facebook',
		href: links.find(link => link.platform === 'Facebook'),
		delay: 0.5,
	},
];

export default function SocialButtons() {
	return (
		<>
			{socialLinks.map((link) => (
				<motion.a
					key={link.id}
					
					target="_blank"
					rel="noopener noreferrer"
					className={styles.socialButton}
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{
						duration: 0.1,
						delay: 0.4 + link.delay,
						ease: [0.43, 0.13, 0.23, 0.96],
					}}
					whileHover={{ scale: 1.15, y: -8 }}
					whileTap={{ scale: 0.95 }}
					title={link.label}
				>
					{link.icon}
				</motion.a>
			))}
		</>
	);
}
