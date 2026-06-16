/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Certification {
  title: string;
  provider: string;
  year: number;
  id: string;
  skills: string[];
}

export interface Project {
  title: string;
  year: string;
  tags: string[];
  description: string[];
  accuracy?: string;
  uptime?: string;
  github: string;
}

export interface Skill {
  name: string;
  category: string;
  icon: string;
  proficiency: number;
}
