// Plotly defaults shared by the project pages. Colours and fonts come from the
// tokens in site.css, so a chart follows the site if the palette changes.
(function () {
  function token(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  function layout(extra) {
    return Object.assign({
      font: { family: token('--font-mono'), size: 11, color: token('--ink-2') },
      paper_bgcolor: 'rgba(0,0,0,0)',
      plot_bgcolor: 'rgba(0,0,0,0)',
      margin: { l: 52, r: 16, t: 16, b: 36 },
      showlegend: false,
      hovermode: 'x',
      hoverlabel: {
        bgcolor: token('--bg'),
        bordercolor: token('--rule'),
        font: { family: token('--font-mono'), size: 11, color: token('--ink') }
      }
    }, extra);
  }

  function axis(extra) {
    return Object.assign({
      gridcolor: token('--rule-light'),
      linecolor: token('--rule'),
      tickfont: { color: token('--ink-3') },
      zeroline: false,
      fixedrange: true
    }, extra);
  }

  window.siteChart = {
    token: token,
    layout: layout,
    axis: axis,
    config: { displayModeBar: false, responsive: true }
  };
})();
