'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import styles from './ContactMe.module.css';
import TestimonialCard from './TestimonialCard';
import SocialButtons from './SocialButtons';
import userdata from '@/data/userdata.json';

const mockTestimonials = userdata.testimonials;

export default function ContactMe() {
	const [formData, setFormData] = useState({ name: '', email: '', message: '' });
	const [currentFace, setCurrentFace] = useState(0);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [cubeRotation, setCubeRotation] = useState(0);
	const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
	const submitButtonRef = useRef<HTMLButtonElement>(null);
	const cubeWrapperRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		// Initialize EmailJS with public key
		emailjs.init('SX_T1Eny0sKo8LmgS');
	}, []);

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
	};

	const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setIsSubmitting(true);
		setSubmitStatus('idle');

		if (submitButtonRef.current) {
			submitButtonRef.current.style.animation = 'glowPulse 0.6s ease-out';
		}

		try {
			await emailjs.send(
				'service_icawf6j', // Replace with your EmailJS service ID
				'template_yx1dlrf', // Replace with your EmailJS template ID
				{
					Name: formData.name,
					Email: formData.email,
					Message: formData.message,
				}
			);

			setSubmitStatus('success');
			setFormData({ name: '', email: '', message: '' });
		} catch (error) {
			console.error('EmailJS Error:', error);
			setSubmitStatus('error');
		} finally {
			setIsSubmitting(false);
			if (submitButtonRef.current) {
				submitButtonRef.current.style.animation = '';
			}

			// Reset status after 3 seconds
			setTimeout(() => setSubmitStatus('idle'), 3000);
		}
	};

	const rotateCubeNext = () => {
		const newFace = (currentFace + 1) % 4;
		const newRotation = cubeRotation - 90;
		setCurrentFace(newFace);
		setCubeRotation(newRotation);

		if (cubeWrapperRef.current) {
			cubeWrapperRef.current.style.transform = `rotateY(${newRotation}deg)`;
		}
	};

	const rotateCubePrev = () => {
		const newFace = (currentFace - 1 + 4) % 4;
		const newRotation = cubeRotation + 90;
		setCurrentFace(newFace);
		setCubeRotation(newRotation);

		if (cubeWrapperRef.current) {
			cubeWrapperRef.current.style.transform = `rotateY(${newRotation}deg)`;
		}
	};

	return (
		<div className={styles.container + "  bg-black/60 backdrop-blur-md text-gray-400"}>
			
			<h2 className={styles.headerTitle}>Get In Touch</h2>

			{/* Middle Layer */}
			<div className={styles.middleLayer}>
				{/* Form Panel */}
				<motion.form
					className={styles.formPanel}
					onSubmit={handleSubmit}
					initial={{ opacity: 0, x: -40 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.6, delay: 0.1, ease: [0.43, 0.13, 0.23, 0.96] }}
				>
					<h2 className={styles.formTitle}>Send a Message</h2>

					{submitStatus === 'success' && (
						<div className={styles.successMessage}>
							Message sent successfully! I&#39;ll get back to you soon.
						</div>
					)}

					{submitStatus === 'error' && (
						<div className={styles.errorMessage}>
							Failed to send message. Please try again.
						</div>
					)}

					<div className={styles.formGroup}>
						<label htmlFor="name" className={styles.formLabel}>
							Name
						</label>
						<input
							id="name"
							name="name"
							type="text"
							className={styles.formInput}
							placeholder="Your name"
							value={formData.name}
							onChange={handleInputChange}
							required
						/>
					</div>

					<div className={styles.formGroup}>
						<label htmlFor="email" className={styles.formLabel}>
							Email
						</label>
						<input
							id="email"
							name="email"
							type="email"
							className={styles.formInput}
							placeholder="your@email.com"
							value={formData.email}
							onChange={handleInputChange}
							required
						/>
					</div>

					<div className={styles.formGroup}>
						<label htmlFor="message" className={styles.formLabel}>
							Message
						</label>
						<textarea
							id="message"
							name="message"
							className={styles.formTextarea}
							placeholder="Your message here..."
							value={formData.message}
							onChange={handleInputChange}
							required
						/>
					</div>

					<button
						ref={submitButtonRef}
						type="submit"
						className={styles.submitButton}
						disabled={isSubmitting}
					>
						{isSubmitting ? 'Sending...' : 'Send Message'}
					</button>
				</motion.form>

				{/* Testimonials  Panel */}
				<motion.div
					className={styles.testimonialsPanel}
					initial={{ opacity: 0, x: 40 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.6, delay: 0.2, ease: [0.43, 0.13, 0.23, 0.96] }}
				>
					<h2 className={styles.testimonialsTitle}>Testimonials</h2>

					<div className={styles.testimonialsCarousel}>
						<div
							ref={cubeWrapperRef}
							className={styles.cubeWrapper}
							style={{ transform: `rotateY(${cubeRotation}deg)` }}
						>
							{mockTestimonials.map((testimonial) => (
								<div key={testimonial.id} className={styles.cubeFace}>
									<TestimonialCard testimonial={testimonial} />
								</div>
							))}
						</div>
					</div>

					<div className={styles.cubeNavigationContainer}>
						<button
							onClick={rotateCubePrev}
							className={styles.cubeNavButton}
						>
							← Prev
						</button>
						<button
							onClick={rotateCubeNext}
							className={styles.cubeNavButton}
						>
							Next →
						</button>
					</div>
				</motion.div>
			</div>

			{/* Bottom Layer */}
			<motion.div
				className={styles.bottomLayer}
				initial={{ opacity: 0, y: 40 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.6, delay: 0.3, ease: [0.43, 0.13, 0.23, 0.96] }}
			>
				<SocialButtons />
			</motion.div>
		</div>
	);
}
