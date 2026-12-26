import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUnity, faPython, faJs } from '@fortawesome/free-brands-svg-icons';
import Chip from '@mui/material/Chip';
import '../assets/styles/Expertise.scss';

const labelsFirst = [
    "Unity",
    "Unreal Engine 5",
    "C#",
    "C++",
    "HLSL",
    "Blender",
    "Substance 3D",
    "3ds Max",
    "Photoshop",
    "VR",
    "Path Tracing",
];

const labelsSecond = [
    "Python",
    "PyTorch",
    "ComfyUI",
    "OpenAI API",
    "Stable Diffusion",
    "ControlNet",
    "LoRA",
    "Unreal Engine 5",
    "Substance 3D",
];

const labelsThird = [
    "Python",
    "TypeScript",
    "JavaScript",
    "React",
    "FastAPI",
    "SQL",
    "PostgreSQL",
    "Docker",
    "AWS",
    "HTML",
    "CSS",
    "Swift",
    "Kotlin",
    "Git",
];

function Expertise() {
    return (
    <div className="container" id="expertise">
        <div className="skills-container">
            <h1>Expertise</h1>
            <div className="skills-grid">
                <div className="skill">
                    <FontAwesomeIcon icon={faJs} size="3x"/>
                    <h3>Full-Stack Apps</h3>
                    <p>I built Payment Desk, a web app that matches payment records to bank statements, and put it online with Docker and AWS. I also built an internal documentation portal at OpenText and the Android client for a team budgeting app.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsThird.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faPython} size="3x"/>
                    <h3>AI Tools & Integrations</h3>
                    <p>At Infold Games I built plugins that connect Substance 3D to ComfyUI, wrote custom ComfyUI nodes, and helped extend ComfyUI into a multi-user tool for the studio. On my own I built Recall, an iOS app that answers questions from your saved links, photos, and documents.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsSecond.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faUnity} size="3x"/>
                    <h3>Real-Time Graphics & Simulation</h3>
                    <p>I build gameplay systems and visual effects in Unity and Unreal Engine 5, write custom HLSL shaders, and optimize rendering. At NeuroFlex I cut draw calls by up to 70% in static scenes. I also wrote a Monte Carlo path tracer from scratch.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsFirst.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>
    );
}

export default Expertise;
