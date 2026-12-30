// By battle scene number (see beatOf). These represent field positions, not civil boundaries.
export function campaignState(beat:number) {
  const camp = beat < 36 ? null : beat < 55 ? 'yuan' : beat < 57 ? 'abandoned' : 'cao';
  return {
    camp,
    advance: camp === 'yuan' ? 'yuan' : camp === 'cao' ? 'cao' : null,
    supply: beat >= 40 && beat < 53,
    burned: beat >= 53,
  };
}
