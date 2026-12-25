/**
 * Interactive Skill-Project Network Graph
 * Force-directed graph using D3.js
 * Skills = Tech skills (languages, frameworks, tools)
 * Projects = Connected by the technologies they use
 */

(function() {
  'use strict';

  // ==========================================================================
  // Graph Data - Tech Skills and Projects with relationships
  // ==========================================================================

  // Tech skills grouped by type
  const skills = [
    // Languages
    { id: 'python', name: 'Python', type: 'language' },
    { id: 'typescript', name: 'TypeScript', type: 'language' },
    { id: 'javascript', name: 'JavaScript', type: 'language' },
    { id: 'csharp', name: 'C#', type: 'language' },
    { id: 'cpp', name: 'C++', type: 'language' },
    { id: 'go', name: 'Go', type: 'language' },
    { id: 'solidity', name: 'Solidity', type: 'language' },
    { id: 'ocaml', name: 'OCaml', type: 'language' },
    { id: 'x86asm', name: 'x86-64 ASM', type: 'language' },
    { id: 'rust', name: 'Rust', type: 'language' },

    // Frameworks & Libraries
    { id: 'react', name: 'React', type: 'framework' },
    { id: 'nextjs', name: 'Next.js', type: 'framework' },
    { id: 'svelte', name: 'Svelte', type: 'framework' },
    { id: 'sveltekit', name: 'SvelteKit', type: 'framework' },
    { id: 'vue', name: 'Vue', type: 'framework' },
    { id: 'unity', name: 'Unity', type: 'framework' },
    { id: 'dotnet', name: '.NET', type: 'framework' },
    { id: 'winforms', name: 'WinForms', type: 'framework' },
    { id: 'fastapi', name: 'FastAPI', type: 'framework' },
    { id: 'echo', name: 'Echo', type: 'framework' },
    { id: 'honojs', name: 'Hono.js', type: 'framework' },
    { id: 'tamagui', name: 'Tamagui', type: 'framework' },
    { id: 'radixui', name: 'Radix UI', type: 'framework' },
    { id: 'tailwind', name: 'Tailwind', type: 'framework' },
    { id: 'p5js', name: 'p5.js', type: 'framework' },
    { id: 'directx', name: 'DirectX', type: 'framework' },
    { id: 'tauri', name: 'Tauri', type: 'framework' },
    { id: 'dioxus', name: 'Dioxus', type: 'framework' },
    { id: 'axum', name: 'axum', type: 'framework' },

    // AI/ML
    { id: 'pytorch', name: 'PyTorch', type: 'ai' },
    { id: 'tensorflow', name: 'TensorFlow', type: 'ai' },
    { id: 'keras', name: 'Keras', type: 'ai' },
    { id: 'huggingface', name: 'HuggingFace', type: 'ai' },
    { id: 'bert', name: 'BERT', type: 'ai' },
    { id: 'diengine', name: 'DI-engine', type: 'ai' },
    { id: 'gymnasium', name: 'Gymnasium', type: 'ai' },
    { id: 'flair', name: 'Flair NLP', type: 'ai' },

    // DevOps & Tools
    { id: 'docker', name: 'Docker', type: 'devops' },
    { id: 'postgresql', name: 'PostgreSQL', type: 'devops' },
    { id: 'mongodb', name: 'MongoDB', type: 'devops' },
    { id: 'minio', name: 'MinIO', type: 'devops' },
    { id: 'hardhat', name: 'Hardhat', type: 'devops' },
    { id: 'websocket', name: 'WebSocket', type: 'devops' },
    { id: 'cloudflare', name: 'Cloudflare', type: 'devops' },
    { id: 'menhir', name: 'Menhir', type: 'devops' },
    { id: 'dune', name: 'Dune', type: 'devops' },
    { id: 'convex', name: 'Convex', type: 'devops' },

    // Web3
    { id: 'ethersjs', name: 'ethers.js', type: 'web3' },
    { id: 'web3js', name: 'Web3.js', type: 'web3' },
    { id: 'openzeppelin', name: 'OpenZeppelin', type: 'web3' },
  ];

  const projects = window.PROJECTS.map(project => ({
    id: project.id,
    name: project.shortName || project.name,
    url: project.source,
    skills: project.graph
  }));

  // ==========================================================================
  // Color Scheme - Clean, consistent palette
  // ==========================================================================

  const typeColors = {
    language: '#60a5fa',   // Blue
    framework: '#4ade80',  // Green
    ai: '#c084fc',         // Purple
    devops: '#fbbf24',     // Yellow
    web3: '#00d9ff',       // Cyan
    project: '#f0f6fc'     // White/Light
  };

  // ==========================================================================
  // Build Graph Structure
  // ==========================================================================

  function buildGraph() {
    const nodes = [];
    const links = [];
    const usedSkills = new Set();

    // First pass: identify which skills are actually used
    projects.forEach(project => {
      project.skills.forEach(skillId => usedSkills.add(skillId));
    });

    // Add only used skill nodes
    skills.forEach(skill => {
      if (usedSkills.has(skill.id)) {
        nodes.push({
          id: skill.id,
          name: skill.name,
          nodeType: 'skill',
          skillType: skill.type,
          color: typeColors[skill.type]
        });
      }
    });

    // Add project nodes and links
    projects.forEach(project => {
      nodes.push({
        id: project.id,
        name: project.name,
        nodeType: 'project',
        url: project.url,
        color: typeColors.project
      });

      // Create links to skills
      project.skills.forEach(skillId => {
        if (usedSkills.has(skillId)) {
          links.push({
            source: project.id,
            target: skillId
          });
        }
      });
    });

    return { nodes, links };
  }

  // ==========================================================================
  // Layout
  // ==========================================================================

  const CHAR_WIDTH = 7.3;   // IBM Plex Mono at 12px, rounded up
  const NODE_HEIGHT = 26;
  const NODE_GAP = 10;
  const DOT_OFFSET = 9;     // Project dot, measured from the node's left edge
  const MIN_WIDTH = 900;    // Narrower screens scroll the graph sideways
  const HEIGHT = 640;
  const EDGE = 12;

  function sizeNodes(nodes) {
    nodes.forEach(d => {
      const text = d.name.length * CHAR_WIDTH;
      d.w = d.nodeType === 'skill' ? Math.max(48, text + 16) : text + 28;
    });
  }

  // Pushes overlapping labels apart along whichever axis needs the smaller
  // move, then keeps them inside the canvas. Returns true when nothing moved.
  function separate(nodes, width) {
    let settled = true;

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const overlapX = (a.w + b.w) / 2 + NODE_GAP - Math.abs(dx);
        const overlapY = NODE_HEIGHT + NODE_GAP - Math.abs(dy);

        if (overlapX <= 0.5 || overlapY <= 0.5) continue;
        settled = false;

        const axis = overlapX < overlapY ? 'x' : 'y';
        const push = (axis === 'x' ? overlapX * (dx < 0 ? -1 : 1) : overlapY * (dy < 0 ? -1 : 1)) / 2;
        // A node being dragged stays under the pointer.
        if (a.fx == null) a[axis] -= b.fx == null ? push : push * 2;
        if (b.fx == null) b[axis] += a.fx == null ? push : push * 2;
      }
    }

    nodes.forEach(d => {
      d.x = Math.max(d.w / 2 + EDGE, Math.min(width - d.w / 2 - EDGE, d.x));
      d.y = Math.max(NODE_HEIGHT / 2 + EDGE, Math.min(HEIGHT - NODE_HEIGHT / 2 - EDGE, d.y));
    });

    return settled;
  }

  // ==========================================================================
  // Initialize D3 Force Graph
  // ==========================================================================

  const canHover = window.matchMedia('(hover: hover)');
  let simulation = null;

  function initGraph() {
    const container = document.getElementById('network-graph');
    if (!container) return;

    if (typeof d3 === 'undefined') {
      container.innerHTML = '<p class="graph-message">The graph could not be loaded. All projects are listed below.</p>';
      return;
    }

    let drawnWidth = 0;
    const draw = () => {
      const width = Math.max(MIN_WIDTH, container.clientWidth);
      if (width === drawnWidth) return;
      drawnWidth = width;
      drawGraph(container, width);
      container.scrollLeft = (container.scrollWidth - container.clientWidth) / 2;
    };

    draw();

    let resizeTimeout;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(draw, 250);
    });
  }

  function drawGraph(container, width) {
    if (simulation) simulation.stop();
    container.innerHTML = '';

    const { nodes, links } = buildGraph();
    sizeNodes(nodes);

    simulation = d3.forceSimulation(nodes)
      .force('link', d3.forceLink(links).id(d => d.id).distance(90).strength(0.4))
      .force('charge', d3.forceManyBody().strength(-320))
      .force('x', d3.forceX(width / 2).strength(0.05))
      .force('y', d3.forceY(HEIGHT / 2).strength(0.12))
      .stop();

    // Settle the layout before the first paint, so nothing drifts into place.
    nodes.forEach(d => {
      d.x += width / 2;
      d.y += HEIGHT / 2;
    });
    for (let i = 0; i < 300; i++) {
      simulation.tick();
      separate(nodes, width);
    }
    for (let i = 0; i < 300 && !separate(nodes, width); i++);

    const svg = d3.select(container)
      .append('svg')
      .attr('width', width)
      .attr('height', HEIGHT);

    const link = svg.append('g')
      .selectAll('line')
      .data(links)
      .join('line')
      .attr('class', 'graph-link')
      .attr('aria-hidden', 'true');

    const relatedTo = d => links
      .filter(l => l.source === d || l.target === d)
      .map(l => l.source === d ? l.target : l.source);

    // Projects are real links. The graph is a single tab stop; arrow keys move
    // on from there.
    const node = svg.append('g')
      .selectAll('.graph-node')
      .data(nodes)
      .join(enter => enter.append(d =>
        document.createElementNS('http://www.w3.org/2000/svg', d.url ? 'a' : 'g')))
      .attr('class', d => `graph-node graph-node--${d.nodeType}`)
      .attr('tabindex', (d, i) => i === 0 ? 0 : -1)
      .attr('role', d => d.url ? null : 'img')
      .attr('aria-label', d =>
        `${d.name}, ${d.url ? 'uses' : 'used by'} ${relatedTo(d).map(n => n.name).join(', ')}`);

    node.filter(d => d.url)
      .attr('href', d => d.url)
      .attr('target', '_blank')
      .attr('rel', 'noopener');

    node.append('rect')
      .attr('class', d => d.nodeType === 'project' ? 'graph-hit' : null)
      .attr('x', d => -d.w / 2)
      .attr('y', -NODE_HEIGHT / 2)
      .attr('width', d => d.w)
      .attr('height', NODE_HEIGHT)
      .attr('rx', 4)
      .attr('stroke', d => d.nodeType === 'skill' ? d.color : null);

    // Covers the name only, so links still reach the dot.
    const project = node.filter(d => d.nodeType === 'project');

    project.append('rect')
      .attr('x', d => -d.w / 2 + DOT_OFFSET + 7)
      .attr('y', -8)
      .attr('width', d => d.w - DOT_OFFSET - 9)
      .attr('height', 16);

    project.append('circle')
      .attr('cx', d => -d.w / 2 + DOT_OFFSET)
      .attr('r', 5);

    node.append('text')
      .attr('x', d => d.nodeType === 'skill' ? 0 : -d.w / 2 + DOT_OFFSET + 11)
      .attr('dy', '0.35em')
      .attr('text-anchor', d => d.nodeType === 'skill' ? 'middle' : 'start')
      .attr('fill', d => d.nodeType === 'skill' ? d.color : null)
      .text(d => d.name);

    function position() {
      // Links always run from a project to a skill.
      link
        .attr('x1', d => d.source.x - d.source.w / 2 + DOT_OFFSET)
        .attr('y1', d => d.source.y)
        .attr('x2', d => d.target.x)
        .attr('y2', d => d.target.y);
      node.attr('transform', d => `translate(${d.x},${d.y})`);
    }

    position();
    simulation.on('tick', () => {
      separate(nodes, width);
      position();
    });

    // ==========================================================================
    // Highlight and tooltip
    // ==========================================================================

    const tooltip = d3.select(container).append('div').attr('class', 'graph-tooltip');
    let active = null;

    // Tries each side of the node and keeps the one hiding least of what is lit.
    function placeTooltip(tip, d, lit) {
      const w = tip.offsetWidth;
      const h = tip.offsetHeight;
      const minX = container.scrollLeft + 8;
      const maxX = container.scrollLeft + container.clientWidth - w - 8;
      const x = [d.x - d.w / 2 - w - 8, d.x - w / 2, d.x + d.w / 2 + 8];
      const y = [d.y - NODE_HEIGHT / 2 - h - 8, d.y - h / 2, d.y + NODE_HEIGHT / 2 + 8];
      let best = null;

      y.forEach((rawTop, row) => x.forEach((rawLeft, column) => {
        if (row === 1 && column === 1) return;
        const left = Math.max(minX, Math.min(maxX, rawLeft));
        const top = Math.max(8, Math.min(HEIGHT - h - 8, rawTop));
        let hidden = 0;
        lit.forEach(n => {
          const overX = Math.min(left + w, n.x + n.w / 2) - Math.max(left, n.x - n.w / 2);
          const overY = Math.min(top + h, n.y + NODE_HEIGHT / 2) - Math.max(top, n.y - NODE_HEIGHT / 2);
          // Covering the node itself would block the pointer's target.
          if (overX > 0 && overY > 0) hidden += overX * overY * (n === d ? 10 : 1);
        });
        if (!best || hidden < best.hidden) best = { left, top, hidden };
      }));

      return best;
    }

    function activate(d, fromKeyboard = false) {
      active = d;
      const linked = links.filter(l => l.source === d || l.target === d);
      const related = relatedTo(d);
      const lit = new Set([d, ...related]);

      svg.classed('has-active', true);
      node
        .classed('is-linked', n => lit.has(n))
        .classed('is-active', n => n === d);
      link
        .classed('is-linked', l => linked.includes(l))
        .style('stroke', l => linked.includes(l) ? l.target.color : null);

      // Only spell the connections out when some may be scrolled out of view.
      const allInView = container.clientWidth >= width;
      const detail = d.nodeType === 'skill'
        ? `${related.length} project${related.length === 1 ? '' : 's'}`
        : allInView ? '' : related.map(n => n.name).join(', ');
      const action = d.nodeType === 'project'
        ? `<span class="tooltip-action">${canHover.matches || fromKeyboard ? 'Open on GitHub' : 'Tap again to open GitHub'}</span>`
        : '';
      tooltip.html(`<strong>${d.name}</strong>${detail}${action}`);

      const { left, top } = placeTooltip(tooltip.node(), d, lit);
      tooltip
        .style('transform', `translate(${left}px, ${top}px)`)
        .classed('is-visible', true);
    }

    function deactivate() {
      active = null;
      svg.classed('has-active', false);
      node.classed('is-linked', false).classed('is-active', false);
      link.classed('is-linked', false).style('stroke', null);
      tooltip.classed('is-visible', false);
    }

    // When the pointer leaves, fall back to the node the keyboard is on.
    function restoreFocused() {
      const focused = node.filter(function () {
        return this.matches(':focus-visible');
      });
      if (focused.empty()) deactivate();
      else activate(focused.datum(), true);
    }

    let dragging = false;

    node
      .on('mouseenter', (event, d) => {
        if (canHover.matches && !dragging) activate(d);
      })
      .on('mouseleave', () => {
        if (canHover.matches && !dragging) restoreFocused();
      })
      .on('click', (event, d) => {
        event.stopPropagation();
        // Without hover, the first tap highlights and the second follows the link.
        if (!canHover.matches && active !== d) {
          event.preventDefault();
          activate(d);
        }
      });

    svg.on('click', deactivate);

    // ==========================================================================
    // Keyboard
    // ==========================================================================

    const directions = {
      ArrowLeft: ['x', 'y', -1],
      ArrowRight: ['x', 'y', 1],
      ArrowUp: ['y', 'x', -1],
      ArrowDown: ['y', 'x', 1]
    };

    // The closest node that way, preferring ones roughly in line.
    function neighbour(d, key) {
      const [along, across, sign] = directions[key];
      const distance = n => (n[along] - d[along]) * sign + 2 * Math.abs(n[across] - d[across]);
      return nodes
        .filter(n => (n[along] - d[along]) * sign > 1)
        .sort((a, b) => distance(a) - distance(b))[0];
    }

    node
      .on('focus', function (event, d) {
        node.attr('tabindex', n => n === d ? 0 : -1);
        if (!this.matches(':focus-visible')) return;
        container.scrollLeft = d.x - container.clientWidth / 2;
        activate(d, true);
      })
      .on('blur', (event, d) => {
        if (active === d && !dragging) deactivate();
      })
      .on('keydown', (event, d) => {
        // Opening from the keyboard never needs the second tap.
        if (event.key === 'Enter') active = d;
        if (!directions[event.key]) return;
        event.preventDefault();
        const next = neighbour(d, event.key);
        if (!next) return;
        node.filter(n => n === next).node().focus();
      });

    // ==========================================================================
    // Dragging (mouse only, so touch can scroll the page and the graph)
    // ==========================================================================

    node.call(d3.drag()
      .touchable(false)
      .on('start', (event, d) => {
        d.fx = d.x;
        d.fy = d.y;
      })
      .on('drag', (event, d) => {
        if (!dragging) {
          dragging = true;
          tooltip.classed('is-visible', false);
          simulation.alphaTarget(0.1).restart();
        }
        d.fx = event.x;
        d.fy = event.y;
      })
      .on('end', (event, d) => {
        d.fx = null;
        d.fy = null;
        if (dragging) {
          dragging = false;
          simulation.alphaTarget(0);
          restoreFocused();
        }
      }));
  }

  // ==========================================================================
  // Initialize on DOM Ready
  // ==========================================================================

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGraph);
  } else {
    initGraph();
  }

})();
