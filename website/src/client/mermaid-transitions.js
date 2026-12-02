// Mermaid utilise selection.transition() pour ses infobulles de flowchart.
// Importer directement le module conserve son enregistrement sur le prototype
// partagé de d3-selection, même si le barrel d3 est élagué par webpack.
// Ce module ne lit ni window ni document et peut être importé pendant le SSR.
import 'd3-transition';
