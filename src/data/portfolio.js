/**
 * All the text on the site lives in this file.
 * Change a value here and every section that uses it updates.
 *
 * Anything written [In square brackets] is a placeholder. The site leaves it
 * out until you replace it with the real value.
 */
import {
  Activity, Archive, BadgeCheck, Blocks, Braces, Cable, ChefHat, Container, Database, FileCode, FileKey, GitBranch,
  Github, Globe, GraduationCap, HardDrive, KeyRound, Lock, MapPin, Monitor, Network, PlayCircle, Server, Settings2, ShieldCheck,
   Split, SquareTerminal, Table, Workflow, Package,
} from 'lucide-react';

export const profile = {
  name: 'Anubhav Sharma',
  title: 'DevOps Engineer | AWS Cloud | Automation | CI/CD',
  intro:
    "I'm a Computer Science graduate and AWS Certified Cloud Practitioner with a strong interest in cloud infrastructure, DevOps practices, automation, and scalable application deployment. I enjoy learning new technologies and building practical projects using modern DevOps tools.",
  location: 'Kalyan, Mumbai, Maharashtra, India',
  email: 'anubhavsharma7689@gmail.com',
  // Country code first. Spaces and + are fine.
  whatsapp: '+91 81088 64126',
  // Text already filled in when a visitor opens the chat.
  whatsappMessage: 'Hi Anubhav, I saw your portfolio and would like to connect.',
  github: 'https://github.com/anubhav43',
  linkedin: 'https://linkedin.com/in/anubhav-ashok-sharma/',

  // Put your PDF in the public folder, then write its name here: 'resume.pdf'
  resume: 'Anubhav_Sharma_DevOps_Engineer_Resume.pdf',
};

export const navigation = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

/** The strip of key facts at the bottom of the hero. */
export const keyFacts = [
  { icon: BadgeCheck, title: 'AWS Certified', text: 'Cloud Practitioner, CLF-C02' },
  { icon: GraduationCap, title: 'Computer Science graduate', text: 'University of Mumbai, 2026' },
  { icon: MapPin, title: 'Kalyan, Mumbai', text: 'Maharashtra, India' },
];

export const about = {
  paragraphs: [
    'I graduated in Computer Science from the University of Mumbai in 2026, and I hold the AWS Certified Cloud Practitioner certification.',
    'My interest is in what happens after the code is written: the cloud infrastructure it runs on, the CI/CD pipeline that ships it, and the containers and automation that make each release repeatable.',
    'I have hands-on experience with AWS services and Linux administration. I like solving technical problems, and I keep learning new tools by building with them.',
  ],
};

/**
 * Stages of the delivery workflow above the skill cards.
 * Selecting one highlights every skill that lists its id under `stages`.
 */
export const workflow = [
  { id: 'code', label: 'Code', note: 'Write it and keep its history' },
  { id: 'build', label: 'Build', note: 'Package it the same way every time' },
  { id: 'provision', label: 'Provision', note: 'Create the infrastructure' },
  { id: 'configure', label: 'Configure', note: 'Set up and secure the servers' },
  { id: 'run', label: 'Run', note: 'Serve it to users' },
  { id: 'observe', label: 'Observe', note: 'Watch how it behaves' },
];

/** `tone` sets the icon colour: cyan (network), blue (compute) or violet (automation). */
export const skillGroups = [
  {
    title: 'Cloud platforms', tone: 'blue',
    skills: [
      { name: 'AWS EC2', icon: Server, stages: ['provision', 'run'] },
      { name: 'IAM', icon: KeyRound, stages: ['provision', 'configure'] },
      { name: 'S3', icon: Archive, stages: ['provision', 'run'] },
      { name: 'VPC', icon: Network, stages: ['provision'] },
      { name: 'RDS', icon: Database, stages: ['provision', 'run'] },
      { name: 'Route 53', icon: Globe, stages: ['provision', 'run'] },
      { name: 'CloudWatch', icon: Activity, stages: ['observe'] },
      { name: 'EBS', icon: HardDrive, stages: ['provision'] },
    ],
  },
  {
    title: 'CI/CD and build tools', tone: 'violet',
    skills: [
      { name: 'Docker', icon: Container, stages: ['build', 'run'] },
      { name: 'Jenkins', icon: Workflow, stages: ['build'] },
      { name: 'Git', icon: GitBranch, stages: ['code'] },
      { name: 'GitHub', icon: Github, stages: ['code'] },
      { name: 'GitHub Actions', icon: PlayCircle, stages: ['build'] },
      { name: 'Maven', icon: Package, stages: ['build'] },
    ],
  },
  {
    title: 'Networking', tone: 'cyan',
    skills: [
      { name: 'TCP/IP', icon: Cable, stages: ['run'] },
      { name: 'DNS', icon: Globe, stages: ['run'] },
      { name: 'HTTP/HTTPS', icon: Lock, stages: ['run'] },
      { name: 'Subnetting', icon: Split, stages: ['provision'] },
      { name: 'Security Groups', icon: ShieldCheck, stages: ['provision', 'configure'] },
      { name: 'SSH', icon: FileKey, stages: ['configure'] },
    ],
  },
  {
    title: 'IaC and automation', tone: 'violet',
    skills: [
      { name: 'Terraform', icon: Blocks, stages: ['provision'] },
      { name: 'Ansible', icon: Settings2, stages: ['configure'] },
      { name: 'Chef', icon: ChefHat, stages: ['configure'] },
    ],
  },
  {
    title: 'Programming and scripting', tone: 'blue',
    skills: [
      { name: 'Python', icon: FileCode, stages: ['code'] },
      { name: 'Bash/Shell scripting', icon: SquareTerminal, stages: ['code', 'configure'] },
      { name: 'JavaScript', icon: Braces, stages: ['code'] },
      { name: 'SQL', icon: Table, stages: ['code'] },
    ],
  },
  {
    title: 'Operating systems', tone: 'blue',
    skills: [
      { name: 'Ubuntu Linux', icon: SquareTerminal, stages: ['configure', 'run'] },
      { name: 'Amazon Linux', icon: SquareTerminal, stages: ['configure', 'run'] },
      { name: 'Windows', icon: Monitor, stages: ['configure'] },
    ],
  },
];

/**
 * Projects. To add one, copy the first object and change its values.
 *
 * Picture, in order of preference:
 *   image         a file in the public folder, e.g. 'projects/my-app.png'
 *   architecture  a diagram drawn from data (see below)
 *   neither       a labelled empty frame
 *
 * architecture is a list of columns, read left to right. Each column holds
 * nodes. A highlight whose `node` matches a node's id lights it up on hover.
 *
 * liveDemo: leave empty to hide the Live demo button.
 */
export const projects = [
  {
    title: 'Blood Bank Management System on AWS',
    description:
      'Designed and deployed a Django-based Blood Bank Management System using AWS cloud infrastructure.',
    technologies: ['AWS EC2', 'Application Load Balancer', 'Amazon RDS', 'Amazon S3', 'IAM', 'ACM', 'Nginx', 'Gunicorn', 'Django'],
    highlights: [
      { text: 'Hosted the application on EC2.', node: 'ec2' },
      { text: 'Configured ALB with HTTPS.', node: 'alb' },
      { text: 'Integrated Amazon RDS for database management.', node: 'rds' },
      { text: 'Used S3 for image storage.', node: 's3' },
      { text: 'Implemented IAM roles for secure AWS access.', node: 'iam' },
    ],
    image: '',
    architecture: [
      [{ id: 'user', label: 'Visitor', note: 'Browser', icon: Monitor, tone: 'cyan' }],
      [{ id: 'alb', label: 'Load balancer', note: 'HTTPS with an ACM certificate', icon: Split, tone: 'cyan' }],
      [
        { id: 'ec2', label: 'EC2', note: 'Application server', icon: Server, tone: 'blue', layers: ['Nginx', 'Gunicorn', 'Django'] },
        { id: 'iam', label: 'IAM role', note: 'Grants AWS access', icon: KeyRound, tone: 'violet' },
      ],
      [
        { id: 'rds', label: 'Amazon RDS', note: 'Database', icon: Database, tone: 'violet' },
        { id: 's3', label: 'Amazon S3', note: 'Image storage', icon: Archive, tone: 'violet' },
      ],
    ],
    github: 'https://github.com/anubhav43/Blood-Bank-System',
    liveDemo: '',
  },
];

/** Empty slots shown after the projects. Set to 0 to hide them. */
export const emptyProjectSlots = 0;

export const certifications = [
  {
    title: 'AWS Certified Cloud Practitioner',
    code: 'CLF-C02',
    issuer: 'Amazon Web Services',
    level: 'Certified Cloud Practitioner',
    issued: 'September 3, 2026',
    expires: 'September 3, 2029',
    // Visitors can enter this number at verifyUrl to confirm the certificate.
    validationNumber: 'fcec1ee8e1054eca924e5374fb5c8c01',
    verifyUrl: 'https://aws.amazon.com/verification',
    // A file in the public folder
    image: 'certificates/aws-cloud-practitioner.webp',
  },
];

export const experience = [
  {
    role: 'DevOps Intern', company: 'Elevate Labs', period: '[Add dates]', type: 'Internship',
    description: 'Internship focused on DevOps practices and tools.',
  },
  {
    role: 'AWS Cloud Training', company: 'Magic Bus', period: '[Add dates]', type: 'Training',
    description: 'Training programme covering AWS cloud services.',
  },
];

export const education = [
  {
    degree: 'Bachelor of Science in Computer Science',
    school: 'University of Mumbai',
    college: 'Laxman Devram Sonawane College, Kalyan',
    year: '2026',
    grade: 'CGPA 9.4/10',
  },
];

export const footer = {
  credit: 'Designed & Built by Anubhav Sharma',
  tagline: 'Building, Automating & Deploying the Future.',
};
