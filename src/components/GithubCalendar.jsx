import { motion } from 'framer-motion';
import { GitHubCalendar } from 'react-github-calendar';
import { useTheme } from '../context/ThemeContext';
import { githubUsername } from '../data/portfolioData';

const darkTheme  = { dark:  ['#18181b', '#451a03', '#92400e', '#d97706', '#fbbf24'] };
const lightTheme = { light: ['#f4f4f5', '#fde68a', '#fbbf24', '#d97706', '#92400e'] };

const anim = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.45, ease: 'easeOut', delay },
});

export default function GithubCalendarSection() {
  const { theme } = useTheme();
  return (
    <section id="github" className="section github-cal">
      <div className="container">
        <div className="section-header">
          <div className="section-header__left">
            <motion.span {...anim(0)} className="section-label">Contributions</motion.span>
            <motion.h2 {...anim(0.05)} className="section-title">GitHub Activity</motion.h2>
            <motion.p {...anim(0.1)} className="section-sub">
              Consistent shipping across personal full-stack builds and open source.
            </motion.p>
          </div>
          <span className="section-meta">@{githubUsername}</span>
        </div>

        <motion.div {...anim(0.1)} className="github-cal__wrapper bento-card">
          <GitHubCalendar
            username={githubUsername}
            theme={theme === 'dark' ? darkTheme : lightTheme}
            colorScheme={theme}
            blockSize={13}
            blockMargin={4}
            fontSize={12}
            showWeekdayLabels
          />
        </motion.div>
      </div>
    </section>
  );
}
