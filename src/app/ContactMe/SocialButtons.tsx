'use client';

import { motion } from 'framer-motion';
import styles from './ContactMe.module.css';

const socialLinks = [
	{
		id: 1,
		icon: '🐙',
		label: 'GitHub',
		href: 'https://github.com',
		delay: 0,
	},
	{
		id: 2,
		icon: '💼',
		label: 'LinkedIn',
		href: 'https://linkedin.com',
		delay: 0.1,
	},
	{
		id: 3,
		icon: '𝕏',
		label: 'Twitter',
		href: 'https://twitter.com',
		delay: 0.2,
	},
	{
		id: 4,
		icon: '✉️',
		label: 'Email',
		href: 'mailto:hello@example.com',
		delay: 0.3,
	},
];

export default function SocialButtons() {
	return (
		<>
			{socialLinks.map((link) => (
				<motion.a
					key={link.id}
					href={link.href}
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
