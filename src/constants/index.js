import {
  linkedin, github, linkedin1, github1, weatherapp, quizapp, todoapp, truefeedback, chatapp, quizapp1, quizapp2, quizapp3, quizapp4, quizapp5, todoapp1, todoapp2, todoapp3, todoapp4, weatherapp1, truefeedback1, truefeedback2, truefeedback3, truefeedback4, chatapp1, chatapp2, chatapp3, responsive, react, fullstack,
} from '../assets';

const social = [
  {
    id: 1,
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/ishan-chaturvedi-99520122a/',
    icon: linkedin,
    icon1: linkedin1,
  },
  {
    id: 2,
    name: 'Github',
    url: 'https://github.com/ishanchaturvedi25',
    icon: github,
    icon1: github1,
  },
];

const technologies = [
  {
    stack: ['languages', 'all'],
    name: 'C++',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg',
  },
  {
    stack: ['languages', 'all'],
    name: 'Java',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original-wordmark.svg',
  },
  {
    stack: ['languages', 'all'],
    name: 'HTML 5',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-plain.svg',
  },
  {
    stack: ['languages', 'all'],
    name: 'CSS 3',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-plain.svg',
  },
  {
    stack: ['languages', 'all'],
    name: 'JavaScript',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-plain.svg',
  },
  {
    stack: ['frameworks', 'all'],
    name: 'Spring',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg',
  },
  {
    stack: ['frameworks', 'all'],
    name: 'Hibernate',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/hibernate/hibernate-original.svg',
  },
  {
    stack: ['cloud & database', 'all'],
    name: 'MongoDB',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original-wordmark.svg',
  },
  {
    stack: ['frameworks', 'all'],
    name: 'Express JS',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original-wordmark.svg',
  },
  {
    stack: ['frameworks', 'all'],
    name: 'React JS',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original-wordmark.svg',
  },
  {
    stack: ['frameworks', 'all'],
    name: 'Node JS',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original-wordmark.svg',
  },
  {
    stack: ['frameworks', 'all'],
    name: 'Bootstrap',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-plain.svg',
  },
  {
    stack: ['frameworks', 'all'],
    name: 'Tailwind CSS',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-plain-wordmark.svg',
  },
  {
    stack: ['frameworks', 'all'],
    name: 'jQuery',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jquery/jquery-original-wordmark.svg',
  },
  {
    stack: ['tools', 'all'],
    name: 'Kafka',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apachekafka/apachekafka-original-wordmark.svg',
  },
  {
    stack: ['cloud & database', 'all'],
    name: 'PostgreSQL',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original-wordmark.svg',
  },
  {
    stack: ['cloud & database', 'all'],
    name: 'MySQL',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original-wordmark.svg',
  },
  {
    stack: ['cloud & database', 'all'],
    name: 'Redis',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original-wordmark.svg',
  },
  {
    stack: ['tools', 'all'],
    name: 'Git',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-plain.svg',
  },
  {
    stack: ['tools', 'all'],
    name: 'GitHub',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
  },
  {
    stack: ['tools', 'all'],
    name: 'GitLab',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gitlab/gitlab-original-wordmark.svg',
  },
  {
    stack: ['tools', 'all'],
    name: 'Postman',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg',
  },
  {
    stack: ['tools', 'all'],
    name: 'VS Code',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original-wordmark.svg',
  },
  {
    stack: ['tools', 'all'],
    name: 'Maven',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/maven/maven-original.svg',
  },
  {
    stack: ['cloud & database', 'all'],
    name: 'Docker',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original-wordmark.svg',
  },
  {
    stack: ['cloud & database', 'all'],
    name: 'Kubernetes',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-original.svg',
  },
  {
    stack: ['cloud & database', 'all'],
    name: 'AWS',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg',
  },
];

const projects = [
  {
    id: '1',
    name: 'Syncronus Chat App',
    desc: 'Syncronus Chat App is a real-time full-stack messaging platform built using the MERN stack. It allows users to register, log in securely, manage contacts, join channels, and exchange instant messages with WebSocket support. The app also provides features like profile management, media/file sharing, and persistent chat history for seamless communication.',
    tech: ['React', 'TailwindCSS', 'Node.js', 'MongoDB'],
    img: chatapp,
    carousel: [chatapp1, chatapp2, chatapp3],
    source_link: 'https://github.com/ishanchaturvedi25/Syncronus-Chat-App',
    live_link: 'https://syncronus-chat-app.vercel.app/',
  },
  {
    id: '2',
    name: 'True Feedback',
    desc: 'True Feedback is a web application that allows users to collect anonymous feedback securely. Built using the MERN stack, it enables users to create unique links, share them with others, and receive honest opinions without revealing the sender’s identity. It ensures privacy while fostering transparent and constructive communication.',
    tech: ['React', 'TailwindCSS', 'Node.js', 'MongoDB'],
    img: truefeedback,
    carousel: [truefeedback1, truefeedback2, truefeedback3, truefeedback4],
    source_link: 'https://github.com/ishanchaturvedi25/True-Feedback',
    live_link: 'https://true-feedback-ishan.vercel.app/',
  },
  {
    id: '3',
    name: 'Weather App',
    desc: 'A simple weather application that fetches real-time weather data using an API and displays temperature, conditions, and location-based forecasts in a clean UI.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    img: weatherapp,
    carousel: [weatherapp1],
    source_link: 'https://github.com/ishanchaturvedi25/Weather-App',
    live_link: 'http://weather-app-by-ishan.netlify.app/',
  },
  {
    id: '4',
    name: 'Quiz Web App',
    desc: 'An interactive quiz application where users can answer multiple-choice questions, track their score, and view results at the end of the quiz.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    img: quizapp,
    carousel: [quizapp1, quizapp2, quizapp3, quizapp4, quizapp5],
    source_link: 'https://github.com/ishanchaturvedi25/Quiz-Web-App',
    live_link: 'https://quiz-web-app-by-ishan.netlify.app/',
  },
  {
    id: '5',
    name: 'ToDo List',
    desc: 'A task management app that allows users to add, edit, mark as complete, and delete tasks, with data stored locally in the browser.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    img: todoapp,
    carousel: [todoapp1, todoapp2, todoapp3, todoapp4],
    source_link: 'https://github.com/ishanchaturvedi25/ToDo-List',
    live_link: 'http://todo-tasks-github.netlify.app/',
  },
];

const services = [
  {
    id: 1,
    icon: responsive,
    title: 'Responsive Design',
    text: 'I specialize in creating websites that are not just visually stunning but also highly adaptable. My responsive designs ensure that your site looks and works perfectly on any device, providing an exceptional user experience regardless of screen size.',
  },
  {
    id: 2,
    icon: react,
    title: 'Front-end Development',
    text: 'I breathe life into your creative ideas by translating them into captivating web interfaces. Using the latest frontend technologies and best practices, I build engaging, user-friendly websites that leave a lasting impression.',
  },
  {
    id: 3,
    icon: fullstack,
    title: 'Back-end Development',
    text: 'My backend development expertise forms the backbone of your web application. I design and build robust, efficient, and secure server-side solutions that handle data management and business logic seamlessly, ensuring your website functions flawlessly.',
  },
];

const navLinks = [
  {
    id: 1,
    name: 'About',
    url: '/#about',
  },
  {
    id: 2,
    name: 'Service',
    url: '/#service',
  },
  {
    id: 3,
    name: 'Work',
    url: '/#work',
  },
  {
    id: 4,
    name: 'Contact',
    url: '/#contact',
  },
];

export {
  technologies, projects, social, services, navLinks,
};
