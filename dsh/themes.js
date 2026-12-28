const palette = (id, label, seeds) => ({
  id: label,
  colorScheme: 'dark',
  tokens: {
    '--dsw-alias-bg-base': seeds.background,
    '--dsw-alias-bg-layer-1': seeds.card,
    '--dsw-alias-bg-layer-2': seeds.cardStrong,
    '--dsw-alias-bg-overlay': seeds.sidebarStrong,
    '--dsw-alias-border-l1': seeds.border,
    '--dsw-alias-border-l2': seeds.borderStrong,
    '--dsw-alias-brand-primary': seeds.primary,
    '--dsw-alias-label-primary': seeds.foreground,
    '--dsw-alias-label-secondary': seeds.link,
    '--dsw-alias-state-error-primary': seeds.error,
    '--dsw-alias-state-idle-primary': seeds.borderStrong,
    '--dsw-alias-state-success-primary': seeds.success,
    '--dsw-alias-state-warn-primary': seeds.warning,
    '--dsw-specific-sidebar-fill': seeds.sidebar
  }
});

export const themes = [
  palette('01-midnight-almond-blossom', 'Midnight Almond Blossom · 暗夜杏花', {
    background: '#0B171D', foreground: '#F2EFE6', primary: '#5CB8B2', sidebar: '#0D1D24D9', card: '#11242DD4', cardStrong: '#10222BF0', sidebarStrong: '#0B181FF2', border: '#7FD4CE2E', borderStrong: '#8BE0D859', link: '#7CD4CE', success: '#7FC99B', warning: '#E6C485', error: '#E5989B'
  }),
  palette('02-twilight-water-lilies', 'Twilight Water Lilies · 暮色睡莲', {
    background: '#10101D', foreground: '#F3EFEA', primary: '#A69BE8', sidebar: '#131323D9', card: '#18182BD4', cardStrong: '#161629F0', sidebarStrong: '#10101EF2', border: '#B8AFE82E', borderStrong: '#C6BEF059', link: '#B3A8F0', success: '#8BC9A3', warning: '#E8CF8E', error: '#E899B0'
  }),
  palette('03-midnight-great-wave', 'Midnight Great Wave · 浮世沧浪', {
    background: '#091321', foreground: '#F4EFE4', primary: '#64A8E0', sidebar: '#0C1829D9', card: '#102036D4', cardStrong: '#0E1D32F0', sidebarStrong: '#091423F2', border: '#88BCE82E', borderStrong: '#9AC8F059', link: '#7EC0F0', success: '#7ECBB7', warning: '#E8C584', error: '#E6958A'
  }),
  palette('04-starry-night-rhone', 'Starry Night Rhône · 罗纳星夜', {
    background: '#08111F', foreground: '#F2EFE6', primary: '#E6C36A', sidebar: '#0B1628D9', card: '#0F1E34D4', cardStrong: '#0D1B30F0', sidebarStrong: '#091324F2', border: '#8EB4E02E', borderStrong: '#9CC0EB59', link: '#82BDF0', success: '#7ECBA8', warning: '#F0CC78', error: '#E89894'
  }),
  palette('05-school-of-athens', 'School of Athens · 雅典学院', {
    background: '#171310', foreground: '#F4EFE6', primary: '#DFB374', sidebar: '#1D1814D9', card: '#251E19D4', cardStrong: '#211B16F0', sidebarStrong: '#181411F2', border: '#DFC29B2E', borderStrong: '#E8CFA859', link: '#8AC0DE', success: '#93C998', warning: '#E8C17A', error: '#E59688'
  }),
  palette('06-birth-of-venus', 'Birth of Venus · 维纳斯的诞生', {
    background: '#101818', foreground: '#F5F0E8', primary: '#E5A9A6', sidebar: '#141F1FD9', card: '#1A2727D4', cardStrong: '#172323F0', sidebarStrong: '#111A1AF2', border: '#A6CEC62E', borderStrong: '#B8DDD559', link: '#8AD0C8', success: '#8ECAA2', warning: '#E8CA8C', error: '#E89698'
  }),
  palette('07-sierra-nevada-dawn', 'Sierra Nevada Dawn · 内华达晨光', {
    background: '#131210', foreground: '#F4EFE6', primary: '#E4B974', sidebar: '#181714D9', card: '#201E19D4', cardStrong: '#1C1A16F0', sidebarStrong: '#141311F2', border: '#D8C5A42E', borderStrong: '#E4D2B259', link: '#8DC4D8', success: '#8FC99E', warning: '#ECC67E', error: '#E5968C'
  }),
  palette('08-rainy-street-boston', 'Rainy Street Boston · 雨中波士顿', {
    background: '#141418', foreground: '#F3F0EA', primary: '#D89E7E', sidebar: '#19191FD9', card: '#212128D4', cardStrong: '#1D1D24F0', sidebarStrong: '#15151AF2', border: '#B8B8C82E', borderStrong: '#C8C8D859', link: '#92BFE0', success: '#8EC9A6', warning: '#E8C688', error: '#E6948E'
  }),
  palette('09-architects-dream', "Architect's Dream · 建筑师之梦", {
    background: '#101614', foreground: '#F3F0E6', primary: '#8AC49A', sidebar: '#141C1AD9', card: '#1A2421D4', cardStrong: '#17201DF0', sidebarStrong: '#111816F2', border: '#A4C8B42E', borderStrong: '#B6D8C459', link: '#84C6D8', success: '#88CE9C', warning: '#E8C884', error: '#E59690'
  }),
  palette('10-observatory-star-trails', 'Observatory Star Trails · 穹顶星轨', {
    background: '#090F1A', foreground: '#F0F2F7', primary: '#7CB4F0', sidebar: '#0C1422D9', card: '#111C2ED4', cardStrong: '#0F1929F0', sidebarStrong: '#0A111DF2', border: '#90B8E82E', borderStrong: '#A2C6F259', link: '#8CC4FA', success: '#7ECDA8', warning: '#F0C47C', error: '#E8949A'
  }),
  palette('11-polar-aurora-glacier', 'Polar Aurora Glacier · 极光冰原', {
    background: '#0A0D18', foreground: '#EEF4F6', primary: '#64D4A0', sidebar: '#0E1220D9', card: '#13192BD4', cardStrong: '#101626F0', sidebarStrong: '#0B0F1BF2', border: '#78D8B82E', borderStrong: '#8CE4C859', link: '#7CD4F5', success: '#6CD8A6', warning: '#EAD08A', error: '#E896A8'
  })
];
