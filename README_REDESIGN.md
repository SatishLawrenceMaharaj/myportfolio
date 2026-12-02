# Portfolio redesign - 2026

This version updates the original portfolio around the current resume and a more senior cloud/platform engineering identity.

## Design direction
- Deep navy + cyan visual system matching the resume
- Glassmorphism panels, subtle grid texture and ambient lighting
- Framer Motion entrance/scroll interactions
- Custom animated Canvas cloud/network hero visual (dependency-light alternative to a Three.js scene)
- Responsive bento project gallery
- Grouped technical capability cards
- Modern career timeline
- Dedicated MBA / AWS CCP / BSc credentials section
- Updated resume PDF embedded at `/Satish_Maharaj_Resume_2026.pdf`

## Content updates
- DevOps Engineer / Cloud & Platform Engineering positioning
- AWS + Azure, Terraform/Terragrunt, CI/CD, DevSecOps and enterprise platform emphasis
- MBA - University of Bedfordshire, October 2026
- AWS Certified Cloud Practitioner - September 2026
- BSc Computer Science (Special), First Class Honours - UWI
- Updated role chronology and descriptions based on the 2026 resume

## Run locally
```bash
npm install
npm run dev
```

## Production check
```bash
npm run build
```

The sandbox used to prepare this redesign could not complete npm dependency installation within its execution window, so run the production build after installing dependencies locally or in CI/Vercel.
