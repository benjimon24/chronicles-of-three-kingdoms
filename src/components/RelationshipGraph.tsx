import {useChinese} from '../data/reader';
import { CHARACTERS_BY_ID } from '../data/characters';
import { getFactionColor } from '../data/factions';
import type { ResolvedCharacterState } from '../engine/worldEngine';

interface RelationshipGraphProps {
  centerState: ResolvedCharacterState;
  allStates: Record<string, ResolvedCharacterState>;
  onSelectCharacter: (id: string) => void;
}

const EDGE_COLORS: Record<string, string> = {
  sworn: '#4ADE80',
  ally: '#60A5FA',
  commander: '#93C5FD',
  family: '#FBBF24',
  rival: '#F87171',
  betrayal: '#E879F9',
};

export function RelationshipGraph({
  centerState,
  allStates,
  onSelectCharacter,
}: RelationshipGraphProps) {
  const zh=useChinese();
  const rels = centerState.visibleRelationships.slice(0, 6);

  if (rels.length === 0) {
    return (
      <div className="py-4 text-xs text-[#9B988F] italic">
        {zh?'目前尚無已知關係，開啟完整傳記可查看後續關係。':'No recorded relationships revealed by this moment. Toggle Full Biography to view future ties.'}
      </div>
    );
  }

  const cx = 148;
  const cy = 96;
  const rx = 104;
  const ry = 66;

  return (
    <div className="rounded-lg border border-[var(--color-atlas-border)] bg-[#0C1118] p-2">
      <svg
        viewBox="0 0 296 192"
        className="w-full h-48 block"
        role="img"
        aria-label={`Relationship network for ${centerState.character.name.en}`}
      >
        {/* Edges */}
        {rels.map((rel, i) => {
          const angle = -Math.PI / 2 + (i / rels.length) * Math.PI * 2;
          const nx = cx + Math.cos(angle) * rx;
          const ny = cy + Math.sin(angle) * ry;
          const stroke = EDGE_COLORS[rel.type] ?? '#94A3B8';
          return (
            <g key={`${rel.targetId}-${rel.type}`}>
              <line
                x1={cx}
                y1={cy}
                x2={nx}
                y2={ny}
                stroke={stroke}
                strokeWidth={1.6}
                strokeDasharray={rel.type === 'rival' || rel.type === 'betrayal' ? '4 3' : undefined}
                opacity={0.78}
              />
              <text
                x={(cx + nx) / 2}
                y={(cy + ny) / 2 - 4}
                textAnchor="middle"
                fill={stroke}
                fontSize={8.5}
                fontFamily="var(--font-sans)"
              >
                {rel.type}
              </text>
            </g>
          );
        })}

        {/* Neighbor Nodes */}
        {rels.map((rel, i) => {
          const target = CHARACTERS_BY_ID[rel.targetId];
          if (!target) return null;
          const targetState = allStates[rel.targetId];
          const color = getFactionColor(targetState?.factionId ?? target.primaryGroup);
          const angle = -Math.PI / 2 + (i / rels.length) * Math.PI * 2;
          const nx = cx + Math.cos(angle) * rx;
          const ny = cy + Math.sin(angle) * ry;
          return (
            <g
              key={rel.targetId}
              className="cursor-pointer"
              onClick={() => onSelectCharacter(target.id)}
            >
              <circle cx={nx} cy={ny} r={14} fill={color} stroke="#EAE6DD" strokeWidth={1.2} />
              <text
                x={nx}
                y={ny + 3.5}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize={9}
                fontWeight={600}
                fontFamily="var(--font-tc)"
              >
                {target.name.zh.slice(0, 1)}
              </text>
              <text
                x={nx}
                y={ny + 25}
                textAnchor="middle"
                fill="#CFCBC1"
                fontSize={9}
                fontFamily="var(--font-sans)"
              >
                {zh?target.name.zh:target.name.en}
              </text>
            </g>
          );
        })}

        {/* Center Node */}
        <circle
          cx={cx}
          cy={cy}
          r={20}
          fill={getFactionColor(centerState.factionId)}
          stroke="#EAE6DD"
          strokeWidth={2}
        />
        <text
          x={cx}
          y={cy + 4}
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize={11}
          fontWeight={700}
          fontFamily="var(--font-tc)"
        >
          {centerState.character.name.zh.slice(0, 2)}
        </text>
      </svg>
    </div>
  );
}
