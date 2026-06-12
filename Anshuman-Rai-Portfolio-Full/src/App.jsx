import { SpeedInsights } from '@vercel/speed-insights/react';
import {profile} from './data/profile';
export default function App(){return <div style={{fontFamily:'Arial',padding:'40px'}}>
<h1>{profile.name}</h1><h2>{profile.title}</h2><p>{profile.about}</p>
<h3>Projects</h3><ul>{profile.projects.map(p=><li key={p.title}>{p.title}</li>)}</ul>
<SpeedInsights />
</div>}