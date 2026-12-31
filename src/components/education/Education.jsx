import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { useScrollAnimationChildren } from "../../hooks/useScrollAnimation";
import "./education.css";

const Education = () => {
	const { t } = useTranslation();
	const containerRef = useRef(null);
	const degrees = t("education.degrees", { returnObjects: true });
	const languages = t("education.languages", { returnObjects: true });

	useScrollAnimationChildren(containerRef, {
		from: { opacity: 0, y: 40 },
		to: { opacity: 1, y: 0 },
		stagger: 0.15,
		duration: 0.7,
	});

	return (
		<section id="education" className="section">
			<h5>{t("education.subtitle")}</h5>
			<h2>{t("education.title")}</h2>

			<div className="container education__container" ref={containerRef}>
				<div className="education__card">
					<h3 className="education__card-title">{t("education.degreesTitle")}</h3>
					<ul className="education__list">
						{degrees.map((degree) => (
							<li key={degree.title} className="education__degree">
								<span className="education__year">{degree.year}</span>
								<div>
									<p className="education__name">{degree.title}</p>
									<p className="education__detail">{degree.school}</p>
								</div>
							</li>
						))}
					</ul>
				</div>

				<div className="education__card">
					<h3 className="education__card-title">{t("education.languagesTitle")}</h3>
					<ul className="education__list">
						{languages.map((language) => (
							<li key={language.name} className="education__language">
								<span className="education__name">{language.name}</span>
								<span className="education__detail">{language.level}</span>
							</li>
						))}
					</ul>
				</div>
			</div>
		</section>
	);
};

export default Education;
