import { useTranslation } from "react-i18next";
import { useRef } from "react";
import PropTypes from "prop-types";
import { useScrollAnimationChildren } from "../../hooks/useScrollAnimation";
import "./experience.css";

import { FaLinux, FaNetworkWired, FaRobot } from "react-icons/fa6";
import { MdOutlineEditNote } from "react-icons/md";
import { TbApi, TbBolt } from "react-icons/tb";
import {
	SiDocker,
	SiExpo,
	SiFastapi,
	SiGit,
	SiGrafana,
	SiJira,
	SiOpenai,
	SiPortainer,
	SiPrometheus,
	SiPython,
	SiStripe,
	SiTrello,
	SiVuedotjs,
} from "react-icons/si";

import {
	angular,
	docker,
	gitlab,
	javascript,
	mongodb,
	mysql,
	nextjs,
	nodejs,
	php,
	postgresql,
	reactNative,
	symfony,
	tailwind,
	typescript,
} from "@/constant/svg";

/* Les technos sont regroupées par usage, comme dans le CV : on lit la stack
   d'un coup d'œil au lieu de survoler chaque logo pour découvrir son nom.
   `icon` = SVG du projet, `Icon` = composant react-icons (teinté par `color`),
   `labelKey` = libellé à traduire. */
const techGroups = [
	{
		id: "ai",
		items: [
			{ name: "Claude Code", Icon: FaRobot, color: "#d97757" },
			{ name: "OpenAI Codex", Icon: SiOpenai },
			{ name: "Prompts", labelKey: "experience.promptDesign", Icon: MdOutlineEditNote },
		],
	},
	{
		id: "backend",
		items: [
			{ name: "Symfony", icon: symfony },
			{ name: "API Platform", Icon: TbApi, color: "#38a9b4" },
			{ name: "FastAPI", Icon: SiFastapi, color: "#009688" },
			{ name: "Node.js", icon: nodejs },
			{ name: "Next.js", icon: nextjs },
			{ name: "Mercure", Icon: TbBolt, color: "#f5a623" },
			{ name: "Stripe", Icon: SiStripe, color: "#8f88ff" },
		],
	},
	{
		id: "database",
		items: [
			{ name: "PostgreSQL", icon: postgresql },
			{ name: "MySQL", icon: mysql },
			{ name: "MongoDB", icon: mongodb },
		],
	},
	{
		id: "devops",
		items: [
			{ name: "Docker", icon: docker },
			{ name: "Docker Swarm", Icon: SiDocker, color: "#2496ed" },
			{ name: "Portainer", Icon: SiPortainer, color: "#13bef9" },
			{ name: "Linux", Icon: FaLinux },
			{ name: "Tailscale", Icon: FaNetworkWired },
			{ name: "GitLab CI/CD", icon: gitlab },
			{ name: "Prometheus", Icon: SiPrometheus, color: "#e6522c" },
			{ name: "Grafana", Icon: SiGrafana, color: "#f46800" },
		],
	},
	{
		id: "languages",
		items: [
			{ name: "Python", Icon: SiPython, color: "#4b8bbe" },
			{ name: "PHP", icon: php },
			{ name: "TypeScript", icon: typescript },
			{ name: "JavaScript", icon: javascript },
		],
	},
	{
		id: "frontend",
		items: [
			{ name: "Vue.js", Icon: SiVuedotjs, color: "#4fc08d" },
			{ name: "Angular", icon: angular },
			{ name: "React Native", icon: reactNative },
			{ name: "Expo", Icon: SiExpo },
			{ name: "Tailwind", icon: tailwind },
		],
	},
	{
		id: "tools",
		items: [
			{ name: "Git", Icon: SiGit, color: "#f05032" },
			{ name: "Trello", Icon: SiTrello, color: "#4c9aff" },
			{ name: "Jira", Icon: SiJira, color: "#4c9aff" },
		],
	},
];

const TechGroup = ({ group }) => {
	const { t } = useTranslation();
	const gridRef = useRef(null);

	useScrollAnimationChildren(gridRef, {
		from: { opacity: 0, y: 20 },
		to: { opacity: 1, y: 0 },
		stagger: 0.06,
		duration: 0.5,
	});

	return (
		<div className="experience__group">
			<h3 className="experience__group-title">{t(`experience.categories.${group.id}`)}</h3>
			<ul className="experience__grid" ref={gridRef}>
				{group.items.map((tech) => (
					<li key={tech.name} className="experience__tech">
						{/* Le nom est déjà affiché juste en dessous : l'image reste décorative. */}
						{tech.Icon ? (
							<tech.Icon
								className="experience__tech-icon"
								style={{ color: tech.color }}
								aria-hidden="true"
							/>
						) : (
							<img src={tech.icon} alt="" aria-hidden="true" />
						)}
						<span>{tech.labelKey ? t(tech.labelKey) : tech.name}</span>
					</li>
				))}
			</ul>
		</div>
	);
};

TechGroup.propTypes = {
	group: PropTypes.shape({
		id: PropTypes.string.isRequired,
		items: PropTypes.arrayOf(
			PropTypes.shape({
				name: PropTypes.string.isRequired,
				labelKey: PropTypes.string,
				icon: PropTypes.string,
				Icon: PropTypes.elementType,
				color: PropTypes.string,
			})
		).isRequired,
	}).isRequired,
};

const Experience = () => {
	const { t } = useTranslation();

	return (
		<section id="experience" className="experience_content_service">
			<h5>{t('experience.subtitle')}</h5>
			<h2>{t('experience.title')}</h2>

			<div className="container experience__container">
				{techGroups.map((group) => (
					<TechGroup key={group.id} group={group} />
				))}
			</div>
		</section>
	);
};

export default Experience;
