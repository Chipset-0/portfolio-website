export interface Link {
    link: string,
    displayText: string
}

export interface Project {
    name: string,
    description: string,
    technologies: string[],
    links: Link[]
}