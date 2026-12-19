import { Component } from '@angular/core';
import { About } from '../about/about';
import { Education } from '../education/education';
import { Experience } from '../experience/experience';
import { Footer } from '../footer/footer';
import { Profile } from '../profile/profile';
import { ProjectModal } from '../project-modal/project-modal';
import { Projects } from '../projects/projects';
import { Recomdendaciones } from '../recomdendaciones/recomdendaciones';
import { SideNav } from '../side-nav/side-nav';
import { Skills } from '../skills/skills';

@Component({
  selector: 'app-content',
  imports: [Profile, SideNav, About, Projects, Experience, Recomdendaciones, Education, Skills, Footer, ProjectModal],
  templateUrl: './content.html',
  styleUrl: './content.css'
})
export class Content {

}
