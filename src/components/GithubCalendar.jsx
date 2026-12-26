import { motion } from 'framer-motion';
import { GitHubCalendar } from 'react-github-calendar';
import { useTheme } from '../context/ThemeContext';
import { githubUsername } from '../data/portfolioData';

const darkTheme  = { dark:  ['#1a1e2a', '#4c1d2e', '#9f1239', '#e11d48', '#fb7185'] };
const lightTheme = { light: ['#f1f5f9', '#fecdd3', '#fda4af', '#f43f5e', '#be123c'] };

const anim = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.55, ease: 'easeOut', delay },
});

export default function GithubCalendarSection() {
  const { theme } = useTheme();
  return (
    <section id="github" className="section github-cal">
      <div className="container">
        <motion.span {...anim(0)} className="section-label">Contributions</motion.span>
        <motion.h2 {...anim(0.08)} className="section-title">GitHub Activity</motion.h2>
        <motion.p {...anim(0.14)} className="section-sub">
          A year of commits, contributions, and consistent shipping.
        </motion.p>

        <motion.div {...anim(0.2)} className="github-cal__wrapper glass-card">
          <GitHubCalendar
            username={githubUsername}
            theme={theme === 'dark' ? darkTheme : lightTheme}
            blockSize={14}
            blockMargin={5}
            fontSize={13}
            showWeekdayLabels
          />
        </motion.div>
      </div>
    </section>
  );
}
