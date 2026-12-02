import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Getting Started',
      items: [
        'getting-started/installation',
        'getting-started/quickstart',
        'getting-started/first-proof',
        'getting-started/contributor-guide',
      ],
    },
    {
      type: 'category',
      label: 'Core Concepts',
      items: [
        'concepts/zero-knowledge',
        'concepts/groth16',
        'concepts/groth16-vs-plonk-vs-starks',
        'concepts/merkle-trees',
      ],
    },
    {
      type: 'category',
      label: 'Circuits',
      items: [
        'circuits/overview',
        'circuits/identity',
        'circuits/membership',
      ],
    },
    {
      type: 'category',
      label: 'Tutorials',
      items: [
        'tutorials/identity-verification',
        'tutorials/private-voting',
      ],
    },
    {
      type: 'category',
      label: 'Reference',
      items: [
        'contracts/overview',
        'contracts/groth16-verifier',
        'sdk/overview',
        'sdk/api-reference',
        'PROOF_LIFECYCLE',
        'TRUSTED_SETUP_WALKTHROUGH',
        'SNARKJS_MIGRATION',
        'CODE_PLAYGROUND',
        'TROUBLESHOOTING',
        'COMMUNITY_RESOURCES',
        'faq',
      ],
    },
  ],
};

export default sidebars;
