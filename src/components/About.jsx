import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from '../hoc';
import style from './styles/about.module.css';
import { textVariant, fadeIn } from '../utils/motion';

const About = () => (
  <>
    <motion.h1 variants={textVariant()} className={style.title}>
      About Me
    </motion.h1>
    <div className={style.para}>
      <motion.p variants={fadeIn('', '', 0.5, 1)} className={style.text}>
        My name is
        {' '}
        <a
          href="https://www.linkedin.com/in/ishan-chaturvedi-99520122a/"
          target="_blank"
          className={style.link}
          rel="noreferrer"
        >
          Ishan Chaturvedi
        </a>
        {' '}
        and I am a passionate software engineer specializing in delivering
        state-of-the-art software solutions in various technologies. I love
        Coding, Designing, and all kinds of Software stuffs.
      </motion.p>
      <motion.p variants={fadeIn('', '', 0.75, 1)} className={style.text}>
        My journey into the world of software development has been both unique
        and transformative. Currently I am working as a full-time Software Developer
        at Aloha Technology.
      </motion.p>
      <motion.p variants={fadeIn('', '', 1, 1)} className={style.text}>
        What truly set my path apart was my decision to join Aloha, a
        Software development school. There, I immersed myself in pair
        programming and real-world projects, mastering the skills required
        to thrive in this dynamic field. Additionally, my roles in the College
        Union honed my problem-solving and communication abilities.
      </motion.p>
      <motion.p variants={fadeIn('', '', 1.25, 1)} className={style.text}>
        If you&apos;re inspired by what you see and have a project that&apos;s ready to come to life, don&apos;t hesitate to reach out. I&apos;m just a message away, eager to collaborate on your next big endeavor.
        {' '}
        <a
          href="https://drive.google.com/file/d/1HpE-2WrJ_R69augRrIg55li0JQeU-u9R/view?usp=sharing"
          target="_blank"
          className={style.link}
          rel="noreferrer"
        >
          Access my resume
        </a>
        {' '}
        to explore my journey, qualifications, and the knowledge I bring to the table.
      </motion.p>
    </div>
  </>
);

export default SectionWrapper(About, 'about', '');
