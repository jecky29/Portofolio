import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Linkedin, Github, Download, Award, Briefcase, Code2, CheckCircle2 } from "lucide-react"

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-xl font-semibold">
              QA Portfolio
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <Link href="#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                About
              </Link>
              <Link
                href="#experience"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Experience
              </Link>
              <Link href="#projects" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Projects
              </Link>
              <Link
                href="#certificates"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Certificates
              </Link>
              <Link href="#skills" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Skills
              </Link>
              <Link href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-balance">
              Senior Software Quality Assurance Engineer
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
              Ensuring software excellence through meticulous testing and quality assurance practices. Building
              reliable, scalable, and high-performance applications.
            </p>
            <div className="flex items-center gap-4 pt-4">
              <Button asChild size="lg">
                <Link href="#contact">Get In Touch</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="#cv-download">
                  <Download className="mr-2 h-4 w-4" />
                  Download CV
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-8">
            <div className="space-y-2">
              <h2 className="text-sm uppercase tracking-wider text-muted-foreground">About Me</h2>
              <h3 className="text-3xl font-bold">Who I Am</h3>
            </div>
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-lg leading-relaxed text-muted-foreground">
                I am a <span className="text-foreground font-semibold">Senior Software Quality Assurance Engineer</span>{" "}
                with over
                <span className="text-foreground font-semibold"> 7 years of experience</span> in the software testing
                industry. My expertise spans across manual and automated testing, test strategy development, and leading
                QA teams to deliver high-quality software products.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Throughout my career, I have developed a deep understanding of various testing methodologies, including
                functional testing, regression testing, performance testing, and security testing. I am passionate about
                continuous improvement and implementing best practices to ensure software reliability and user
                satisfaction.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                I believe in the power of automation and have successfully implemented test automation frameworks that
                have significantly reduced testing time while improving test coverage and accuracy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-6 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-12">
            <div className="space-y-2">
              <h2 className="text-sm uppercase tracking-wider text-muted-foreground">Experience</h2>
              <h3 className="text-3xl font-bold">Work History</h3>
            </div>

            <div className="space-y-8">
              {/* Experience 1 */}
              <Card className="border-l-4 border-l-primary">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="text-xl">Senior QA Engineer</CardTitle>
                      <CardDescription className="text-base">Tech Solutions Inc.</CardDescription>
                    </div>
                    <Badge variant="secondary">2021 — Present</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-2">
                      <CheckCircle2 className="h-5 w-5 mt-0.5 flex-shrink-0 text-primary" />
                      <span>
                        Lead a team of 5 QA engineers in developing and executing comprehensive test strategies
                      </span>
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle2 className="h-5 w-5 mt-0.5 flex-shrink-0 text-primary" />
                      <span>Implemented automated testing framework reducing testing time by 60%</span>
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle2 className="h-5 w-5 mt-0.5 flex-shrink-0 text-primary" />
                      <span>Established CI/CD pipeline integration for automated testing workflows</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Experience 2 */}
              <Card className="border-l-4 border-l-primary">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="text-xl">QA Engineer</CardTitle>
                      <CardDescription className="text-base">Digital Innovations Ltd.</CardDescription>
                    </div>
                    <Badge variant="secondary">2019 — 2021</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-2">
                      <CheckCircle2 className="h-5 w-5 mt-0.5 flex-shrink-0 text-primary" />
                      <span>
                        Performed functional, regression, and integration testing for web and mobile applications
                      </span>
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle2 className="h-5 w-5 mt-0.5 flex-shrink-0 text-primary" />
                      <span>Developed test cases and test plans for multiple projects simultaneously</span>
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle2 className="h-5 w-5 mt-0.5 flex-shrink-0 text-primary" />
                      <span>Collaborated with development teams using Agile methodologies</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Experience 3 */}
              <Card className="border-l-4 border-l-primary">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="text-xl">Junior QA Tester</CardTitle>
                      <CardDescription className="text-base">StartUp Technologies</CardDescription>
                    </div>
                    <Badge variant="secondary">2018 — 2019</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-2">
                      <CheckCircle2 className="h-5 w-5 mt-0.5 flex-shrink-0 text-primary" />
                      <span>Executed manual test cases for web-based applications</span>
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle2 className="h-5 w-5 mt-0.5 flex-shrink-0 text-primary" />
                      <span>Reported and tracked bugs using JIRA and maintained test documentation</span>
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle2 className="h-5 w-5 mt-0.5 flex-shrink-0 text-primary" />
                      <span>Participated in requirement analysis and sprint planning meetings</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-12">
            <div className="space-y-2">
              <h2 className="text-sm uppercase tracking-wider text-muted-foreground">Projects</h2>
              <h3 className="text-3xl font-bold">Project Participation</h3>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="group hover:border-primary transition-colors">
                <CardHeader>
                  <Briefcase className="h-8 w-8 mb-2 text-primary" />
                  <CardTitle>E-Commerce Platform Testing</CardTitle>
                  <CardDescription>2023 - 2024</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Led comprehensive testing for a large-scale e-commerce platform serving 100K+ daily users.
                    Implemented automated testing suite covering payment processing, inventory management, and user
                    authentication.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">Selenium</Badge>
                    <Badge variant="outline">API Testing</Badge>
                    <Badge variant="outline">Performance</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card className="group hover:border-primary transition-colors">
                <CardHeader>
                  <Briefcase className="h-8 w-8 mb-2 text-primary" />
                  <CardTitle>Mobile Banking App QA</CardTitle>
                  <CardDescription>2022 - 2023</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Conducted security and functional testing for a mobile banking application. Ensured compliance with
                    financial regulations and implemented security testing protocols.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">Appium</Badge>
                    <Badge variant="outline">Security Testing</Badge>
                    <Badge variant="outline">iOS/Android</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card className="group hover:border-primary transition-colors">
                <CardHeader>
                  <Briefcase className="h-8 w-8 mb-2 text-primary" />
                  <CardTitle>Healthcare Management System</CardTitle>
                  <CardDescription>2021 - 2022</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Performed end-to-end testing for a healthcare management system. Focused on data integrity, HIPAA
                    compliance, and system reliability.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">Manual Testing</Badge>
                    <Badge variant="outline">Compliance</Badge>
                    <Badge variant="outline">Database Testing</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card className="group hover:border-primary transition-colors">
                <CardHeader>
                  <Briefcase className="h-8 w-8 mb-2 text-primary" />
                  <CardTitle>SaaS Dashboard Platform</CardTitle>
                  <CardDescription>2020 - 2021</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Developed automated test suite for a multi-tenant SaaS platform. Implemented cross-browser testing
                    and performance monitoring.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">Cypress</Badge>
                    <Badge variant="outline">Cross-browser</Badge>
                    <Badge variant="outline">Load Testing</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Certificates Section */}
      <section id="certificates" className="py-20 px-6 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-12">
            <div className="space-y-2">
              <h2 className="text-sm uppercase tracking-wider text-muted-foreground">Certificates</h2>
              <h3 className="text-3xl font-bold">Professional Certifications</h3>
            </div>

            <div className="grid gap-4">
              <Card className="border-l-4 border-l-primary">
                <CardHeader className="flex flex-row items-start gap-4">
                  <Award className="h-10 w-10 text-primary flex-shrink-0" />
                  <div className="space-y-1 flex-1">
                    <CardTitle>ISTQB Advanced Level Test Automation Engineer</CardTitle>
                    <CardDescription>International Software Testing Qualifications Board • 2023</CardDescription>
                  </div>
                </CardHeader>
              </Card>

              <Card className="border-l-4 border-l-primary">
                <CardHeader className="flex flex-row items-start gap-4">
                  <Award className="h-10 w-10 text-primary flex-shrink-0" />
                  <div className="space-y-1 flex-1">
                    <CardTitle>Certified Software Quality Analyst (CSQA)</CardTitle>
                    <CardDescription>Quality Assurance Institute • 2022</CardDescription>
                  </div>
                </CardHeader>
              </Card>

              <Card className="border-l-4 border-l-primary">
                <CardHeader className="flex flex-row items-start gap-4">
                  <Award className="h-10 w-10 text-primary flex-shrink-0" />
                  <div className="space-y-1 flex-1">
                    <CardTitle>ISTQB Foundation Level Certificate</CardTitle>
                    <CardDescription>International Software Testing Qualifications Board • 2019</CardDescription>
                  </div>
                </CardHeader>
              </Card>

              <Card className="border-l-4 border-l-primary">
                <CardHeader className="flex flex-row items-start gap-4">
                  <Award className="h-10 w-10 text-primary flex-shrink-0" />
                  <div className="space-y-1 flex-1">
                    <CardTitle>Certified Agile Tester (CAT)</CardTitle>
                    <CardDescription>Scrum Alliance • 2020</CardDescription>
                  </div>
                </CardHeader>
              </Card>

              <Card className="border-l-4 border-l-primary">
                <CardHeader className="flex flex-row items-start gap-4">
                  <Award className="h-10 w-10 text-primary flex-shrink-0" />
                  <div className="space-y-1 flex-1">
                    <CardTitle>AWS Certified Cloud Practitioner</CardTitle>
                    <CardDescription>Amazon Web Services • 2021</CardDescription>
                  </div>
                </CardHeader>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-12">
            <div className="space-y-2">
              <h2 className="text-sm uppercase tracking-wider text-muted-foreground">Skills & Tools</h2>
              <h3 className="text-3xl font-bold">Technical Expertise</h3>
            </div>

            <div className="space-y-8">
              {/* Testing Types */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold flex items-center gap-2">
                  <Code2 className="h-5 w-5 text-primary" />
                  Testing Methodologies
                </h4>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="text-sm">
                    Manual Testing
                  </Badge>
                  <Badge variant="secondary" className="text-sm">
                    Automated Testing
                  </Badge>
                  <Badge variant="secondary" className="text-sm">
                    API Testing
                  </Badge>
                  <Badge variant="secondary" className="text-sm">
                    Performance Testing
                  </Badge>
                  <Badge variant="secondary" className="text-sm">
                    Security Testing
                  </Badge>
                  <Badge variant="secondary" className="text-sm">
                    Regression Testing
                  </Badge>
                  <Badge variant="secondary" className="text-sm">
                    Integration Testing
                  </Badge>
                  <Badge variant="secondary" className="text-sm">
                    UAT
                  </Badge>
                </div>
              </div>

              {/* Automation Tools */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold flex items-center gap-2">
                  <Code2 className="h-5 w-5 text-primary" />
                  Automation Tools
                </h4>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="text-sm">
                    Selenium WebDriver
                  </Badge>
                  <Badge variant="secondary" className="text-sm">
                    Cypress
                  </Badge>
                  <Badge variant="secondary" className="text-sm">
                    Playwright
                  </Badge>
                  <Badge variant="secondary" className="text-sm">
                    Appium
                  </Badge>
                  <Badge variant="secondary" className="text-sm">
                    TestNG
                  </Badge>
                  <Badge variant="secondary" className="text-sm">
                    JUnit
                  </Badge>
                  <Badge variant="secondary" className="text-sm">
                    Jest
                  </Badge>
                  <Badge variant="secondary" className="text-sm">
                    Cucumber
                  </Badge>
                </div>
              </div>

              {/* Programming Languages */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold flex items-center gap-2">
                  <Code2 className="h-5 w-5 text-primary" />
                  Programming Languages
                </h4>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="text-sm">
                    Java
                  </Badge>
                  <Badge variant="secondary" className="text-sm">
                    Python
                  </Badge>
                  <Badge variant="secondary" className="text-sm">
                    JavaScript
                  </Badge>
                  <Badge variant="secondary" className="text-sm">
                    TypeScript
                  </Badge>
                  <Badge variant="secondary" className="text-sm">
                    SQL
                  </Badge>
                </div>
              </div>

              {/* Tools & Platforms */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold flex items-center gap-2">
                  <Code2 className="h-5 w-5 text-primary" />
                  Tools & Platforms
                </h4>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="text-sm">
                    JIRA
                  </Badge>
                  <Badge variant="secondary" className="text-sm">
                    TestRail
                  </Badge>
                  <Badge variant="secondary" className="text-sm">
                    Postman
                  </Badge>
                  <Badge variant="secondary" className="text-sm">
                    Git
                  </Badge>
                  <Badge variant="secondary" className="text-sm">
                    Jenkins
                  </Badge>
                  <Badge variant="secondary" className="text-sm">
                    Docker
                  </Badge>
                  <Badge variant="secondary" className="text-sm">
                    AWS
                  </Badge>
                  <Badge variant="secondary" className="text-sm">
                    Azure DevOps
                  </Badge>
                  <Badge variant="secondary" className="text-sm">
                    BrowserStack
                  </Badge>
                  <Badge variant="secondary" className="text-sm">
                    JMeter
                  </Badge>
                </div>
              </div>

              {/* Methodologies */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold flex items-center gap-2">
                  <Code2 className="h-5 w-5 text-primary" />
                  Methodologies & Practices
                </h4>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="text-sm">
                    Agile/Scrum
                  </Badge>
                  <Badge variant="secondary" className="text-sm">
                    CI/CD
                  </Badge>
                  <Badge variant="secondary" className="text-sm">
                    Test-Driven Development
                  </Badge>
                  <Badge variant="secondary" className="text-sm">
                    Behavior-Driven Development
                  </Badge>
                  <Badge variant="secondary" className="text-sm">
                    DevOps
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-12">
            <div className="space-y-2">
              <h2 className="text-sm uppercase tracking-wider text-muted-foreground">Contact</h2>
              <h3 className="text-3xl font-bold">Get In Touch</h3>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  I'm always open to discussing quality assurance strategies, automation opportunities, or potential
                  collaborations. Feel free to reach out!
                </p>

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <a
                        href="mailto:your.email@example.com"
                        className="text-foreground hover:text-primary transition-colors"
                      >
                        your.email@example.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Linkedin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">LinkedIn</p>
                      <a
                        href="https://linkedin.com/in/yourprofile"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-foreground hover:text-primary transition-colors"
                      >
                        linkedin.com/in/yourprofile
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Github className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">GitHub</p>
                      <a
                        href="https://github.com/yourprofile"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-foreground hover:text-primary transition-colors"
                      >
                        github.com/yourprofile
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Send a Message</CardTitle>
                  <CardDescription>I'll get back to you as soon as possible</CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium">
                        Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        placeholder="Your name"
                        className="w-full px-3 py-2 bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium">
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        className="w-full px-3 py-2 bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-medium">
                        Message
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        placeholder="Your message..."
                        className="w-full px-3 py-2 bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                      />
                    </div>
                    <Button type="submit" className="w-full">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CV Download Section */}
      <section id="cv-download" className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <Card className="bg-primary text-primary-foreground border-0">
            <CardContent className="p-12 text-center">
              <Download className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-4">Download My CV</h3>
              <p className="text-primary-foreground/90 mb-6 max-w-2xl mx-auto">
                Get a complete overview of my experience, skills, and achievements in a downloadable PDF format.
              </p>
              <Button size="lg" variant="secondary" asChild>
                <a href="/cv.pdf" download>
                  <Download className="mr-2 h-5 w-5" />
                  Download CV (PDF)
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-border">
        <div className="container mx-auto max-w-4xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">© 2025 QA Portfolio. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a
                href="https://linkedin.com/in/yourprofile"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://github.com/yourprofile"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="mailto:your.email@example.com"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
