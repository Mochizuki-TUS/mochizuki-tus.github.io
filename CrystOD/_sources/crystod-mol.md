# crystod-mol

Molecular point-group detection, molecular SALCs (symmetry-adapted linear
combinations of atomic orbitals), molecular-orbital diagrams, and the irreps
and IR / Raman activity of the molecular vibrations — the
molecular counterpart of the crystalline analyses, working on molecules (XYZ
coordinate files) instead of periodic structures.

MO diagrams of many molecules, computed with `crystod-mol --diagram --pyscf`
(Hartree-Fock / def2-SVP), are collected in the
[Molecular-orbital diagram database (MOD)](https://mochizuki-tus.github.io/MOD/index.html).

% Task table: one group of rows per mode flag (the bold rows), in the order of
% the numbered sections in which each mode is first documented. Inside a group:
% the basic form first, then another kind of input, then another engine
% (`--pyscf`), then further modifiers, and last the molecules with a fivefold,
% tenfold or 7- to 18-fold axis and the linear molecules; one command per row. A new variant of a mode goes into the
% group of that mode and a new mode gets its own group. Do not add rows by
% feature or by date.

The table lists the modes in the order of the sections below. Under each mode
the basic form comes first, then its variants, and last the same mode on a
molecule with a fivefold axis (section 07-04), a tenfold axis (section 07-06),
a 7- to 18-fold axis (section 07-07) or on a linear molecule (section 07-09).

| I want to ... | command | section |
|---|---|---|
| **`--symmetry`: point group of a molecule** | | |
| know the point group of a molecule | `crystod-mol --symmetry --xyz FILE.xyz` | [07-01](#point-group-detection---symmetry) |
| know the point group of a molecule with a fivefold axis (ferrocene, C60, B12H12(2-)) | `crystod-mol --symmetry --xyz XYZ_ferrocene_staggered.xyz` | [07-04](#07-04-molecules-and-clusters-with-a-fivefold-axis) |
| know the point group of a molecule with a tenfold axis (NbB10(-), a ten-membered ring) | `crystod-mol --symmetry --xyz XYZ_NbB10m.xyz` | [07-06](#07-06-molecules-and-clusters-with-a-tenfold-axis) |
| know the point group of a molecule with a 7- to 18-fold axis (tropylium, crown S8, cyclo[18]carbon) | `crystod-mol --symmetry --xyz XYZ_C7H7p.xyz` | [07-07](#07-07-molecules-and-clusters-with-a-7--to-18-fold-axis) |
| know the point group of a linear molecule (N2, CO, HCN, CO2, C2H2: C\*v or D\*h and its classes) | `crystod-mol --symmetry --xyz XYZ_CO2.xyz` | [07-09](#07-09-linear-molecules-cv-and-dh) |
| **no mode flag (`--element`, `--orbital`): molecular SALCs** | | |
| build the ligand SALCs | `crystod-mol --xyz FILE.xyz --element H --orbital s` | [07-01](#molecular-salcs---element--orbital) |
| see the SALCs in 3D | `crystod-mol --xyz FILE.xyz --element H --orbital s --visualize --bond N H 1.2` | [07-01](#3d-visualization---visualize) |
| classify the spin configurations of a cluster | `crystod-mol --xyz FILE.xyz --element Gd --axial` | [07-05](#07-05-spin-configurations-on-a-cluster---axial) |
| know the magnetic point group of every spin configuration of a cluster and the magnetization, toroidal moment, polarization and magnetoelectric effect it allows | `crystod-mol --xyz FILE.xyz --element Gd --axial --magnetic` | [07-10](#07-10-magnetic-point-groups-of-the-spin-configurations-of-a-cluster---axial---magnetic) |
| build the SALCs of a molecule with a fivefold axis (here the Fe d orbitals of ferrocene) | `crystod-mol --xyz XYZ_ferrocene_staggered.xyz --element Fe --orbital d` | [07-04](#07-04-molecules-and-clusters-with-a-fivefold-axis) |
| build the SALCs of a molecule with a tenfold axis (here the B p orbitals of NbB10(-)) | `crystod-mol --xyz XYZ_NbB10m.xyz --element B --orbital p` | [07-06](#07-06-molecules-and-clusters-with-a-tenfold-axis) |
| build the SALCs of a molecule with a 7- to 18-fold axis (here the C p orbitals of tropylium, exact characters with c1 = 2cos(2pi/7)) | `crystod-mol --xyz XYZ_C7H7p.xyz --element C --orbital p` | [07-07](#07-07-molecules-and-clusters-with-a-7--to-18-fold-axis) |
| build the SALCs of a linear molecule (here the O p orbitals of CO2: Sigma_g+, Sigma_u+, Pi_g, Pi_u, characters with ck = 2cos(k phi)) | `crystod-mol --xyz XYZ_CO2.xyz --element O --orbital p` | [07-09](#07-09-linear-molecules-cv-and-dh) |
| **`--diagram`: molecular-orbital diagram** | | |
| draw the MO diagram | `crystod-mol --diagram --xyz FILE.xyz` | [07-02](#07-02-molecular-orbital-diagrams---diagram) |
| draw it for a molecule without a single center, from two fragments given by their formulas | `crystod-mol --diagram --xyz XYZ_C6H6.xyz --ao-left H6 --ao-right C6` | [07-02](#two-fragment-diagrams---ao-left--ao-right) |
| draw it from a real SCF | `crystod-mol --diagram --xyz FILE.xyz --pyscf` | [07-02](#quantitative-diagrams-with-pyscf---pyscf) |
| draw the MO diagram of a molecule with a fivefold axis (here staggered ferrocene) | `crystod-mol --diagram --xyz XYZ_ferrocene_staggered.xyz` | [07-04](#mo-diagrams-of-the-fivefold-molecules) |
| draw the MO diagram of a molecule with a tenfold axis (here the anion NbB10(-), hence `--charge -1`) | `crystod-mol --diagram --xyz XYZ_NbB10m.xyz --charge -1` | [07-06](#mo-diagrams-of-the-decagonal-molecules) |
| draw the MO diagram of a molecule with a 7- to 18-fold axis (here the cation C7H7(+) from the fragments C7 and H7, hence `--charge 1`) | `crystod-mol --diagram --xyz XYZ_C7H7p.xyz --ao-left C7 --ao-right H7 --charge 1` | [07-07](#mo-diagrams-of-the-axial-molecules) |
| draw the MO diagram of a linear molecule (here CO2, levels named 3σg, 1πu, 1πg as in the `--pyscf` form) | `crystod-mol --diagram --xyz XYZ_CO2.xyz` | [07-09](#mo-diagrams-of-the-linear-molecules) |
| **`--vibration`: molecular vibrations** | | |
| know the irreps of the vibrations of a molecule, which are IR and which Raman active, and its symmetry coordinates | `crystod-mol --vibration --xyz XYZ_NH3.xyz` | [07-08](#07-08-molecular-vibrations-irreps-and-ir--raman-activity) |
| write the coordinates and the symmetry coordinates in the standard point-group frame | `crystod-mol --vibration --xyz XYZ_NH3.xyz --align` | [07-08](#the-standard-frame-and-the-viewer---align---visualize) |
| watch every symmetry coordinate as an animated ball-and-stick molecule, chosen on a level diagram | `crystod-mol --vibration --xyz XYZ_NH3.xyz --visualize` | [07-08](#the-standard-frame-and-the-viewer---align---visualize) |
| classify the vibrations of a molecule with a fivefold axis (here C60: 4 IR active, 10 Raman active and 32 silent frequencies) | `crystod-mol --vibration --xyz XYZ_C60.xyz` | [07-08](#larger-molecules-and-the-exact-characters) |
| classify the vibrations of a molecule with a 7- to 18-fold axis (here C7H7(+), exact characters with c1 = 2cos(2pi/7)) | `crystod-mol --vibration --xyz XYZ_C7H7p.xyz` | [07-08](#larger-molecules-and-the-exact-characters) |
| classify the vibrations of a linear molecule (here CO2: two rotations, 3N - 5 = 4 vibrations at 3 frequencies) | `crystod-mol --vibration --xyz XYZ_CO2.xyz` | [07-09](#vibrations-of-the-linear-molecules) |

## 07-01. Molecular point groups and SALCs

*Example directory: `example/07-01_molecular_salc` (testsuite section 07-01; it
holds its own copies of the molecule files); after pip install: `crystod-example 07-01`*

The point group of a molecule given as an XYZ file, and the symmetry-adapted
combinations (SALCs) of the orbitals of one element, printed and drawn in 3D.

### Point-group detection (`--symmetry`)

Detect the point group of a molecule — the molecular analogue of
`phonopy --symmetry` for crystals — from the operations of pymatgen's
`PointGroupAnalyzer`, completed by a search of `crystod-mol` itself.

| Input | Command | Output |
|---|---|---|
| XYZ file | `crystod-mol --symmetry --xyz XYZ_NH3.xyz` | terminal: the point group (Schoenflies and Hermann-Mauguin) and its symmetry operations by class; the same report saved as `mol_sym_<formula>` (`mol_sym_H3N`, the full molecular formula in Hill order) |
| the same, print only | add `--no-files` | the terminal report, no file (`CRYSTOD_NO_REPORT=1` too) |
| XYZ file of a linear molecule | `crystod-mol --symmetry --xyz XYZ_O2.xyz` | the continuous group `D*h` (or `C*v`) and its classes (section 07-09) |

```bash
crystod-mol --symmetry --xyz XYZ_NH3.xyz
```

```
* Molecule *
XYZ_NH3.xyz (NH3, 4 atoms)

* Point group *
C3v (Hermann-Mauguin: 3m)

* Symmetry operations (6) *
E, 2C3, 3sgv
```

```bash
crystod-mol --symmetry --xyz XYZ_O2.xyz
```

```
* Point group *
D*h (linear molecule; continuous non-crystallographic group)

* Symmetry operations (infinite) *
E, 2C(phi), (inf)sgv, i, 2S(phi), (inf)C2'
```

How to read the output:

- `* Point group *`: for the 32 crystallographic point groups, the nine
  groups with a fivefold axis (section 07-04), the five decagonal point
  groups (section 07-06) and the other axial point groups with a principal
  axis of order up to 18 (section 07-07) both names — the Schoenflies
  `C3v` and the international (Hermann-Mauguin) `3m`; a linear molecule is
  `C*v` or `D*h`, named as a continuous group (section 07-09), and any other
  non-crystallographic group (a principal axis of order 19 or more) is named
  as such.
- `* Symmetry operations (N) *`: the symmetry operations sorted into classes;
  for a linear molecule `* Symmetry operations (infinite) *` with the classes
  of C\*v or D\*h (section 07-09).

The group is named from all operations that map every atom onto an atom of
the same element: those pymatgen finds within `--tolerance`, and those of a
search of `crystod-mol` itself that the molecule has as accurately as
pymatgen's own ones (each atom within 0.01 Å or within the largest residual
of pymatgen's operations, at most the tolerance). A loose tolerance therefore
completes a group that pymatgen misses, but does not raise a distorted
molecule into a higher group: pyrimidine (PubChem 3D conformer, two nearly
equal moments of inertia), for which pymatgen alone gives Cs at
`--tolerance 0.03`, is C2v, while
a rectangular cyclobutadiene stays D2h at 0.3 Å. When pymatgen's list is
already complete it is kept as it is, in its order. A molecule is linear when
every atom lies within half the tolerance of one line.

`--tolerance` (in Angstrom, default 0.3 as in pymatgen) sets how much
distortion the detection will tolerate, like `phonopy --tolerance`.

### Molecular SALCs (`--element`/`--orbital`)

Build the molecular SALCs — the combinations of the atomic orbitals on
equivalent sites that transform cleanly under the symmetry of the molecule —
for the sites of one element, together with the irreps they belong to.

```{seealso}
**Theory:** [Molecular SALCs and their point-group labels](theory-representations.md#molecular-salcs-and-their-point-group-labels-crystod-mol) —
how the reducible representation is built and reduced, why p/d/f orbitals
bring in the Wigner-D matrices, and how the labels are matched to the
`crystod-group` character tables.
```

| Input | Command | Output |
|---|---|---|
| XYZ file, element, orbital shell | `crystod-mol --xyz XYZ_NH3.xyz --element H --orbital s` | terminal: target sites, reducible representation, decomposition into irreps, the SALCs; the same report saved as `mol_salc_<formula>_<EL>_<ORB>` (`mol_salc_H3N_H_s`; benzene: `mol_salc_C6H6_C_p`), `--no-files`: none |
| the same, in textbook axes | `crystod-mol --xyz XYZ_CH4.xyz --element C --orbital d --align` | the molecule is first rotated into the standard point-group orientation; SALCs in those axes |
| the same | add `--show-matrix` | also the site-permutation matrix of every symmetry operation |

```bash
crystod-mol --xyz XYZ_NH3.xyz --element H --orbital s
```

```
* Target sites (H, 3 sites; center-of-mass frame) *
H1: ( 0.807734,  0.466331, -0.298390)
H2: (-0.807709,  0.466374, -0.298391)
H3: (-0.000025, -0.932662, -0.298459)

* Reducible representation (H sites x s orbital) *
class:               E   2C3  3sgv
chi(perm):           3     0     1
chi(s):              1     1     1
chi(total):          3     0     1

* Decomposition *
Gamma = 1(A1) + 1(E)

* SALCs (orbital axes = input Cartesian axes) *
A1: [s(H1) + s(H2) + s(H3)]
E: [s(H1) - s(H3), s(H1) - 2 s(H2) + s(H3)]
```

How to read the output:

- `* Target sites *`: the sites of the element, in the center-of-mass frame.
- `chi(perm)`: the site-permutation representation — how each operation
  shuffles the sites.
- `chi(s)` (`chi(p)`, ...): the characters of the orbital. For p/d/f
  orbitals an operation also *rotates* the orbital, so the permutation
  representation is multiplied by the real-orbital Wigner-D representation
  (`wigner_D_real`).
- `chi(total)`: the product of the two, the representation that is reduced.
- `* Decomposition *`: its irreps, with the labels of the point-group
  character tables of `crystod-group` (`--decompose`/`--ligand-field`).
- `* SALCs *`: the explicit combinations that the projection operator
  produces for each irrep; the heading says which axes the orbital
  components refer to. `--element N --orbital p` of NH3 gives
  `A1: [pz(N1)]`, `E: [px(N1), py(N1)]`.

:::{dropdown} Textbook axes (`--align`)

`--align` rotates the molecule into the standard point-group orientation
(principal axis along z) first, so the coefficients follow the textbook axis
convention:

```bash
crystod-mol --xyz XYZ_CH4.xyz --element C --orbital d --align
```

```
* Point group *
Td (Hermann-Mauguin: -43m)

* Decomposition *
Gamma = 1(E) + 1(T2)

* SALCs (orbital axes = standard point-group axes) *
E: [dz2(C1), dx2-y2(C1)]
T2: [dxy(C1), dyz(C1), dxz(C1)]
```

— the clean crystal-field splitting of a d shell in Td, out of an arbitrarily
rotated input geometry. `--show-matrix` prints the site-permutation matrix of
every symmetry operation; `--tolerance` as in `--symmetry`.

:::

### 3D visualization (`--visualize`)

`--visualize` additionally writes the SALCs as an interactive 3D
HTML page — the same viewer as the crystalline `crystod --visualize`
(section 01-06 of {doc}`crystod`).

| Input | Command | Output |
|---|---|---|
| XYZ file, element, orbital shell | `crystod-mol --xyz XYZ_NH3.xyz --element H --orbital s --visualize --bond N H 1.2` | the SALC report as above (saved as `mol_salc_H3N_H_s`, its line in the `* Output files *` block); file `SALC_XYZ_NH3_H_s.html` |

```bash
crystod-mol --xyz XYZ_NH3.xyz --element H --orbital s --visualize --bond N H 1.2
# -> SALC_XYZ_NH3_H_s.html
```

The viewer below is the live output of exactly that command — the `A1` and `E`
combinations printed above, drawn on the three hydrogens. Click a row of the
SALC table in the sidebar to switch basis vector and drag to rotate:

```{raw} html
<iframe src="_static/embed/SALC_XYZ_NH3_H_s.html" width="100%" height="620" loading="lazy" style="border:1px solid #8884; border-radius:8px; background:#fff;"></iframe>
<p style="margin-top:0.3em"><a href="_static/embed/SALC_XYZ_NH3_H_s.html" target="_blank">Open the NH3 H-1s SALC viewer full-screen</a></p>
```

How to read the page:

- the orbital lobes are drawn at each site (+ yellow / − cyan, VESTA style);
- the sidebar lists every SALC basis vector by irrep, for one-click
  switching;
- the x/y/z compass is camera-synced and shows the Cartesian axes; since the
  viewer works on a molecule rather than a crystal, no cell edges are drawn.

:::{dropdown} Options and limits

Options and limits:

- `--output`: the HTML file name (default:
  `SALC_{molecule}_{element}_{orbital}.html`).
- `--bond EL1 EL2 MAX`: draws bonds up to `MAX` Angstroms (repeatable).
- The SALC analysis supports the point groups C_n, S_2n, C_nh, D_n, C_nv,
  D_nd and D_nh with n up to 18 (the crystallographic ones, the groups with a
  fivefold axis of section 07-04, the decagonal ones of section 07-06 and the
  other axial ones of section 07-07), the five cubic point groups and the two
  icosahedral point groups I and Ih, and the linear molecules (C\*v and D\*h,
  section 07-09). A principal axis of order 19 or more (D19h, ...) is refused
  with one sentence that names the supported groups.
- The page loads plotly.js from `cdn.plot.ly` when it is opened, so a browser
  needs a network connection to display it; the command that writes it runs
  offline, and the MO diagram pages of `--diagram` (section 07-02) are
  self-contained.

:::

## 07-02. Molecular-orbital diagrams (`--diagram`)

*Example directory: `example/07-02_molod` (testsuite section 07-02); after pip install: `crystod-example 07-02`*

`crystod-mol --diagram` draws the molecular-orbital diagram of a single-center
molecule (one central atom plus its ligands — NH3, CH4, SF6) from **symmetry
and overlap alone**: the level ordering follows from the symmetry of the
orbitals and from how strongly they overlap in space, with no self-consistent
calculation.

```{seealso}
**Theory:** [How the orbital diagrams are computed](theory-orbital-diagrams.md) — the step-by-step extended-Hückel construction, the exact overlap quadrature and the original references; and [MO numbering with core shells](theory-orbital-diagrams.md#mo-numbering-with-core-shells-in-molecular-diagrams-crystod-mol---diagram) — how the core shells enter the labels.
```

| Input | Command | Output |
|---|---|---|
| XYZ file of a single-center molecule | `crystod-mol --diagram --xyz XYZ_NH3.xyz` | terminal: fragments, AO parameters, ligand SALCs, SALC-AO overlaps, MOs with their composition, electron filling with HOMO/LUMO; file `MolOD_XYZ_NH3.html` (the interactive diagram) |
| the same, another central atom | add `--center EL` | the diagram around that atom |
| an XYZ file of a molecule without a single center, two formulas | `crystod-mol --diagram --xyz XYZ_C6H6.xyz --ao-left H6 --ao-right C6` | a two-fragment diagram (below) |
| the same, from a real SCF | add `--pyscf` | a quantitative diagram from three PySCF calculations (below) |

```bash
crystod-mol --diagram --xyz XYZ_NH3.xyz
# -> MolOD_XYZ_NH3.html
```

```
* Fragments *
central atom: N; ligands: 3 H

* Valence Atomic Orbital (AO) parameters (single-zeta STO, extended Hueckel) *
N 2s:  zeta = 1.950 / bohr,  H_ii = -26.0 eV
N 2p:  zeta = 1.950 / bohr,  H_ii = -13.4 eV
H 1s:  zeta = 1.300 / bohr,  H_ii = -13.6 eV

* Ligand SALCs (standard point-group axes) *
-- 3H 1s --
A1: [1s(H1) + 1s(H2) + 1s(H3)]
E: [1s(H1) - 1s(H3), 1s(H1) - 2 1s(H2) + 1s(H3)]

* Ligand SALC | central AO overlap integrals *
  A1:  < a1 (E =  -16.44 eV) | N 2s >  S = 0.7205
  A1:  < a1 (E =  -16.44 eV) | N 2p >  S = 0.2387
   E:  < e (E =  -11.16 eV) | N 2p >  S = 0.5687

* Molecular orbitals (Wolfsberg-Helmholz, K = 1.75) *
    MO    E (eV)  occ  composition
   4a1     21.14    0  70% SALC a1, 25% N 2s, 5% N 2p
 2e x2      2.78    0  59% SALC e, 41% N 2p
   3a1    -13.75    2  95% N 2p, 4% SALC a1, 1% N 2s
 1e x2    -16.49    4  59% N 2p, 41% SALC e
   2a1    -28.00    2  73% N 2s, 27% SALC a1

* Electron filling (8 valence electrons) *
(2a1)^2 (1e)^4 (3a1)^2
(MO numbering counts the core shells, not shown: N 1s -> a1)
HOMO = 3a1 (-13.75 eV), LUMO = 2e (2.78 eV), gap = 16.53 eV
```

The written `MolOD_XYZ_NH3.html` is the diagram below — this is the live
output, not a screenshot:

```{raw} html
<iframe src="_static/embed/MolOD_XYZ_NH3.html" width="100%" height="580" data-narrow-height="935" data-narrow-width="720" loading="lazy" style="border:1px solid #8884; border-radius:8px; background:#fff;"></iframe>
<p style="margin-top:0.3em"><a href="_static/embed/MolOD_XYZ_NH3.html" target="_blank">Open the NH3 MO diagram full-screen</a></p>
```

How to read the output:

- `* Valence Atomic Orbital (AO) parameters *`: every valence orbital is a
  Slater-type orbital with a tabulated extended-Hückel exponent `zeta` and
  diagonal energy `H_ii`. The s and p shells are single-zeta; most valence d
  and f shells are double-zeta contractions, printed with their coefficients
  (the title then adds `double-zeta d/f contractions`).
- `* Ligand SALCs *`: the ligand orbitals symmetry-adapted into the SALCs of
  section 07-01.
- `* Ligand SALC | central AO overlap integrals *`: the overlap `S` of each
  ligand SALC with each central-atom orbital of the same irrep; orbitals of
  different irreps cannot mix, and a large overlap means a large
  bonding/antibonding splitting.
- `* Molecular orbitals *`: energy, occupation and composition of every MO
  (`x2` marks a doubly degenerate level).
- `* Electron filling *`: the configuration, HOMO, LUMO and gap. The MO
  numbering counts the core shells, as in photoelectron spectroscopy: CH4
  therefore gives the textbook `(2a1)^2 (1t2)^6` (1a1 = C 1s core), NH3 gives
  `(2a1)^2 (1e)^4 (3a1)^2` with the 3a1 lone pair as HOMO.
- The HTML page: four columns (isolated ligand AOs | ligand-group SALCs |
  molecular orbitals | central-atom AOs) joined by dashed correlation lines
  drawn the more heavily the larger the contribution; electron arrows mark the
  occupied levels and the HOMO/LUMO are flagged. Hover or click any level to
  see its composition and a drag-rotatable orbital sketch built from that
  level's actual eigenvector (buttons flip through the degenerate partners;
  s, p, d and f lobes, yellow + and cyan -);
  Ctrl/Cmd + scroll zooms the energy window. The level labels are the
  printed names (`2a1`, `1e`) drawn with the running number and the
  lower-case letter on the baseline and the digits and g / u after the letter
  as one subscript (`7t1u` as 7t<sub>1u</sub>, `6hu` as 6h<sub>u</sub>,
  `2e4g` as 2e<sub>4g</sub>), a prime after the subscript (`3e1'` as
  3e<sub>1</sub>'); this holds for every point group crystod-mol serves and
  for the panel "Level details" as well.
- The energies are semi-quantitative as extended Hückel theory always is —
  read them for orderings and trends, not as absolute values.

:::{dropdown} Tetrahedral TiCl4 (a d valence shell)

For tetrahedral TiCl4 (`XYZ_TiCl4.xyz`, not among the shipped examples: Ti at the
origin and Cl at (±1.25285, ±1.25285, ±1.25285) Å with an even number of minus
signs, Ti-Cl 2.17 Å):

```bash
crystod-mol --diagram --xyz XYZ_TiCl4.xyz
```

```
* Valence Atomic Orbital (AO) parameters (single-zeta STO, double-zeta d/f contractions, extended Hueckel) *
Ti 4s:  zeta = 1.075 / bohr,  H_ii = -9.0 eV
Ti 4p:  zeta = 0.675 / bohr,  H_ii = -5.4 eV
Ti 3d:  zeta = 4.550 (c = 0.4206) + 1.400 (c = 0.7839) / bohr,  H_ii = -10.8 eV
Cl 3s:  zeta = 2.183 / bohr,  H_ii = -26.3 eV
Cl 3p:  zeta = 1.733 / bohr,  H_ii = -14.2 eV
...
* Electron filling (32 valence electrons) *
(7a1)^2 (7t2)^6 (2e)^4 (8a1)^2 (8t2)^6 (9t2)^6 (2t1)^6
...
HOMO = 2t1 (-13.71 eV), LUMO = 3e (-7.17 eV), gap = 6.54 eV
```

These are the labels, energies and occupations of the two-fragment form
`--ao-left Cl4 --ao-right Ti` (below) at every level that form lists; a
central atom with an f valence shell (Ce 4f of tetrahedral CeF4) runs the
same way. Ligand shells with d or f orbitals get their SALCs printed with the
d/f component names (`3dxy(Cu1)`, `3dz2(Cu1)`, ... for the Cu 3d shells of a
tetrahedral OCu4 core), and the orbital sketch of the HTML page draws s, p,
d and f lobes: the f part of an atom (the sum of its f components) is drawn
as one lobe at every extremum of its angular function, extrema below 0.3 of
the largest left out (fxyz alone: eight lobes at the corners of a cube; fz3
alone: two poles and two rings), in both the central-atom form and the
two-fragment form.

:::

:::{dropdown} Options and limits

Options and limits:

- `--center EL`: selects the central atom explicitly (default: the atom
  closest to the molecular center); `--output`/`--tolerance` as usual.
- The extended-Hückel parameters cover 52 elements up to Bi (H, Li-F, Na-Cl,
  K-Br, Rb, Sr, Zr, Nb, Mo, Cd, Sn-I, Cs, Ba, La, Ce, Sm, Gd, Yb, Lu, Pb, Bi);
  any other element stops the run with an ERROR that lists them.

:::

### Two-fragment diagrams (`--ao-left`/`--ao-right`)

`--ao-left`/`--ao-right` (without `--pyscf`) replace the central-atom
architecture by **any submolecule split by chemical formula**, for molecules
without a single center: the diagram shows the MOs of the two fragments on
either side of those of the molecule.

```{seealso}
**Theory:** [Two-fragment molecular-orbital diagrams](theory-orbital-diagrams.md#two-fragment-molecular-orbital-diagrams-crystod-mol---ao-left---ao-right) —
why a fragment block of the one molecular AO space is the isolated fragment,
and how the molecular MOs are projected onto the fragment MOs.
```

| Input | Command | Output |
|---|---|---|
| XYZ file, two formulas that split the molecule | `crystod-mol --diagram --xyz XYZ_C6H6.xyz --ao-left H6 --ao-right C6` | file `MolOD_XYZ_C6H6.html`: H6 MOs, C6H6 MOs, C6 MOs |
| a homonuclear diatomic | `crystod-mol --diagram --xyz XYZ_O2.xyz --ao-left O --ao-right O` | the O, O2, O diagram |

```bash
crystod-mol --diagram --xyz XYZ_C6H6.xyz --ao-left H6 --ao-right C6
# -> MolOD_XYZ_C6H6.html   (H6 MOs | C6H6 MOs | C6 MOs)

crystod-mol --diagram --xyz XYZ_CH3OH.xyz --ao-left H4 --ao-right CO
crystod-mol --diagram --xyz XYZ_O2.xyz --ao-left O --ao-right O
```

```{raw} html
<iframe src="_static/embed/MolOD_XYZ_C6H6.html" width="100%" height="590" data-narrow-height="960" data-narrow-width="720" loading="lazy" style="border:1px solid #8884; border-radius:8px; background:#fff;"></iframe>
<p style="margin-top:0.3em"><a href="_static/embed/MolOD_XYZ_C6H6.html" target="_blank">Open the benzene two-fragment MO diagram full-screen</a></p>
```

The page above is `MolOD_XYZ_C6H6.html`, the live output of the first command.

How to read the output:

- The fragment columns are the pre-bonding fragment MOs, all three columns
  solved in the one molecular AO space: benzene's H6 column shows the
  1a1g < 1e1u < 1e2g < 1b2u ladder of the six H 1s SALCs.
- Benzene fills `(2a1g)^2 (2e1u)^4 (2e2g)^4 (2b2u)^2 (3a1g)^2 (3e1u)^4
  (1a2u)^2 (1b1u)^2 (3e2g)^4 (1e1g)^4`, i.e. the Hückel π ladder
  1a2u < 1e1g (HOMO) < 1e2u (LUMO) < 1b1g.
- Irrep labels are omitted when a fragment admits no consistent assignment.
  The levels of a linear molecule are named as in the `--pyscf` form
  (`1πg x2`, `3σg`; section 07-09), and a fragment that the inversion does
  not map onto itself (one O of `--ao-left O --ao-right O`) is labelled in
  C\*v (`O(L) 3σ`, `O(R) 1π`).

### Quantitative diagrams with PySCF (`--pyscf`)

`--diagram --pyscf` replaces the extended-Hückel estimate by **three
self-consistent-field calculations sharing one AO space**: the full molecule
and its two fragments, the latter carrying **ghost basis functions** on the
removed atoms (the Boys-Bernardi counterpoise construction). The fragment
levels are therefore true pre-bonding states described in the full molecular
basis, the molecular MOs are projected exactly onto them, and the printed
interaction energy E(mol) − E(left) − E(right) is BSSE-free.

```{seealso}
**Theory:** [How the orbital diagrams are computed](theory-orbital-diagrams.md)
— why a finite basis creates the basis-set superposition error, what the
counterpoise correction fixes, why the fragments are spin/spherically averaged,
and how ghost-dominated fragment levels are filtered out.
```

| Input | Command | Output |
|---|---|---|
| XYZ file | `crystod-mol --diagram --xyz XYZ_H2O.xyz --pyscf` | the H2 / H2O / O diagram from three SCF calculations, with the BSSE-free interaction energy |
| an open-shell molecule, fragments by formula | `crystod-mol --diagram --xyz XYZ_O2.xyz --pyscf --spin 2 --ao-left O --ao-right O` | the diagram of triplet O2 |
| a molecule without a single center | `crystod-mol --diagram --xyz XYZ_C6H6.xyz --pyscf --ao-left H6 --ao-right C6` | the H6 / C6H6 / C6 diagram (below) |

`--pyscf` needs the optional PySCF dependency, `pip install "CrystOD[quantum]"`
(see [Installation](install.md)); without it the run stops with a one-line
`ERROR:` naming this command:

```bash
crystod-mol --diagram --xyz XYZ_H2O.xyz --pyscf                # H2 | H2O | O
crystod-mol --diagram --xyz XYZ_O2.xyz --pyscf --spin 2 --ao-left O --ao-right O
crystod-mol --diagram --xyz XYZ_CH3OH.xyz --pyscf --ao-left H4 --ao-right CO
crystod-mol --diagram --xyz XYZ_C6H6.xyz --pyscf --ao-left H6 --ao-right C6
```

The benzene run produces the diagram below (live output of the last command):
the H6 cage on the left, the C6 ring on the right, and the pure-π `1e1g` HOMO /
`1e2u` LUMO of benzene in the middle — click the π levels to see the familiar
nodal patterns in the orbital sketch:

```{raw} html
<iframe src="_static/embed/MolOD_XYZ_C6H6_pyscf.html" width="100%" height="610" data-narrow-height="1000" data-narrow-width="720" loading="lazy" style="border:1px solid #8884; border-radius:8px; background:#fff;"></iframe>
<p style="margin-top:0.3em"><a href="_static/embed/MolOD_XYZ_C6H6_pyscf.html" target="_blank">Open the benzene PySCF MO diagram full-screen</a></p>
```

Diagrams of this kind for many more molecules (Hartree-Fock / def2-SVP) are
collected in the
[Molecular-orbital diagram database (MOD)](https://mochizuki-tus.github.io/MOD/index.html).

How to read the output:

- The default fragments are the ligand cage | central atom, as in the
  symmetry-only mode. `--ao-left`/`--ao-right` select **any partition by
  chemical formula**, which is required for molecules with no single central
  atom (benzene as `H6`/`C6`) and for homonuclear diatomics (`O` / `O`,
  displayed as O(L)/O(R)).
- Irrep labels come from crystod's own point-group machinery — the characters
  of every MO evaluated on the PySCF AO basis — so they agree with the
  symmetry-only diagram and with `crystod-group`: CH4 `1t2` HOMO, H2O `1b2`,
  benzene `1e1g` HOMO / `1e2u` LUMO. Linear molecules use PySCF's Dooh/Coov
  labels rendered as σ/π/δ (triplet O2: `(1πu)^4 (1πg)^2`, with two single
  arrows on the half-filled 1πg); the extended-Hückel diagrams print the
  same names (section 07-09).
- Core levels are computed and included. When levels lie below −40 eV the
  default window is clamped to [−40, 15] eV so the valence region stays
  legible; the **Show all energy levels** button expands it.
- Every SCF result counts only if PySCF reports convergence and Tr(D S)
  equals its electron count. PySCF's ROHF does not honour fractional
  occupations, so an odd-electron fragment without a valid ROHF state is
  recomputed spin-averaged (RHF/RKS, as the even-electron fragments) and a
  note line names it; NH3:

  ```
        H3 (RHF): E_tot = -1.311972 Ha (converged)
         N (ROHF): E_tot = -54.333783 Ha (converged)
       NH3 (RHF): E_tot = -56.148806 Ha (converged)
  (H3: spin-averaged restricted SCF, as ROHF gave no valid state)
  ```

  A calculation without a valid state prints `NOT CONVERGED` and a
  `WARNING:` line, and the page repeats the warning. The interaction energy
  refers to the spin-averaged fragments and is not a bond energy (NH3:
  -13.689 eV).
- A fragment state is valid only if it converged, has the right electron
  count and keeps the symmetry of the fragment: its density is invariant
  under every operation of the point group that maps the fragment onto
  itself (max|G D G^T - D| at most 0.01). A symmetry-broken state (the
  ROHF state of the F5 cage of BrF5 with its hole on one F atom) is
  replaced by the next step that gives a valid one; the notes name only the
  step that was chosen (`(F5: spin-averaged restricted SCF, as ROHF gave no
  valid state)`; the wide degeneracy window prints none). Without a
  symmetric state the first converged one is kept, `(H4: symmetry-broken
  state kept, as no symmetric state was found)`, and the page says so on
  the line that counts the unlabeled levels. A run that misses only PySCF's
  final convergence check is restarted from its own density before it is
  judged. For a few molecules whose fragment has several SCF solutions the
  state reached can depend on thread noise; a run with one thread
  (`OMP_NUM_THREADS=1`) is reproducible.
- A geometry symmetric only within `--tolerance` is symmetrized when an atom
  moves by more than 1e-4 Å: `(coordinates symmetrized: largest shift
  0.000158 A)` for `XYZ_C6H6.xyz`, repeated in the foot text of the page.
- The page shows the charge of an ion (superscript, chip `charge −1`), names
  a molecule without carbon split by `--ao-left`/`--ao-right` in the IUPAC
  element order (HF, SO, H2SO4) and writes D∞h / C∞v; D4d and D9h are
  labeled with the `crystod-group` tables `-82m` and `-18m2`.
- Levels without an irrep label are numbered in energy order, and the page
  says why: no character table (C7v, ...), a split not symmetric under the
  group, or an SCF state without the full symmetry. Near-degenerate levels
  that the SCF returns as mixtures of irreps (core levels a few meV apart)
  are symmetry-adapted, which leaves the density unchanged, and labeled.

:::{dropdown} Options

Options:

- `--basis` (default def2-svp), `--theory scf|dft`, `--xc` (default b3lyp),
  `--charge` and `--spin` follow the conventions of `script/calc_pyscf.py`.
  `--charge` also sets the electron filling of the extended-Hückel diagrams
  (without `--pyscf`; C5H5- with `--charge -1`, section 07-04); `--spin`
  needs `--pyscf`.
- `--spin` is given as 2S, the number of unpaired electrons, and defaults to
  the smallest value compatible with the electron count. Open-shell systems are
  treated with ROHF/ROKS, so the diagram keeps one set of orbital energies.

:::

The SCF engine is PySCF — a software dependency, not the source of the
fragment/irrep construction above. If you use PySCF in your research,
please cite: Q. Sun et al., J. Chem. Phys. 153, 024109 (2020);
Q. Sun et al., WIREs Comput. Mol. Sci. 8, e1340 (2018);
Q. Sun, J. Comput. Chem. 36, 1664 (2015).

## 07-04. Molecules and clusters with a fivefold axis

*Example directory: `example/07-04_fivefold_molecules` (testsuite section 07-04)*

Every mode of `crystod-mol` (`--symmetry`, the SALCs, `--diagram` in its three
forms) runs on a molecule whose point group is one of the nine groups with a
fivefold axis: C5, S10 (= C5i), D5, C5v, D5d, C5h, D5h, I and Ih. Ferrocene,
the cyclopentadienyl anion, corannulene, dodecahedrane, B12H12(2-) and C60
are handled exactly like NH3 or benzene. The character tables are those of
`crystod-group` (`5`, `-5`, `52`, `5m`, `-5m`, `-10`, `-10m2`, `235`, `m-3-5`;
[02-22](crystod-group-noncrystallographic.md#02-22-icosahedral-point-groups---point-group-235-m-3-5)
and [02-23](crystod-group-noncrystallographic.md#02-23-pentagonal-point-groups---point-group-5-5m-52--5m--10m2)),
and the irrep names are their rows.

```{seealso}
**Theory:** [Fivefold point groups and spins on a cluster](theory-representations.md#fivefold-point-groups-and-spins-on-a-cluster-crystod-mol) —
the characters with tau = (1 + sqrt 5)/2, and the projector for the rows of
complex-conjugate pairs.
```

| Input | Command | Output |
|---|---|---|
| XYZ file of a fivefold molecule | `crystod-mol --symmetry --xyz XYZ_ferrocene_staggered.xyz` | the point group with its Hermann-Mauguin symbol (`D5d (Hermann-Mauguin: -5m)`) and the classes; report `mol_sym_C10H10Fe` |
| the same, element and shell | `crystod-mol --xyz XYZ_ferrocene_staggered.xyz --element Fe --orbital d` | the SALC report of section 07-01; `mol_salc_C10H10Fe_Fe_d` |
| the same, MO diagram | `crystod-mol --diagram --xyz XYZ_ferrocene_staggered.xyz -o MolOD_ferrocene_staggered_eht.html` | the extended-Hückel diagram of section 07-02 |
| an ion | add `--charge -1` (C5H5-), `--charge -2` (B12H12(2-)) | the electron filling of the ion, with and without `--pyscf` |

The geometries of the example directory and where they come from (the second
line of every XYZ file says it; all are symmetrized to their group):

| file | group | source |
|---|---|---|
| `XYZ_ferrocene_eclipsed.xyz`, `XYZ_ferrocene_staggered.xyz` | D5h, D5d | constructed (PubChem CID 10219726 has no 3D conformer): C-C 1.440, Fe-C 2.063, C-H 1.080 Å |
| `XYZ_C5H5m_D5h.xyz` | D5h | constructed regular pentagon with the mean bond lengths of the PubChem conformer of CID 3490527 (which is a C2v diene) |
| `XYZ_N5m.xyz` | D5h | PubChem CID 59450521, 3D conformer |
| `XYZ_IF7.xyz` | D5h | constructed pentagonal bipyramid (CID 85645 has no 3D conformer) |
| `XYZ_pentaprismane.xyz` | D5h | PubChem CID 138295, 3D conformer |
| `XYZ_corannulene_bowl.xyz` | C5v | constructed from CID 11831840 (whose conformer is planar): bent and optimized at RHF/def2-SVP |
| `XYZ_C70.xyz` | D5h | constructed from the 2D record of CID 16131935 with a spring model (not an optimum) |
| `XYZ_dodecahedrane.xyz` | Ih | PubChem CID 123218, 3D conformer |
| `XYZ_B12H12.xyz` | Ih | constructed regular icosahedron, B-B 1.78, B-H 1.20 Å |
| `XYZ_C60.xyz` | Ih | constructed truncated icosahedron, bonds 1.40 / 1.45 Å |

The bond lengths of the constructed structures are typical values, not an
optimized geometry (except the corannulene bowl).

```bash
crystod-mol --xyz XYZ_ferrocene_staggered.xyz --element Fe --orbital d
```

```
* Point group *
D5d (Hermann-Mauguin: -5m)

* Target sites (Fe, 1 sites; center-of-mass frame) *
Fe1: ( 0.000000, -0.000000, -0.000000)

* Reducible representation (Fe sites x d orbital) *
class:                 E     2C5   2C5^2    5C2'       i    2S10  2S10^3    5sgd
chi(perm):             1       1       1       1       1       1       1       1
chi(d):                5       0       0       1       5       0       0       1
chi(total):            5       0       0       1       5       0       0       1

* Decomposition *
Gamma = 1(A1g) + 1(E1g) + 1(E2g)

* SALCs (orbital axes = input Cartesian axes) *
A1g: [dz2(Fe1)]
E1g: [dyz(Fe1), dxz(Fe1)]
E2g: [dxy(Fe1), dx2-y2(Fe1)]
```

How to read the output:

- `* Point group *`: the Schoenflies symbol of the detected group and the
  Hermann-Mauguin symbol of the `crystod-group` table; `* Symmetry operations
  *` (with `--symmetry`) lists the classes in the order of that table:
  `E, 2C5, 2C5^2, 5C2', i, 2S10, 2S10^3, 5sgd` for D5d,
  `E, 12C5, 12C5^2, 20C3, 15C2, i, 12S10, 12S10^3, 20S6, 15sg` for Ih.
- The characters of the fivefold groups are numbers of the form P + Q tau,
  tau = (1 + sqrt 5)/2 = 1.618, printed as in `crystod-group` (`tau`,
  `1-tau`, `tau-2`, `2-2tau`); integers are printed without decimals.
- The Fe 3d shell splits into A1g (dz2), E1g (dyz, dxz) and E2g (dxy,
  dx2-y2) in D5d, and into A1' + E1'' + E2' in the eclipsed D5h form; the ten
  C pz orbitals of the two rings (the pi system) span A1g + A2u + E1g + E1u +
  E2g + E2u (D5d) and A1' + A2'' + E1' + E1'' + E2' + E2'' (D5h).
- Every decomposition is the one `crystod-group --decompose --point-group
  -5m --characters ...` gives for the printed `chi(total)`.

:::{dropdown} Icosahedral molecules: B12H12(2-) and C60

The twelve B 1s orbitals of the icosahedron (`--element B --orbital s`):

```
* Point group *
Ih (Hermann-Mauguin: m-3-5)
...
* Reducible representation (B sites x s orbital) *
class:                 E    12C5  12C5^2    20C3    15C2       i   12S10 12S10^3    20S6    15sg
chi(perm):            12       2       2       0       0       0       0       0       0       4
chi(s):                1       1       1       1       1       1       1       1       1       1
chi(total):           12       2       2       0       0       0       0       0       0       4

* Decomposition *
Gamma = 1(Ag) + 1(Hg) + 1(T1u) + 1(T2u)
```

and the 180 C 2p orbitals of C60 (`crystod-mol --xyz XYZ_C60.xyz --element C
--orbital p`; a few seconds, the CLI start-up included):

```
* Reducible representation (C sites x p orbital) *
class:                 E    12C5  12C5^2    20C3    15C2       i   12S10 12S10^3    20S6    15sg
chi(perm):            60       0       0       0       0       0       0       0       0       4
chi(p):                3     tau   1-tau       0      -1      -3   tau-1    -tau       0       1
chi(total):          180       0       0       0       0       0       0       0       0       4

* Decomposition *
Gamma = 2(Ag) + 4(T1g) + 4(T2g) + 6(Gg) + 8(Hg) + 1(Au) + 5(T1u) + 5(T2u) + 6(Gu) + 7(Hu)
```

The 60 radial p orbitals among them (the pi system) carry the characters of
the site permutation and therefore span the same irreps as C 2s, Ag + T1g +
T2g + 2Gg + 3Hg + 2T1u + 2T2u + 2Gu + 2Hu; the textbook Hückel pi levels of
C60, hu HOMO and t1u LUMO, are two of them.

:::

### MO diagrams of the fivefold molecules

The diagrams of section 07-02 run unchanged; the HTML pages of the commands
below are written into the example directory under the names given by `-o`
(`MolOD_<name>_eht.html`, `MolOD_<name>_pyscf.html`; the repository does not
track them). Ferrocene has a central atom (Fe); the molecules without one take
a split by formula:

```bash
crystod-mol --diagram --xyz XYZ_ferrocene_staggered.xyz -o MolOD_ferrocene_staggered_eht.html
crystod-mol --diagram --xyz XYZ_ferrocene_staggered.xyz --pyscf -o MolOD_ferrocene_staggered_pyscf.html
crystod-mol --diagram --xyz XYZ_C5H5m_D5h.xyz --charge -1 --ao-left H5 --ao-right C5
crystod-mol --diagram --xyz XYZ_pentaprismane.xyz --ao-left H10 --ao-right C10
crystod-mol --diagram --xyz XYZ_corannulene_bowl.xyz --ao-left H10 --ao-right C20
crystod-mol --diagram --xyz XYZ_dodecahedrane.xyz --ao-left H20 --ao-right C20
crystod-mol --diagram --xyz XYZ_B12H12.xyz --charge -2 --ao-left H12 --ao-right B12
crystod-mol --diagram --xyz XYZ_IF7.xyz
# each also with --pyscf (Hartree-Fock, def2-SVP; def2 ECP on I for IF7)
crystod-mol --diagram --xyz XYZ_C60.xyz --ao-left C30 --ao-right C30 --pyscf -o MolOD_C60_pyscf.html
crystod-mol --diagram --xyz XYZ_ferrocene_staggered.xyz --pyscf --theory dft --xc b3lyp -o MolOD_ferrocene_staggered_pyscf_b3lyp.html
crystod-mol --diagram --xyz XYZ_ferrocene_eclipsed.xyz --pyscf --theory dft --xc b3lyp -o MolOD_ferrocene_eclipsed_pyscf_b3lyp.html
```

The extended-Hückel diagram of staggered ferrocene (the end of the terminal
output of the first command):

```
* Molecular orbitals (Wolfsberg-Helmholz, K = 1.75) *
    MO    E (eV)  occ  composition
...
6e1g x2      4.62    0  99% SALC 4e1g, 1% Fe 3d
7e1u x2      0.01    0  74% Fe 4p, 13% SALC 5e1u, 9% SALC 4e1u, 5% SALC 3e1u, 1% SALC 2e1u
5e2g x2     -6.33    0  93% SALC 3e2g, 7% Fe 3d
4e2u x2     -6.78    0  100% SALC 3e2u
5e1g x2     -8.97    0  47% SALC 3e1g, 47% Fe 3d, 4% SALC 2e1g, 1% SALC 5e1g, 1% SALC 1e1g, 1% SALC 4e1g
  8a1g    -12.16    2  93% Fe 3d, 4% SALC 2a1g, 2% Fe 4s
6e1u x2    -12.34    4  94% SALC 3e1u, 6% Fe 4p
4e2g x2    -12.54    4  80% Fe 3d, 12% SALC 2e2g, 7% SALC 3e2g, 1% SALC 1e2g
4e1g x2    -13.12    4  48% SALC 3e1g, 28% Fe 3d, 23% SALC 2e1g
...

* Electron filling (58 valence electrons) *
(4a2u)^2 (5a1g)^2 (4e1u)^4 (2e1g)^4 (2e2g)^4 (2e2u)^4 (6a1g)^2 (5a2u)^2 (7a1g)^2 (3e1g)^4 (5e1u)^4 (6a2u)^2 (3e2g)^4 (3e2u)^4 (4e1g)^4 (4e2g)^4 (6e1u)^4 (8a1g)^2
(MO numbering counts the core shells, not shown: 10C 1s -> a1g + a2u + e1g + e1u + e2g + e2u; Fe 1s -> a1g; Fe 2s -> a1g; Fe 2p -> a2u + e1u; Fe 3s -> a1g; Fe 3p -> a2u + e1u)
HOMO = 8a1g (-12.16 eV), LUMO = 5e1g (-8.97 eV), gap = 3.18 eV
```

```{raw} html
<iframe src="_static/embed/MolOD_XYZ_ferrocene_staggered.html" width="100%" height="600" data-narrow-height="980" data-narrow-width="720" loading="lazy" style="border:1px solid #8884; border-radius:8px; background:#fff;"></iframe>
<p style="margin-top:0.3em"><a href="_static/embed/MolOD_XYZ_ferrocene_staggered.html" target="_blank">Open the ferrocene (D5d) MO diagram full-screen</a></p>
```

The frontier levels of both methods (distinct levels, degenerate partners
counted once; energies in eV; extended Hückel = EHT, PySCF = RHF/def2-SVP of
`--pyscf`, B3LYP = `--pyscf --theory dft --xc b3lyp`, def2-SVP):

| molecule (group) | method | HOMO-3, HOMO-2, HOMO-1, HOMO | LUMO, LUMO+1, LUMO+2, LUMO+3 |
|---|---|---|---|
| ferrocene (D5d) | EHT | 4e1g -13.12, 4e2g -12.54, 6e1u -12.34, **8a1g -12.16** | **5e1g -8.97**, 4e2u -6.78, 5e2g -6.33, 7e1u 0.01 |
| | PySCF | 6a2u -13.41, 4e2g -11.62, 6e1u -9.29, **4e1g -9.25** | **9a1g 3.25**, 5e2g 5.55, 7e1u 5.83, 4e2u 5.88 |
| | B3LYP | 3e1g -7.26, 5e1u -6.76, 8a1g -6.24, **3e2g -5.43** | **4e1g -0.12**, 9a1g 0.85, 3e2u 1.55, 4e2g 1.80 |
| ferrocene (D5h) | EHT | 4e1'' -13.11, 4e2' -12.55, 6e1' -12.34, **8a1' -12.16** | **5e1'' -8.97**, 4e2'' -6.70, 5e2' -6.39, 7e1' 0.01 |
| | PySCF | 6a2'' -13.41, 4e2' -11.63, 6e1' -9.29, **4e1'' -9.23** | **9a1' 3.25**, 5e2' 5.42, 7e1' 5.83, 7a2'' 5.96 |
| | B3LYP | 3e1'' -7.26, 5e1' -6.77, 8a1' -6.25, **4e2' -5.45** | **4e1'' -0.13**, 9a1' 0.85, 4e2'' 1.69, 5e2' 1.70 |
| C5H5- (D5h) | EHT | 1a2'' -14.54, 3e1' -14.21, 3e2' -13.82, **1e1'' -11.99** | **1e2'' -6.51**, 4e1' 5.10, 4a1' 9.62, 1a2' 10.50 |
| | PySCF | 3e1' -8.52, 3e2' -7.90, 1a2'' -7.40, **1e1'' -1.60** | **4a1' 10.23**, 4e1' 11.16, 4e2' 11.65, 1e2'' 12.22 |
| pentaprismane (D5h) | EHT | 4e1' -13.13, 3e1'' -12.93, 3e2'' -12.50, **4e2' -11.69** | **4e1'' -2.04**, 5e1' -0.72, 4a2'' 0.07, 4e2'' 1.06 |
| | PySCF | 3e1'' -11.82, 4e1' -11.80, 3e2'' -10.93, **4e2' -10.03** | **5a1' 4.51**, 4a2'' 5.71, 5e1' 5.86, 5e2' 6.87 |
| corannulene bowl (C5v) | EHT | 12e1 -12.58, 12e2 -12.38, 13e2 -12.16, **13e1 -12.06** | **14e1 -9.38**, 4a2 -8.11, 11a1 -7.90, 14e2 -7.35 |
| | PySCF | 10a1 -11.26, 12e2 -11.24, 13e1 -8.27, **13e2 -8.22** | **14e1 1.59**, 11a1 3.33, 4a2 4.38, 14e2 4.47 |
| dodecahedrane (Ih) | EHT | 4hg -13.23, 3gu -13.21, 1hu -12.83, **3gg -12.56** | **4t1u -2.71**, 1t1g -0.87, 5hg 1.35, 4gu 4.27 |
| | PySCF | 4hg -12.93, 3gu -12.12, 1hu -11.83, **3gg -10.61** | **4ag 3.47**, 4t1u 4.86, 5hg 6.27, 5t1u 6.71 |
| B12H12(2-) (Ih) | EHT | 3ag -14.46, 3t1u -13.27, 3hg -11.57, **1gu -10.70** | **1gg -3.38**, 4t1u 3.19, 1hu 3.53, 4ag 4.97 |
| | PySCF | 2t2u -5.94, 3t1u -5.69, 3hg -3.03, **1gu -1.81** | **1gg 13.12**, 4ag 13.17, 4hg 14.90, 4t1u 15.46 |
| IF7 (D5h) | EHT | 4e1'' -17.93, 6e2' -17.66, 8e1' -17.65, **1a2' -17.40** | **13a1' 1.16**, 8a2'' 7.82, 9e1' 8.31 |
| | PySCF | 1e2'' -19.21, 6e1' -18.60, 5e2' -18.12, **1a2' -17.61** | **9a1' -2.05**, 6a2'' 4.28, 7e1' 5.19 |
| C60 (Ih) | EHT | 6gg -12.26, 5hu -12.12, 10hg -12.07, **6hu -11.44** | **7t1u -9.90**, 3t1g -9.12, 11hg -7.77, 7t2u -7.67 |
| | PySCF | 6gu -12.60, 6gg -9.93, 10hg -9.69, **6hu -7.89** | **7t1u -0.88**, 3t1g 0.85, 7t2u 2.34, 11hg 2.41 |

How to read the diagrams:

- **Ferrocene.** The extended-Hückel diagram is the textbook ligand-field
  picture of an 18-electron metallocene: the occupied metal level a1g (93%
  Fe 3d, the dz2 orbital, HOMO) lies above the ring pi levels e1g and e1u,
  the metal level e2g (80% Fe 3d) lies above the ring e1g but 0.2 eV below
  the ring e1u, and the antibonding e1g* (47% Fe 3d) is the LUMO;
  Fe d6 fills (e2g)^4 (a1g)^2. Hartree-Fock reorders the levels: the HOMO is
  the ring pi level 4e1g (72% C10H10, 18% Fe), followed by the ring e1u; the
  metal e2g level drops to -11.62 eV and the metal a1g character spreads over
  several a1g levels (32% Fe in 8a1g at -14.03 eV). This is the known failure
  of Koopmans' orbital energies of RHF for ferrocene; read the Hartree-Fock
  diagram for its symmetry content, not for the order of the metal levels.
  B3LYP gives the ligand-field order that Hartree-Fock misses: the metal
  levels 3e2g (HOMO) and 8a1g (HOMO-1) above the ring levels e1u and e1g, and
  the antibonding 4e1g as the LUMO (E_tot = -1650.400446 Ha; 35 s of wall
  time).
  The eclipsed form gives the same levels with the D5h names (a1g -> a1',
  e2g -> e2', e1g -> e1'').
- **C5H5-.** Both methods give the aromatic sextet (1a2'')^2 (1e1'')^4 with
  the e1'' HOMO of the Hückel picture. The pi* level 1e2'' is the
  extended-Hückel LUMO; in Hartree-Fock of the anion three sigma* levels
  of mainly H character (4a1', 4e1', 4e2') come first and 1e2'' is LUMO+3.
- **C60, C70 and N5-.** These molecules have one element and no central
  atom; the extended-Hückel diagram splits the formula into two fragments
  by atom order (`--ao-left C30 --ao-right C30`: C0-C29 | C30-C59), an
  arbitrary split whose fragment columns have no chemical meaning, while the
  MO levels and their irreps do not depend on it. C60 gives the textbook
  Hückel pi levels: the hu HOMO, the t1u LUMO and the t1g LUMO+1, in both
  methods; the PySCF diagram (`--pyscf`, RHF/def2-SVP, fragments C30 | C30,
  `MolOD_C60_pyscf.html`) gives E_tot = -2270.078666 Ha, HOMO 6hu
  (-7.89 eV), HOMO-1 10hg, LUMO 7t1u (-0.88 eV) and LUMO+1 3t1g, and took
  about 51 minutes (3042 s) of wall time (three SCF runs, molecule and both
  fragments, in the full molecular basis; on a loaded machine). C70
  (`--ao-left C35 --ao-right C35`) gives HOMO 19e1'' and LUMO 6a1'', N5-
  (`--charge -1 --ao-left N2 --ao-right N3`) HOMO 3e1' and LUMO 1e2''.
- **IF7.** The def2-SVP basis of iodine comes with the def2 effective core
  potential (28 core electrons), which `--pyscf` attaches by itself: the
  level-of-theory line reads
  `* PySCF calculations (Hartree-Fock method / def2-svp basis, def2-svp ECP on I) *`,
  the filling counts 88 electrons and E_tot = -991.678046 Ha. Both methods
  give the a2' HOMO (100% F7: no s, p or d orbital of iodine has a2'
  symmetry in D5h) and an
  a1' LUMO (13a1' in extended Hückel, 9a1' in Hartree-Fock; the numbering of
  Hartree-Fock starts above the ECP core). The iodine fragment (25 electrons
  outside the ECP) has no valid ROHF state and is recomputed spin-averaged:
  `I (RHF): E_tot = -296.501117 Ha (converged)` with the note line
  `(I: spin-averaged restricted SCF, as ROHF gave no valid state)`; the
  interaction energy is -7.506 eV.
- **B12H12(2-).** Both methods give the gu HOMO and the gg LUMO, and the
  same three upper occupied levels t1u < hg < gu.
- **Dodecahedrane.** The four upper occupied levels agree (hg, gu, hu, gg
  HOMO); the LUMO is 4t1u in extended Hückel and 4ag in Hartree-Fock (4t1u
  next).
- **Pentaprismane and corannulene.** The HOMO agrees for pentaprismane (4e2'),
  the LUMO does not (4e1'' against 5a1'). In the corannulene bowl the two
  upper occupied levels 13e1 and 13e2 lie within 0.1 eV in both methods and
  exchange their order; the LUMO is 14e1 in both.
- Every PySCF level of the table matches the energy and the degeneracy of an
  independent RHF/def2-SVP calculation with density fitting (same geometry)
  within 0.05 eV, where that calculation lists the level.

:::{dropdown} Limits

Limits:

- C60, C70 and N5- have one element and no central atom: the single-centre
  run stops with
  `ERROR: could not identify a unique central atom; specify it with --center EL (single-center molecules only).`
  Their diagrams need two fragments split by atom order (see above). The
  PySCF diagram of C60 takes about 51 minutes (3042 s, above); those of C70 and N5-
  are not shown.
- `--pyscf` attaches the effective core potential of the basis-set family to
  every real atom of an element for which PySCF's basis library defines one
  (def2: the elements beyond Kr), never to a ghost atom; light-element
  molecules are computed as before. The IF7 energy, -991.678046 Ha, equals an
  independent RHF/def2-SVP + def2-ECP calculation; the density-fitted
  reference of the example data, -991.677151 Ha, differs by the
  density-fitting error (9e-4 Ha), which `--pyscf` does not use.
- The terminal table of a two-fragment diagram stops 12 eV above the LUMO;
  the HTML page holds every level (C5H5-: up to 5e2' at 57.26 eV).
- `--charge` must leave 0 to 2 electrons per valence orbital of the
  extended-Hückel basis; otherwise the run stops with
  `ERROR: --charge 100 gives -75 valence electrons; the extended-Hueckel basis of this molecule holds 0 to 50.`
- `--axial` and the diagrams do not combine; the magnetic point groups of
  the spin configurations of these clusters are printed by
  `--axial --magnetic` (section 07-10); their vibrations and IR / Raman
  activity are classified by `crystod-mol --vibration` (section 07-08).
- The point groups without a molecule in the example directory (C5, S10, D5,
  C5h) run through the same code path; no example covers them. pymatgen
  lists only the proper rotations of an S2n molecule (S4, S6, S8, S10);
  `crystod-mol` adds the rotoreflections, so these groups have their full
  order.
- The other axial point groups (D4d, D6d, C7v, D10d, S20, ...) are served
  since section 07-07 and the linear molecules since section 07-09. A
  principal axis of order 19 or more is refused with
  `ERROR: the SALC analysis supports the point groups C_n, S_2n, C_nh, D_n, C_nv, D_nd, D_nh with n up to 18, the five cubic point groups and the two icosahedral point groups; this molecule's group is D19h.`
  (the MO diagram says `the MO diagram supports ...`).

:::

## 07-05. Spin configurations on a cluster (`--axial`)

*Example directory: `example/07-05_cluster_spin_configurations` (testsuite section 07-05)*

Which magnetic arrangements can the spins of a cluster take, sorted by
symmetry? `--axial` takes the place of `--orbital`: every site of the element
carries one axial vector (Rx, Ry, Rz), a spin, and the output lists the irreps
of the spin configurations with their bases, as `crystod --axial`
([Spin configurations](crystod.md#spin-configurations---axial)) does for a
crystal. It serves every point group of `crystod-mol` (the 32
crystallographic ones, the nine with a fivefold axis, the five decagonal
ones of section 07-06 and the other axial ones up to an 18-fold axis of
section 07-07, such as the Gd7 ring), for example the rare-earth icosahedra
of quasicrystal approximants.

```{seealso}
**Theory:** [Fivefold point groups and spins on a cluster](theory-representations.md#fivefold-point-groups-and-spins-on-a-cluster-crystod-mol) —
the axial-vector representation det(R) R on the sites, and why the uniform and
the radial configurations are T1g and Au.
```

| Input | Command | Output |
|---|---|---|
| XYZ file, element | `crystod-mol --xyz XYZ_Gd12_icosahedron.xyz --element Gd --axial` | target sites, reducible representation (`chi(axial)`), decomposition, the polynomial degree of every copy, the bases in `Rx(Gd1)`, ... ordered by that degree; report `mol_salc_Gd12_Gd_axial` |
| the same, in textbook axes | add `--align` | the cluster rotated into the setting of the table first |
| the same | add `--show-matrix` | also the site-permutation matrices |
| the same, drawn | add `--visualize` (`-o FILE`, `--bond EL1 EL2 MAX`) | the same output and a viewer page `SALC_XYZ_Gd12_icosahedron_Gd_axial.html`: one arrow per site for every printed vector |

```bash
crystod-mol --xyz XYZ_Gd12_icosahedron.xyz --element Gd --axial --align
```

```
* Point group *
Ih (Hermann-Mauguin: m-3-5)

* Target sites (Gd, 12 sites; standard point-group frame) *
Gd1: ( 2.500000,  4.045085, -0.000000)
Gd2: (-0.000000,  2.500000,  4.045085)
...
Gd12: ( 2.500000, -4.045085,  0.000000)

* Reducible representation (Gd sites x axial vector) *
class:                 E    12C5  12C5^2    20C3    15C2       i   12S10 12S10^3    20S6    15sg
chi(perm):            12       2       2       0       0       0       0       0       0       4
chi(axial):            3     tau   1-tau       0      -1       3   1-tau     tau       0      -1
chi(total):           36    2tau  2-2tau       0       0       0       0       0       0      -4

* Decomposition *
Gamma = 2(T1g) + 1(T2g) + 1(Gg) + 1(Hg) + 1(Au) + 1(T1u) + 1(Gu) + 2(Hu)

* Polynomial degree *
T1g: 0, 2
T2g: 2
Gg: 2
Hg: 2
Au: 1
T1u: 1
Gu: 3
Hu: 1, 3

* SALCs (axial-vector axes = standard point-group axes) *
T1g: [Rx(Gd1) + Rx(Gd2) + ... + Rx(Gd12), Ry(Gd1) + ... + Ry(Gd12), Rz(Gd1) + ... + Rz(Gd12), 0.637 Rx(Gd1) + 0.373 Rx(Gd2) - ...
...
Au: [0.618 Rx(Gd1) + 1.000 Ry(Gd1) + 0.618 Ry(Gd2) + 1.000 Rz(Gd2) - ...]
...
```

The order of the bases. When an irrep occurs more than once, any basis of
its isotypic space (the sum of its copies) is as good as another, and an
echelon basis of the whole space hides the simple configurations in
combinations. `--axial` therefore orders the basis of every irrep by the
polynomial degree of the vector field that generates it. With $N$ sites
$\mathbf r_1, \dots, \mathbf r_N$,

$$
V_d = \left\{ \bigl(\mathbf F(\mathbf r_1), \dots, \mathbf F(\mathbf r_N)\bigr) :
F_x, F_y, F_z \text{ polynomials of degree} \le d \right\},
\qquad
W_d^{\Gamma} = P_{\Gamma} V_d ,
$$

where $P_{\Gamma}$ is the projector onto the isotypic space $W^{\Gamma}$ of
$\Gamma$. $V_d$ is invariant under the point group
($\det(R)\, R\, \mathbf F(R^{-1}\mathbf r)$ is again such a field) and does
not depend on the origin, so $W_0^{\Gamma} \subseteq W_1^{\Gamma} \subseteq
\dots \subseteq W^{\Gamma}$ is a chain of invariant subspaces. The printed
basis of $\Gamma$ is the echelon basis of $W_0^{\Gamma}$, then that of the
orthogonal complement of $W_0^{\Gamma}$ in $W_1^{\Gamma}$, and so on; each step
holds whole copies, and the degree of a copy is the $d$ of its step. An irrep
that occurs once keeps the echelon basis of its space. The ranks are
numerical (the coordinates averaged over the group first, singular values
above $10^{-7}$ with no value within a factor 100 of it); every step must be a
multiple of the dimension of the irrep and the steps must add up to the
dimension of $W^{\Gamma}$, or the run stops with an internal error.

How to read the output:

- `chi(axial)`: the character of an axial vector, det(R) times that of a
  polar one: the same as `chi(p)` on the rotations, the opposite sign on the
  improper operations (`chi(axial)` of i is 3, `chi(p)` is -3).
- `* Decomposition *`: the 36 spin components of the Gd12 icosahedron.
  The ferromagnetic (uniform) configuration lies in T1g, the irrep of
  (Rx, Ry, Rz); the hedgehog (every spin along its position vector) is the one
  Au configuration. The arrangements of one irrep share one symmetry; a
  multiplicity 2 (T1g, Hu) means two independent families of that irrep.
- `* Polynomial degree *`: one line per irrep that occurs, in the order of the
  table, with the degree of every copy in the order of its printed vectors
  (a row that holds a pair of complex-conjugate irreps counts as one copy).
  `T1g: 0, 2`: the first three T1g vectors are uniform configurations, the
  next three need a field of degree 2.
- `* SALCs *`: the bases, one line per irrep with the partners in brackets,
  in the components `Rx(Gd1)`, `Ry(Gd1)`, `Rz(Gd1)`, ... of the sites
  printed under `* Target sites *`, the copies in the order of their degree.
  With `--align` the first three T1g vectors are Rx, Ry and Rz on all sites,
  and the Au vector is the radial configuration (the components of every
  site along its position vector).

The degrees of Gd12 form a multipole-like hierarchy (dimension = number of
new configurations; 3 + 9 + 15 + 9 = 36):

| degree | new configurations | irreps | dimension |
|---|---|---|---|
| 0 | uniform (ferromagnetic), $\mathbf F = \mathbf e$ | T1g | 3 |
| 1 | linear fields $\mathbf F = A\mathbf r$: radial (trace of $A$), whirls $\mathbf e \times \mathbf r$ (antisymmetric part), quadrupole-like (symmetric traceless part) | Au, T1u, Hu | 1 + 3 + 5 |
| 2 | quadratic fields | T1g, T2g, Gg, Hg | 3 + 3 + 4 + 5 |
| 3 | cubic fields | Gu, Hu | 4 + 5 |

On 12 sites the fields of degree 3 already reach every configuration.

:::{dropdown} A pentagonal cluster (Gd5, D5h)

`crystod-mol --xyz XYZ_Gd5_pentagon.xyz --element Gd --axial --align` (a
constructed regular pentagon, edge 3.60 Å):

```
* Reducible representation (Gd sites x axial vector) *
class:                E    2C5  2C5^2   5C2'    sgh    2S5  2S5^3   5sgv
chi(perm):            5      0      0      1      5      0      0      1
chi(axial):           3    tau  1-tau     -1     -1  2-tau  1+tau     -1
chi(total):          15      0      0     -1     -5      0      0     -1

* Decomposition *
Gamma = 1(A2') + 1(E1') + 1(E2') + 1(A1'') + 1(A2'') + 2(E1'') + 2(E2'')

* Polynomial degree *
A2': 0
E1': 1
E2': 2
A1'': 1
A2'': 1
E1'': 0, 2
E2'': 1, 2

* SALCs (axial-vector axes = standard point-group axes) *
A2': [Rz(Gd1) + Rz(Gd2) + Rz(Gd3) + Rz(Gd4) + Rz(Gd5)]
...
E1'': [Rx(Gd1) + Rx(Gd2) + Rx(Gd3) + Rx(Gd4) + Rx(Gd5), Ry(Gd1) + Ry(Gd2) + Ry(Gd3) + Ry(Gd4) + Ry(Gd5), ...]
...
```

A2' is the ferromagnetic arrangement along the fivefold axis and the first
E1'' pair the ferromagnetic arrangements in the plane (degree 0); the in-plane
A1'' and A2'' bases are the radial and the tangential (vortex, $\mathbf e_z
\times \mathbf r$) arrangements (degree 1). E1' (spins along z, proportional
to x and y) is of degree 1 and E2' (along z, proportional to $x^2 - y^2$ and
$xy$) of degree 2; the in-plane E2'' has one copy of degree 1 (the symmetric
traceless in-plane linear fields) and one of degree 2.

:::

### The spin-configuration viewer (`--visualize`)

```bash
crystod-mol --xyz XYZ_Gd12_icosahedron.xyz --element Gd --axial --visualize
```

prints the output above and ends with

```
* Output files *
  SALC viewer written to SALC_XYZ_Gd12_icosahedron_Gd_axial.html
  Report written to: mol_salc_Gd12_Gd_axial (this output)
```

The page is the SALC viewer of section 07-03 with arrows in place of the
orbital lobes, drawn as the displacement arrows of `crystod-phonon
--visualize`. The table lists every vector of `* SALCs *` in the printed
order: Irrep, Comp. = the position of the vector in the brackets of its
line (Mode numbers the irreps), and Degree = the polynomial degree of its
copy (`* Polynomial degree *`; also shown in the title of the selected row). Each Gd site carries the printed
(Rx, Ry, Rz) of the selected vector as an arrow centered on the site
(largest component 1, or the smallest integers; first nonzero component
positive); the lengths are relative, the longest arrow of the page being 0.6
times the nearest-neighbor distance. `-o FILE` names the page and
`--bond Gd Gd 5.5` draws the edges of the icosahedron.

```{raw} html
<iframe src="_static/embed/SALC_XYZ_Gd12_icosahedron_Gd_axial.html" width="100%" height="620" loading="lazy" style="border:1px solid #8884; border-radius:8px; background:#fff;"></iframe>
<p style="margin-top:0.3em"><a href="_static/embed/SALC_XYZ_Gd12_icosahedron_Gd_axial.html" target="_blank">Open the Gd12 spin-configuration viewer full-screen</a></p>
```

What to select:

- **T1g 1, 2, 3** (degree 0) are the uniform configurations, all spins along
  x, y and z of the input frame (the frame of the table with `--align`).
- **Au 1** (degree 1) is the hedgehog: every spin along its position vector.
- **T1u 1, 2, 3** (degree 1) are the whirls $\mathbf e \times \mathbf r$
  about the three axes of the input frame: $\mathbf e_y \times \mathbf r$,
  $-\mathbf e_x \times \mathbf r$ and $-\mathbf e_z \times \mathbf r$. With
  `--align` the whirls are combinations of the printed T1u vectors.
- **T1g 4-6** and **Hu 6-10** are the second copies (degrees 2 and 3).
- The pentagon (`crystod-mol --xyz XYZ_Gd5_pentagon.xyz --element Gd --axial
  --align --visualize`) shows the planar arrangements: A2' 1 all spins along
  z, E1'' 1 and 2 all spins along x and y, A1'' 1 the radial and A2'' 1 the
  whirling arrangement in the plane.

The page loads plotly from its CDN, as the SALC viewer does (the page of
`--vibration --visualize`, section 07-08, loads 3Dmol.js instead).

:::{dropdown} Options and limits

Options and limits:

- `--axial` replaces `--orbital`; giving both stops with
  `crystod-mol: error: --axial replaces --orbital (the axial vector Rx, Ry, Rz is the basis on the sites): give one of them.`
  It needs `--element` and does not combine with `--symmetry` or `--diagram`.
- `--visualize` draws the configurations as arrows (above); without it the
  output is the same and no page is written.
- The classification is that of the point group of the cluster, without
  time reversal. `--magnetic` adds the magnetic point group of every
  direction of the order parameter of every irrep and what it allows by
  symmetry
  ([07-10](#07-10-magnetic-point-groups-of-the-spin-configurations-of-a-cluster---axial---magnetic)).

:::

## 07-06. Molecules and clusters with a tenfold axis

*Example directory: `example/07-06_decagonal_molecules` (testsuite section 07-06)*

Every mode of `crystod-mol` (`--symmetry`, the SALCs with `--show-matrix`,
`--align` and `--visualize`, `--axial`, `--diagram` in its three forms) runs on
a molecule whose point group is one of the five decagonal point groups: C10,
C10h, D10, C10v and D10h. The Nb-centred boron wheel NbB10(-), a
ten-membered ring and a ring of ten spins are handled exactly like benzene.
The character tables are those of `crystod-group` (`10`, `10/m`, `1022`,
`10mm`, `10/mmm`;
[02-25](crystod-group-noncrystallographic.md#02-25-decagonal-point-groups---point-group-10-10m-1022-10mm-10mmm)),
and the irrep names are their rows.

```{seealso}
**Theory:** [Molecules with a tenfold axis: ring levels and the names B1 and B2](theory-representations.md#molecules-with-a-tenfold-axis-ring-levels-and-the-names-b1-and-b2-crystod-mol) —
the levels of a ten-membered ring and their irreps, and the rotation by
18 deg that exchanges B1 and B2.
```

| Input | Command | Output |
|---|---|---|
| XYZ file of a decagonal molecule | `crystod-mol --symmetry --xyz XYZ_NbB10m.xyz` | the point group with its Hermann-Mauguin symbol (`D10h (Hermann-Mauguin: 10/mmm)`) and the classes; report `mol_sym_B10Nb` |
| the same, element and shell | `crystod-mol --xyz XYZ_NbB10m.xyz --element B --orbital p` | the SALC report of section 07-01; `mol_salc_B10Nb_B_p` |
| the same, spins on the sites | `crystod-mol --xyz XYZ_Gd10_ring.xyz --element Gd --axial` | the spin configurations of section 07-05; `mol_salc_Gd10_Gd_axial` |
| the same, MO diagram | `crystod-mol --diagram --xyz XYZ_NbB10m.xyz --charge -1 -o MolOD_NbB10m_eht.html` | the extended-Hückel diagram of section 07-02 (with `--pyscf` the Hartree-Fock one) |

All structures of the example directory are constructed models (the second
line of every XYZ file says how, with the lengths used); the bond lengths are
typical values, not an optimized geometry:

| file | group | model |
|---|---|---|
| `XYZ_NbB10m.xyz` | D10h | NbB10(-): Nb at the centre of a regular B10 decagon, B-B 1.56 Å (Nb-B 2.524 Å); give `--charge -1` to the diagrams |
| `XYZ_C10H10_planar.xyz` | D10h | planar [10]annulene, C-C 1.40, C-H 1.09 Å; the real molecule is not planar (a model of the ring pi system) |
| `XYZ_H10_ring.xyz` | D10h | ten H on a regular decagon, H-H 1.0 Å |
| `XYZ_Gd10_ring.xyz` | D10h | ten Gd on a regular decagon, Gd-Gd 3.6 Å (for `--axial`) |
| `XYZ_model_C10v.xyz` | C10v | the NbB10 wheel with Nb 1.0 Å above the ring plane |
| `XYZ_model_D10.xyz` | D10 | two eclipsed C10 decagons with H rings turned by +9 and -9 deg |
| `XYZ_model_C10.xyz`, `XYZ_model_C10h.xyz` | C10, C10h | a C10 decagon and an H10 decagon turned by 10 deg, above the C plane (C10) or in it (C10h) |
| `XYZ_model_D10d.xyz`, `XYZ_model_S20.xyz` | D10d, S20 | an antiprism and its S20 derivative: served since section 07-07 (below) |

```bash
crystod-mol --xyz XYZ_NbB10m.xyz --element B --orbital p
```

```
* Point group *
D10h (Hermann-Mauguin: 10/mmm)

* Target sites (B, 10 sites; center-of-mass frame) *
B1: ( 2.524133,  0.000000,  0.000000)
B2: ( 2.042067,  1.483648,  0.000000)
...

* Reducible representation (B sites x p orbital) *
proper classes:
class:                 E    2C10     2C5  2C10^3   2C5^2      C2    5C2'   5C2''
chi(perm):            10       0       0       0       0       0       0       2
chi(p):                3   1+tau     tau   2-tau   1-tau      -1      -1      -1
chi(total):           30       0       0       0       0       0       0      -2
improper classes:
class:                 i    2S10     2S5  2S10^3   2S5^3     sgh    5sgv    5sgd
chi(perm):             0       0       0       0       0      10       0       2
chi(p):               -3   tau-1   tau-2    -tau  -1-tau       1       1       1
chi(total):            0       0       0       0       0      10       0       2

* Decomposition *
Gamma = 1(A1g) + 1(A2g) + 1(B1g) + 1(E1g) + 2(E2g) + 1(E3g) + 2(E4g) + 1(A2u) + 1(B1u) + 1(B2u) + 2(E1u) + 1(E2u) + 2(E3u) + 1(E4u)

* SALCs (orbital axes = input Cartesian axes) *
...
B1g: [pz(B1) - pz(B2) + pz(B3) - pz(B4) + pz(B5) - pz(B6) + pz(B7) - pz(B8) + pz(B9) - pz(B10)]
...
A2u: [pz(B1) + pz(B2) + pz(B3) + pz(B4) + pz(B5) + pz(B6) + pz(B7) + pz(B8) + pz(B9) + pz(B10)]
...
```

How to read the output:

- `* Point group *`: the Schoenflies symbol of the detected group and the
  Hermann-Mauguin symbol of the `crystod-group` table; `* Symmetry operations
  *` (with `--symmetry`) lists the classes in the order of that table:
  `E, 2C10, 2C5, 2C10^3, 2C5^2, C2, 5C2', 5C2'', i, 2S10, 2S5, 2S10^3, 2S5^3, sgh, 5sgv, 5sgd`
  for D10h (40 operations).
- D10h has 16 classes. Its class table is printed in two parts, `proper
  classes:` and `improper classes:` (the sub-headings of the `crystod-group`
  table), so that every line keeps within 100 columns; each part has its own
  column width. The other decagonal groups and the 41 groups of sections
  07-01 to 07-05 print one table as before.
- The characters are numbers of the form P + Q tau, tau = (1 + sqrt 5)/2,
  printed as in `crystod-group`: a rotation by 36 deg (C10) has
  chi(p) = 1 + 2 cos 36° = 1+tau.
- The 30 B 2p orbitals contain the ten ring pz orbitals (the pi system),
  which span B1g + E1g + E3g + A2u + E2u + E4u; the remaining 20 in-plane
  orbitals give the rest. The B 2s orbitals span A1g + E2g + E4g + B2u + E1u +
  E3u, the Nb centre s A1g, p A2u + E1u, d A1g + E1g + E2g and f A2u + E1u +
  E2u + E3u.
- `chi(perm)` shows where the atoms lie: here 2 on `5C2''` and `5sgd`, so
  the ten B atoms lie on the C2'' axes. That choice decides between the
  names B1 and B2 (dropdown below).
- Every decomposition is the one `crystod-group --decompose --point-group
  10/mmm --characters ...` gives for the printed `chi(total)`.

:::{dropdown} The five groups (`--symmetry`) and one SALC run each

`--symmetry` of the model files:

```
* Point group *
C10v (Hermann-Mauguin: 10mm)

* Symmetry operations (20) *
E, 2C10, 2C5, 2C10^3, 2C5^2, C2, 5sgv, 5sgd
```

and in the same way `D10 (Hermann-Mauguin: 1022)` with
`E, 2C10, 2C5, 2C10^3, 2C5^2, C2, 5C2', 5C2''` (20 operations),
`C10 (Hermann-Mauguin: 10)` with `E, 2C10, 2C5, 2C10^3, 2C5^2, C2` (10) and
`C10h (Hermann-Mauguin: 10/m)` with
`E, 2C10, 2C5, 2C10^3, 2C5^2, C2, i, 2S10, 2S5, 2S10^3, 2S5^3, sgh` (20).
The groups 10 and 10/m have complex one-dimensional irreps; their table rows
E1 ... E4 (E1g ... E4u) are complex-conjugate pairs printed as one row, as in
`crystod-group`. The ten H 1s orbitals in the mirror plane of the C10h model
(`--element H --orbital s`), one table of 12 classes on 100 columns:

```
* Reducible representation (H sites x s orbital) *
class:                E   2C10    2C5 2C10^3  2C5^2     C2      i   2S10    2S5 2S10^3  2S5^3    sgh
chi(perm):           10      0      0      0      0      0      0      0      0      0      0     10
chi(s):               1      1      1      1      1      1      1      1      1      1      1      1
chi(total):          10      0      0      0      0      0      0      0      0      0      0     10

* Decomposition *
Gamma = 1(Ag) + 1(E2g) + 1(E4g) + 1(Bu) + 1(E1u) + 1(E3u)
```

The other runs of the README give, with `--orbital p` on the same sites
(the counts are those of the `crystod-group --decompose` check of the
testsuite): D10 model, 20 C sites in general position (the regular
representation), 3A1 + 3A2 + 3B1 + 3B2 + 6E1 + 6E2 + 6E3 + 6E4; C10 model,
ten C sites, 3A + 3B + 3E1 + 3E2 + 3E3 + 3E4; C10h model, ten C sites in the
mirror plane, 2Ag + Bg + E1g + 2E2g + E3g + 2E4g + Au + 2Bu + 2E1u + E2u +
2E3u + E4u; C10v model, ten B sites in the sgd planes, 2A1 + A2 + B1 + 2B2 +
3E1 + 3E2 + 3E3 + 3E4.

:::

:::{dropdown} B1 or B2: which twofold axes hold the atoms

The table of 10/mmm puts one C2' axis along x and the C2'' axes 18 deg away
from it; sgv contains a C2' axis and sgd a C2'' axis.
A molecule has no preferred choice between the two sets: `crystod-mol` takes
the first assignment of the molecule's operations onto the table that matches
completely, the rule it uses for every group (it gives benzene `1b1g` for
its top pi level, the atoms on C2''). The two choices differ by a rotation
of 18 deg about the tenfold axis, which exchanges B1 and B2 (in 1022, 10mm
and 10/mmm) and leaves A1, A2 and E1 ... E4 unchanged. The `chi(perm)` row
says which choice was taken. NbB10, C10H10 and Gd10 get their atoms on C2'':

```
class:                 E    2C10     2C5  2C10^3   2C5^2      C2    5C2'   5C2''
chi(perm):            10       0       0       0       0       0       0       2
...
Gamma = 1(A1g) + 1(E2g) + 1(E4g) + 1(B2u) + 1(E1u) + 1(E3u)
```

while the H10 ring (`crystod-mol --xyz XYZ_H10_ring.xyz --element H --orbital
s`), built with the same recipe, gets them on C2':

```
class:                 E    2C10     2C5  2C10^3   2C5^2      C2    5C2'   5C2''
chi(perm):            10       0       0       0       0       0       2       0
...
Gamma = 1(A1g) + 1(E2g) + 1(E4g) + 1(B1u) + 1(E1u) + 1(E3u)
```

The alternating combination of the ten s orbitals is B2u in the first case
and B1u in the second; read the B names of a decagonal molecule together with
its `chi(perm)` row. The same holds for the levels of the MO diagrams below
(1b1u of the H10 ring, 1b1g of C10H10).

:::

:::{dropdown} Spins on the Gd10 ring (`--axial`)

```bash
crystod-mol --xyz XYZ_Gd10_ring.xyz --element Gd --axial
```

```
* Reducible representation (Gd sites x axial vector) *
proper classes:
class:                 E    2C10     2C5  2C10^3   2C5^2      C2    5C2'   5C2''
chi(perm):            10       0       0       0       0       0       0       2
chi(axial):            3   1+tau     tau   2-tau   1-tau      -1      -1      -1
chi(total):           30       0       0       0       0       0       0      -2
improper classes:
class:                 i    2S10     2S5  2S10^3   2S5^3     sgh    5sgv    5sgd
chi(perm):             0       0       0       0       0      10       0       2
chi(axial):            3   1-tau   2-tau     tau   1+tau      -1      -1      -1
chi(total):            0       0       0       0       0     -10       0      -2

* Decomposition *
Gamma = 1(A2g) + 1(B1g) + 1(B2g) + 2(E1g) + 1(E2g) + 2(E3g) + 1(E4g) + 1(A1u) + 1(A2u) + 1(B1u) + 1(E1u) + 2(E2u) + 1(E3u) + 2(E4u)
...
* SALCs (axial-vector axes = input Cartesian axes) *
A2g: [Rz(Gd1) + Rz(Gd2) + Rz(Gd3) + Rz(Gd4) + Rz(Gd5) + Rz(Gd6) + Rz(Gd7) + Rz(Gd8) + Rz(Gd9) + Rz(Gd10)]
...
```

The 30 spin components split into 14 irreps. A2g is the ferromagnetic
arrangement along the tenfold axis (degree 0), A1u the radial arrangement
(every spin along its position vector) and A2u the tangential one (vortex,
$\mathbf e_z \times \mathbf r$), both of degree 1; B1u, all spins along z
with alternating signs, is the antiferromagnetic arrangement of the ring
(degree 5). With `--visualize` the configurations are drawn as arrows
(section 07-05).

:::

### MO diagrams of the decagonal molecules

The diagrams of section 07-02 run unchanged; the HTML pages of the commands
below are written into the example directory under the names given by `-o`
(the repository does not track them). NbB10(-) has a central atom (Nb);
planar C10H10 takes the split by formula C10 | H10; the H10 ring has one
element and no central atom, so its single-centre run stops and the diagrams
split it by atom order (H5 | H5, an arbitrary split whose fragment columns
have no chemical meaning, while the MO levels and their irreps do not depend
on it):

```bash
crystod-mol --diagram --xyz XYZ_NbB10m.xyz --charge -1 -o MolOD_NbB10m_eht.html
crystod-mol --diagram --xyz XYZ_NbB10m.xyz --pyscf --charge -1 -o MolOD_NbB10m_pyscf.html
crystod-mol --diagram --xyz XYZ_C10H10_planar.xyz --ao-left C10 --ao-right H10 -o MolOD_C10H10_planar_eht.html
crystod-mol --diagram --xyz XYZ_C10H10_planar.xyz --pyscf --ao-left C10 --ao-right H10 -o MolOD_C10H10_planar_pyscf.html
crystod-mol --diagram --xyz XYZ_H10_ring.xyz --ao-left H5 --ao-right H5 -o MolOD_H10_ring_eht.html
crystod-mol --diagram --xyz XYZ_H10_ring.xyz --pyscf --ao-left H5 --ao-right H5 -o MolOD_H10_ring_pyscf.html
```

The extended-Hückel diagram of planar C10H10 (the end of the terminal output
of the third command):

```
* Molecular orbitals (extended Hueckel, Wolfsberg-Helmholz K = 1.75) *
     MO     E (eV)  occ  composition
   1b1g      -4.36    0  100% C10 1b1g
1e4u x2      -6.12    0  100% C10 1e4u
1e3g x2      -9.52    0  100% C10 1e3g
1e2u x2     -12.28    4  100% C10 1e2u
3e4g x2     -13.28    4  51% C10 3e4g, 25% H10 1e4g, 22% C10 2e4g
3e3u x2     -13.40    4  61% C10 3e3u, 31% H10 1e3u, 6% C10 2e3u, 2% C10 4e3u
1e1g x2     -13.87    4  100% C10 1e1g
   1b1u     -14.31    2  100% C10 1b1u
   1a2u     -14.38    2  100% C10 1a2u
...

* Electron filling (50 valence electrons) *
(2a1g)^2 (2e1u)^4 (2e2g)^4 (2e3u)^4 (2e4g)^4 (3a1g)^2 (3e1u)^4 (2b2u)^2 (3e2g)^4 (1a2u)^2 (1b1u)^2 (1e1g)^4 (3e3u)^4 (3e4g)^4 (1e2u)^4
HOMO = 1e2u (-12.28 eV), LUMO = 1e3g (-9.52 eV), gap = 2.77 eV
```

```{raw} html
<iframe src="_static/embed/MolOD_NbB10m_eht.html" width="100%" height="600" data-narrow-height="980" data-narrow-width="720" loading="lazy" style="border:1px solid #8884; border-radius:8px; background:#fff;"></iframe>
<p style="margin-top:0.3em"><a href="_static/embed/MolOD_NbB10m_eht.html" target="_blank">Open the NbB10(-) (D10h) MO diagram full-screen</a></p>
```

The frontier levels of both methods (distinct levels, degenerate partners
counted once; energies in eV; extended Hückel = EHT, PySCF = RHF/def2-SVP of
`--pyscf`, with the def2 ECP on Nb; levels above the end of a terminal table
are read from the HTML page):

| molecule (group) | method | HOMO-3, HOMO-2, HOMO-1, HOMO | LUMO, LUMO+1, LUMO+2, LUMO+3 |
|---|---|---|---|
| NbB10(-) (D10h) | EHT | 2e4g -11.57, 9a1g -11.44, 4a2u -11.28, **6e1u -10.64** | **1b1u -10.37**, 3e1g -9.51, 1e2u -9.21, 1e3g -6.42 |
| | PySCF | 2a2u -5.03, 4e1u -4.78, 1e1g -4.78, **3e2g -4.34** | **1e2u 3.48**, 5a1g 3.61, 2e1g 5.27, 3a2u 5.88 |
| C10H10 planar (D10h) | EHT | 1e1g -13.87, 3e3u -13.40, 3e4g -13.28, **1e2u -12.28** | **1e3g -9.52**, 1e4u -6.12, 1b1g -4.36, 4e2g 2.63 |
| | PySCF | 1a2u -13.34, 3e3u -13.10, 1e1g -11.97, **1e2u -7.83** | **1e3g 1.26**, 4a1g 4.12, 4e1u 4.90, 4e2g 6.07 |
| H10 ring (D10h) | EHT | 1a1g -19.34, 1e1u -18.06, **1e2g -14.16** | **1e3u -5.84**, 1e4g 7.61, 1b1u 16.29 |
| | PySCF | 1a1g -20.71, 1e1u -17.86, **1e2g -10.55** | **1e3u 3.02**, 1e4g 11.03, 2a1g 14.19, 2e1u 15.49 |

How to read the diagrams:

- **C10H10.** Both methods give the ladder of the Hückel ring,
  a2u < e1g < e2u < e3g < e4u < b1g (EHT: -14.38, -13.87, -12.28, -9.52,
  -6.12, -4.36 eV; PySCF: -13.34, -11.97, -7.83, 1.26, 7.30, 10.66 eV), the
  six levels 99-100% C10 (no other orbital of the molecule has these irreps
  in its minimal basis). Ten pi electrons fill a2u, e1g and e2u: the HOMO is
  1e2u and the LUMO 1e3g in both methods. The sigma levels lie between the
  pi levels differently (EHT: 1a2u below 1b1u and 1e1g; PySCF: 1a2u above
  3e4g).
- **NbB10(-).** The methods agree on the pi part: both fill the levels a2u and
  e1g (six pi electrons) and leave e2u empty. They differ at the frontier:
  the extended-Hückel HOMO is 6e1u and its LUMO the in-plane B-B level 1b1u
  (100% B10, gap 0.27 eV), while Hartree-Fock gives the HOMO 3e2g (54% B10,
  30% Nb) and the LUMO 1e2u. The occupied a1g, e1u and e2g levels near the
  Hartree-Fock HOMO cannot contain the ring pz orbitals (which span B1g +
  E1g + E3g + A2u + E2u + E4u): they are in-plane (sigma) levels, ten
  electrons in 4a1g, 4e1u and 3e2g. The pi levels 2a2u and 1e1g lie among
  them; 4e1u and 1e1g are 1.4 meV apart, an accidental near-degeneracy that
  the program cuts at its largest energy gap, so both pairs are labeled.
- **H10 ring.** The ten H 1s orbitals give a1g < e1u < e2g < e3u < e4g < b1u
  (EHT; b1u because this ring has its atoms on C2', see the dropdown above);
  ten electrons fill a1g, e1u and e2g in both methods, HOMO 1e2g and LUMO
  1e3u.
- Wall time of each diagram (Apple M3 Ultra, the seven runs of the README
  started together, 8 OpenMP threads each): extended Hückel 1.6 s each;
  PySCF NbB10(-) 8.0 s, C10H10 6.0 s, H10 2.0 s (three SCF runs each, the
  molecule and both fragments).

:::{dropdown} Limits

Limits:

- The terminal table of a two-fragment extended-Hückel diagram stops 12 eV
  above the LUMO (H10: 1e4g and 1b1u, C10H10: 4e2g are in the HTML page
  only).
- The H10 ring has one element and no central atom: the single-centre run
  stops with
  `ERROR: could not identify a unique central atom; specify it with --center EL (single-center molecules only).`
- Whether the atoms of a molecule are put on C2' or on C2'' (B1 or B2) is
  the first complete match of its operations, not a fixed rule (dropdown
  above).
- D10d and S20 molecules are served since section 07-07 (the README gives
  their real outputs). D10d is an S-type group: its 13 classes are cut into
  column blocks only (`crystod-mol --xyz XYZ_model_D10d.xyz --element C
  --orbital s`):

```
* Reducible representation (C sites x s orbital) *
columns 1 to 7:
class:                 E    2S20    2C10  2S20^3     2C5     2S4  2C10^3
chi(perm):            20       0       0       0       0       0       0
chi(s):                1       1       1       1       1       1       1
chi(total):           20       0       0       0       0       0       0
columns 8 to 13:
class:            2S20^7   2C5^2  2S20^9      C2   10C2'   10sgd
chi(perm):             0       0       0       0       0       2
chi(s):                1       1       1       1       1       1
chi(total):            0       0       0       0       0       2

* Decomposition *
Gamma = 1(A1) + 1(B2) + 1(E1) + 1(E2) + 1(E3) + 1(E4) + 1(E5) + 1(E6) + 1(E7) + 1(E8) + 1(E9)
```

  The S20 model has no unique central atom, so its single-centre diagram
  stops (`ERROR: could not identify a unique central atom; ...`). A
  principal axis of order 19 or more stays refused (section 07-07); linear
  molecules are served in every mode since section 07-09.

:::

## 07-07. Molecules and clusters with a 7- to 18-fold axis

*Example directory: `example/07-07_axial_molecules` (testsuite section 07-07)*

Every mode of `crystod-mol` (`--symmetry`, the SALCs with `--show-matrix`,
`--align` and `--visualize`, `--axial`, `--diagram` in its three forms) runs on
a molecule whose point group is one of the 83 axial point groups that the
sections before did not serve: C_n, S_2n, C_nh, D_n, C_nv, D_nd and D_nh with a
principal axis of order n = 7, 8, 9, 11 to 18, and D4d, D6d, S8, S12, D8d,
S16, D10d, S20, D12d and S24. The tropylium cation C7H7(+) (D7h), the planar
C8H8(2-) dianion and cerocene (D8h), the C9H9(-) anion (D9h), crown S8 (D4d)
and staggered bis(benzene)chromium (D6d) are handled exactly like benzene.
With the groups of sections 07-01 to 07-06, `crystod-mol` now serves every
group C_n, S_2n, C_nh, D_n, C_nv, D_nd, D_nh with n up to 18, the five cubic
point groups and the two icosahedral point groups (129 groups), and since
section 07-09 also the linear molecules (C\*v, D\*h). The character
tables are those of `crystod-group`: the octagonal and dodecagonal point
groups of
[02-26](crystod-group-noncrystallographic.md#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm)
and the axial point groups of
[02-27](crystod-group-noncrystallographic.md#02-27-axial-point-groups-with-a-principal-axis-of-order-7-to-18---table---point-group-7--18mmm),
and the irrep and class names are their rows and columns.

```{seealso}
**Theory:** [Molecules with a 7- to 18-fold axis: exact characters and ring levels](theory-representations.md#molecules-with-a-7--to-18-fold-axis-exact-characters-and-ring-levels-crystod-mol) —
the character of a rotation and of a rotoreflection on an l shell, the
symbols ck = 2cos(2 pi k / M), and the levels of an n-membered ring with
their irreps for odd and even n.
```

| Input | Command | Output |
|---|---|---|
| XYZ file of a molecule with a 7- to 18-fold axis | `crystod-mol --symmetry --xyz XYZ_C7H7p.xyz` | the point group with its Hermann-Mauguin symbol (`D7h (Hermann-Mauguin: -14m2)`) and the classes; report `mol_sym_C7H7` |
| the same, element and shell | `crystod-mol --xyz XYZ_C7H7p.xyz --element C --orbital p` | the SALC report of section 07-01 with exact characters and the legend of the symbols ck; `mol_salc_C7H7_C_p` |
| the same, spins on the sites | `crystod-mol --xyz XYZ_Gd7_ring.xyz --element Gd --axial` | the spin configurations of section 07-05; `mol_salc_Gd7_Gd_axial` |
| the same, MO diagram | `crystod-mol --diagram --xyz XYZ_C7H7p.xyz --ao-left C7 --ao-right H7 --charge 1 -o MolOD_C7H7p_eht.html` | the extended-Hückel diagram of section 07-02 (with `--pyscf` the Hartree-Fock one) |

All structures of the example directory are constructed models (the second
line of every XYZ file says how, with the lengths used); the bond lengths are
typical values, not an optimized geometry:

| file | group | model |
|---|---|---|
| `XYZ_C7H7p.xyz` | D7h | tropylium cation C7H7(+), C-C 1.40, C-H 1.09 Å; give `--charge 1` to the diagrams |
| `XYZ_C8H8_2m.xyz` | D8h | planar cyclooctatetraene dianion C8H8(2-), C-C 1.41, C-H 1.09 Å; `--charge -2` |
| `XYZ_C9H9m.xyz` | D9h | all-cis cyclononatetraenyl anion C9H9(-), planar, C-C 1.40, C-H 1.09 Å; `--charge -1` |
| `XYZ_S8.xyz` | D4d | crown cyclo-octasulfur, S-S 2.05 Å, S-S-S 108°; the four upper atoms first |
| `XYZ_C18_polyyne.xyz` | D9h | cyclo[18]carbon with alternating bonds 1.20 / 1.38 Å; D9h with `--tolerance 0.01` (below) |
| `XYZ_C18_cumulene.xyz` | D18h | cyclo[18]carbon with equal bonds 1.28 Å |
| `XYZ_Ce_C8H8_2.xyz` | D8h | cerocene Ce(C8H8)2, eclipsed rings, metal-ring-centroid 1.95 Å; the extended-Hückel parameter table has Ce but not U, so cerocene stands in for uranocene |
| `XYZ_Cr_C6H6_2_staggered.xyz` | D6d | bis(benzene)chromium with staggered rings, metal-ring-centroid 1.61 Å; the real molecule is eclipsed (D6h) |
| `XYZ_Gd7_ring.xyz`, `XYZ_Gd8_antiprism.xyz` | D7h, D4d | a regular Gd7 heptagon and a Gd8 square antiprism, Gd-Gd 3.6 Å (for `--axial`) |
| `XYZ_model_C7.xyz`, `XYZ_model_C7h.xyz`, `XYZ_model_C7v.xyz`, `XYZ_model_D7.xyz`, `XYZ_model_D7d.xyz`, `XYZ_model_S14.xyz` | C7, C7h, C7v, D7, D7d, S14 | a C7 ring with H atoms or a second ring (the XYZ files give the recipes) |
| `XYZ_model_D17h.xyz` | D17h | a regular 17-gon of C atoms (the long legend and the column blocks) |
| `XYZ_model_D19h.xyz` | D19h | a 19-fold axis: refused (below) |
| `XYZ_CO2.xyz` | D\*h | a linear molecule, served since section 07-09 ([07-09](#07-09-linear-molecules-cv-and-dh)) |

```bash
crystod-mol --xyz XYZ_C7H7p.xyz --element C --orbital p
```

```
* Point group *
D7h (Hermann-Mauguin: -14m2)

* Target sites (C, 7 sites; center-of-mass frame) *
C1: ( 1.613335, -0.000000,  0.000000)
C2: ( 1.005898,  1.261356,  0.000000)
...

* Reducible representation (C sites x p orbital) *
class:                E    2C7  2C7^2  2C7^3   7C2'    sgh    2S7  2S7^5  2S7^3   7sgv
chi(perm):            7      0      0      0      1      7      0      0      0      1
chi(p):               3   1+c1   1+c2   1+c3     -1      1   c1-1   c2-1   c3-1      1
chi(total):          21      0      0      0     -1      7      0      0      0      1
c1 = 2cos(2pi/7) = 1.24698, c2 = 2cos(4pi/7) = -0.44504, c3 = 2cos(6pi/7) = -1.80194

* Decomposition *
Gamma = 1(A1') + 1(A2') + 2(E1') + 2(E2') + 2(E3') + 1(A2'') + 1(E1'') + 1(E2'') + 1(E3'')

* SALCs (orbital axes = input Cartesian axes) *
...
A2'': [pz(C1) + pz(C2) + pz(C3) + pz(C4) + pz(C5) + pz(C6) + pz(C7)]
E1'': [0.802 pz(C1) - 0.802 pz(C3) - 1.000 pz(C4) - 0.445 pz(C5) + 0.445 pz(C6) + 1.000 pz(C7), 0.623 pz(C1) + 1.000 pz(C2) + 0.623 pz(C3) - 0.223 pz(C4) - 0.901 pz(C5) - 0.901 pz(C6) - 0.223 pz(C7)]
...
```

How to read the output:

- `* Point group *`: the Schoenflies symbol of the detected group and the
  Hermann-Mauguin symbol of the `crystod-group` table (`-14m2` for D7h,
  `8/mmm` for D8h, `-82m` for D4d, `-122m` for D6d).
- The characters are exact. A value that is not an integer is a sum over
  the symbols of the Character Table of the same group in `crystod-group`:
  `sqrt(2)`, `sqrt(3)`, `tau` and `ck = 2cos(2 pi k / M)`; the line under the
  table gives the value of every `ck` that occurs. A rotation by
  theta = 2pi/7 (C7) has chi(p) = 1 + 2 cos theta = `1+c1`, the
  rotoreflection S7 = sgh C7 has chi(p) = 2 cos theta - 1 = `c1-1`.
- The seven ring pz orbitals (the pi system) span A2'' + E1'' + E2'' + E3'',
  one level for every k = 0, 1, 2, 3 of the Hückel ring (theory
  subsection); the 14 in-plane p orbitals give the rest.
- `chi(perm)` = 1 on `7C2'` and `7sgv`: every C atom lies on one twofold
  axis and in one vertical mirror.
- Every decomposition is the one of the reduction formula with the
  numerical characters; for the octagonal and dodecagonal point groups it is
  also the one `crystod-group --decompose --point-group PG --characters ...`
  gives for the printed `chi(total)` (`--decompose` does not serve the other
  axial groups).

:::{dropdown} The kinds of groups (`--symmetry`) and the map to the tables

The Schoenflies name of the symmetry finder is mapped onto the
Hermann-Mauguin key of the `crystod-group` table (`crystod.mol.schoenflies_to_hm`);
`S14` and `C7i` both give `-7` (likewise for n = 9, 11, 13, 15, 17), as `S10`
and `C5i` give `-5`. `--symmetry` of the model files, one group of each kind
with a sevenfold axis:

```
* Point group *
C7 (Hermann-Mauguin: 7)

* Symmetry operations (7) *
E, 2C7, 2C7^2, 2C7^3
```

and in the same way `C7h (Hermann-Mauguin: -14)` with
`E, 2C7, 2C7^2, 2C7^3, sgh, 2S7, 2S7^5, 2S7^3` (14 operations),
`C7v (Hermann-Mauguin: 7m)` with `E, 2C7, 2C7^2, 2C7^3, 7sgv` (14),
`D7 (Hermann-Mauguin: 72)` with `E, 2C7, 2C7^2, 2C7^3, 7C2'` (14),
`D7d (Hermann-Mauguin: -7m)` with
`E, 2C7, 2C7^2, 2C7^3, 7C2', i, 2S14, 2S14^3, 2S14^5, 7sgd` (28),
`S14 (Hermann-Mauguin: -7)` with `E, 2C7, 2C7^2, 2C7^3, i, 2S14, 2S14^3, 2S14^5`
(14) and `D7h (Hermann-Mauguin: -14m2)` (C7H7(+), above). As in
`crystod-group`, the groups C_n, C_nh and S_2n have complex one-dimensional
irreps whose table rows (and class columns such as `2C7`) are
complex-conjugate pairs printed as one. A list of classes longer than 100
columns is wrapped at `, `:

```
* Point group *
D18h (Hermann-Mauguin: 18/mmm)

* Symmetry operations (72) *
E, 2C18, 2C9, 2C6, 2C9^2, 2C18^5, 2C3, 2C18^7, 2C9^4, C2, 9C2', 9C2'', i, 2S18, 2S9, 2S6, 2S9^7,
2S18^5, 2S3, 2S18^7, 2S9^5, sgh, 9sgv, 9sgd
```

(the cumulene model of cyclo[18]carbon). The polyyne model has alternating
bonds 1.20 / 1.38 Å on one circle; its atoms lie 0.05 Å from the regular
18-gon, so at the default `--tolerance 0.3` it is analyzed as D18h (its
symmetrized geometry), and with `--tolerance 0.01` as
`D9h (Hermann-Mauguin: -18m2)` with
`E, 2C9, 2C9^2, 2C3, 2C9^4, 9C2', sgh, 2S9, 2S9^7, 2S3, 2S9^5, 9sgv` (36).

:::

:::{dropdown} Exact characters and the legend of the symbols

For the 83 groups every value of the rows `chi(perm)`, `chi(s|p|d|f|axial)`
and `chi(total)` is an integer or a sum over the symbols of the
`crystod-group` table of the group (`crystod-group --table --pg -14m2` for
D7h). The sum is built exactly from the rotation angle of the class, every
2cos of a multiple of 2pi/M is replaced by its symbol, and a sum whose value
is an integer is printed as that integer. The positive terms come first,
then the negative ones, each in the order integer, `tau`, `sqrt(2)`,
`sqrt(3)`, `c1`, `c2`, ... (`1+c1`, `c1-1`, `c2-1-c1`, `1-sqrt(2)`,
`2-sqrt(3)`). The p shell of the C18 polyyne in D9h (`--tolerance 0.01
--element C --orbital p`) shows both rules: `c3 = 2cos(6pi/9) = -1` is an
integer, so the class `2C3` has chi(p) = `0` and `2S3` has `-2`, and the
legend lists c1, c2 and c4 only:

```
* Reducible representation (C sites x p orbital) *
class:                E    2C9  2C9^2    2C3  2C9^4   9C2'    sgh    2S9  2S9^7    2S3  2S9^5   9sgv
chi(perm):           18      0      0      0      0      0     18      0      0      0      0      0
chi(p):               3   1+c1   1+c2      0   1+c4     -1      1   c1-1   c2-1     -2   c4-1      1
chi(total):          54      0      0      0      0      0     18      0      0      0      0      0
c1 = 2cos(2pi/9) = 1.53209, c2 = 2cos(4pi/9) = 0.34730, c4 = 2cos(8pi/9) = -1.87939

* Decomposition *
Gamma = 2(A1') + 2(A2') + 4(E1') + 4(E2') + 4(E3') + 4(E4') + 1(A1'') + 1(A2'') + 2(E1'') + 2(E2'') + 2(E3'') + 2(E4'')
```

The eightfold and twelvefold groups have `sqrt(2)` and `sqrt(3)` instead
(C8H8(2-), `--element C --orbital p`: chi(p) of `2C8` is `1+sqrt(2)`, of
`2S8` `sqrt(2)-1`). Every printed text is checked against the trace of the
representation matrix (internal error above 1e-6). The 46 groups of
sections 07-01 to 07-06 keep their display.

:::

:::{dropdown} Tables wider than 100 columns: parts and column blocks

A class table whose line would be longer than 100 columns is cut as the
`crystod-group` table is. A group with proper and improper classes is
printed in two parts, `proper classes:` and `improper classes:` (D8h, the
C8H8(2-) run, as D10h in section 07-06); a part that is still too wide is cut
into blocks of consecutive columns with the sub-headings of `crystod-group`,
each block with its own column width. The f shell of the D17h model
(`crystod-mol --xyz XYZ_model_D17h.xyz --element C --orbital f`):

```
* Reducible representation (C sites x f orbital) *
proper classes, columns 1 to 5:
class:                     E        2C17      2C17^2      2C17^3      2C17^4
chi(perm):                17           0           0           0           0
chi(f):                    7  1+c1+c2+c3  1+c2+c4+c6  1+c3+c6+c8  1+c4+c5+c8
chi(total):              119           0           0           0           0
proper classes, columns 6 to 10:
class:                2C17^5      2C17^6      2C17^7      2C17^8       17C2'
chi(perm):                 0           0           0           0           1
chi(f):           1+c2+c5+c7  1+c1+c5+c6  1+c3+c4+c7  1+c1+c7+c8          -1
chi(total):                0           0           0           0          -1
improper classes, columns 1 to 5:
class:                   sgh        2S17     2S17^15      2S17^3     2S17^13
chi(perm):                17           0           0           0           0
chi(f):                    1  c1+c3-1-c2  c2+c6-1-c4  c3+c8-1-c6  c4+c5-1-c8
chi(total):               17           0           0           0           0
improper classes, columns 6 to 10:
class:                2S17^5     2S17^11      2S17^7      2S17^9       17sgv
chi(perm):                 0           0           0           0           1
chi(f):           c2+c5-1-c7  c1+c6-1-c5  c4+c7-1-c3  c7+c8-1-c1           1
chi(total):                0           0           0           0           1
c1 = 2cos(2pi/17) = 1.86494, c2 = 2cos(4pi/17) = 1.47802, c3 = 2cos(6pi/17) = 0.89148,
c4 = 2cos(8pi/17) = 0.18454, c5 = 2cos(10pi/17) = -0.54733, c6 = 2cos(12pi/17) = -1.20527,
c7 = 2cos(14pi/17) = -1.70043, c8 = 2cos(16pi/17) = -1.96595
```

The legend follows the last block and wraps like the legend of
`crystod-group`. The S-type groups (S8, D4d, S12, D6d, S16, D8d, ...)
interleave proper and improper classes in their table and are cut into
column blocks only: the Cr d shell of staggered Cr(C6H6)2 (D6d, 9 classes)
is printed as `columns 1 to 5:` and `columns 6 to 9:`.

:::

:::{dropdown} B1 or B2: which twofold axes hold the atoms

As in section 07-06 (dropdown "B1 or B2"), the groups with two classes of
twofold axes perpendicular to the principal axis (C2' and C2'') or of
vertical mirrors (sgv and sgd) have two assignments of the molecule's
operations onto the table, which exchange B1 and B2 and leave every other
irrep unchanged. `crystod-mol` takes the first complete match; the
`chi(perm)` row says which set holds the atoms. The C8H8(2-) ring has its
atoms on C2' (`chi(perm)` = 2 on `4C2'` and `4sgv`), and its alternating pz
combination is B2u; crown S8 (D4d) has its atoms in the `4sgd` planes.

:::

:::{dropdown} Spins on the Gd7 ring (`--axial`)

```bash
crystod-mol --xyz XYZ_Gd7_ring.xyz --element Gd --axial
```

```
* Reducible representation (Gd sites x axial vector) *
class:                E    2C7  2C7^2  2C7^3   7C2'    sgh    2S7  2S7^5  2S7^3   7sgv
chi(perm):            7      0      0      0      1      7      0      0      0      1
chi(axial):           3   1+c1   1+c2   1+c3     -1     -1   1-c1   1-c2   1-c3     -1
chi(total):          21      0      0      0     -1     -7      0      0      0     -1
c1 = 2cos(2pi/7) = 1.24698, c2 = 2cos(4pi/7) = -0.44504, c3 = 2cos(6pi/7) = -1.80194

* Decomposition *
Gamma = 1(A2') + 1(E1') + 1(E2') + 1(E3') + 1(A1'') + 1(A2'') + 2(E1'') + 2(E2'') + 2(E3'')
...
* SALCs (axial-vector axes = input Cartesian axes) *
A2': [Rz(Gd1) + Rz(Gd2) + Rz(Gd3) + Rz(Gd4) + Rz(Gd5) + Rz(Gd6) + Rz(Gd7)]
...
```

The 21 spin components split into 9 irreps. A2' is the ferromagnetic
arrangement along the sevenfold axis (degree 0), A1'' the radial one (every
spin along its position vector) and A2'' the tangential one (vortex,
$\mathbf e_z \times \mathbf r$), both of degree 1. The axial vector has the
characters of the p shell times det(R): `1-c1` on `2S7` where the p shell has
`c1-1`. The Gd8 square antiprism (D4d) gives
`1(A1) + 2(A2) + 2(B1) + 1(B2) + 3(E1) + 3(E2) + 3(E3)`.

:::

### MO diagrams of the axial molecules

The diagrams of section 07-02 run unchanged; the HTML pages of the commands
below are written into the example directory under the names given by `-o`
(the repository does not track them). The three ions take the split by
formula and their charge; crown S8 has one element and no central atom and
is split by atom order into S4 | S4 (the four upper and the four lower
atoms, a split whose fragment columns have no chemical meaning, while the MO
levels and their irreps do not depend on it); cerocene and Cr(C6H6)2 have a
central atom; the C18 polyyne is split into C9 | C9 (one atom of every short
bond, then their partners):

```bash
crystod-mol --diagram --xyz XYZ_C7H7p.xyz --ao-left C7 --ao-right H7 --charge 1 -o MolOD_C7H7p_eht.html
crystod-mol --diagram --xyz XYZ_C7H7p.xyz --pyscf --ao-left C7 --ao-right H7 --charge 1 -o MolOD_C7H7p_pyscf.html
crystod-mol --diagram --xyz XYZ_C8H8_2m.xyz --ao-left C8 --ao-right H8 --charge -2 -o MolOD_C8H8_2m_eht.html
crystod-mol --diagram --xyz XYZ_C8H8_2m.xyz --pyscf --ao-left C8 --ao-right H8 --charge -2 -o MolOD_C8H8_2m_pyscf.html
crystod-mol --diagram --xyz XYZ_C9H9m.xyz --ao-left C9 --ao-right H9 --charge -1 -o MolOD_C9H9m_eht.html
crystod-mol --diagram --xyz XYZ_C9H9m.xyz --pyscf --ao-left C9 --ao-right H9 --charge -1 -o MolOD_C9H9m_pyscf.html
crystod-mol --diagram --xyz XYZ_S8.xyz --ao-left S4 --ao-right S4 -o MolOD_S8_eht.html
crystod-mol --diagram --xyz XYZ_S8.xyz --pyscf --ao-left S4 --ao-right S4 -o MolOD_S8_pyscf.html
crystod-mol --diagram --xyz XYZ_Ce_C8H8_2.xyz -o MolOD_Ce_C8H8_2_eht.html
crystod-mol --diagram --xyz XYZ_Cr_C6H6_2_staggered.xyz -o MolOD_Cr_C6H6_2_staggered_eht.html
crystod-mol --diagram --xyz XYZ_Cr_C6H6_2_staggered.xyz --pyscf -o MolOD_Cr_C6H6_2_staggered_pyscf.html
crystod-mol --diagram --xyz XYZ_C18_polyyne.xyz --tolerance 0.01 --ao-left C9 --ao-right C9 -o MolOD_C18_polyyne_eht.html
```

The extended-Hückel diagram of the tropylium cation (the end of the terminal
output of the first command):

```
* Molecular orbitals (extended Hueckel, Wolfsberg-Helmholz K = 1.75) *
     MO     E (eV)  occ  composition
1e3'' x2      -5.48    0  100% C7 1e3''
1e2'' x2      -9.89    0  100% C7 1e2''
1e1'' x2     -13.27    4  100% C7 1e1''
3e2' x2     -13.51    4  64% C7 3e2', 29% H7 1e2', 6% C7 2e2'
3e3' x2     -13.85    4  43% C7 3e3', 42% C7 2e3', 14% H7 1e3'
  1a2''     -14.46    2  100% C7 1a2''
...

* Electron filling (34 valence electrons) *
(2a1')^2 (2e1')^4 (2e2')^4 (2e3')^4 (3a1')^2 (3e1')^4 (1a2'')^2 (3e3')^4 (3e2')^4 (1e1'')^4
HOMO = 1e1'' (-13.27 eV), LUMO = 1e2'' (-9.89 eV), gap = 3.38 eV
```

```{raw} html
<iframe src="_static/embed/MolOD_C7H7p_eht.html" width="100%" height="600" data-narrow-height="980" data-narrow-width="720" loading="lazy" style="border:1px solid #8884; border-radius:8px; background:#fff;"></iframe>
<p style="margin-top:0.3em"><a href="_static/embed/MolOD_C7H7p_eht.html" target="_blank">Open the C7H7(+) (D7h) MO diagram full-screen</a></p>
```

The frontier levels of both methods (distinct levels, degenerate partners
counted once; energies in eV; extended Hückel = EHT, PySCF = RHF/def2-SVP of
`--pyscf`; levels above the end of a terminal table are read from the HTML
page):

| molecule (group) | method | HOMO-3, HOMO-2, HOMO-1, HOMO | LUMO, LUMO+1, LUMO+2, LUMO+3 |
|---|---|---|---|
| C7H7(+) (D7h) | EHT | 1a2'' -14.46, 3e3' -13.85, 3e2' -13.51, **1e1'' -13.27** | **1e2'' -9.89**, 1e3'' -5.48, 4e1' 3.26, 4e2' 6.41 |
| | PySCF | 3e3' -20.70, 3e2' -19.27, 1a2'' -18.99, **1e1'' -15.53** | **1e2'' -4.26**, 4a1' 0.09, 4e1' 1.22, 4e2' 2.66 |
| C8H8(2-) (D8h) | EHT | 3e2g -13.97, 1e1g -13.53, 3e3u -13.36, **1e2u -11.01** | **1e3g -7.07**, 1b2u -4.68, 4e1u 3.38, 4e2g 4.01 |
| | PySCF | 1a2u -3.16, 3e3u -3.08, 1e1g -1.14, **1e2u 4.29** | **4a1g 12.95**, 4e1u 13.72, 4e2g 14.93, 1e3g 15.09 |
| C9H9(-) (D9h) | EHT | 3e4' -13.84, 1e1'' -13.74, 3e3' -13.20, **1e2'' -11.75** | **1e3'' -8.37**, 1e4'' -5.00, 4e2' 3.08, 4e1' 3.61 |
| | PySCF | 1a2'' -8.54, 3e3' -8.01, 1e1'' -6.88, **1e2'' -2.13** | **1e3'' 7.87**, 4a1' 8.36, 4e1' 9.16, 4e2' 10.38 |
| S8 (D4d) | EHT | 8e2 -12.52, 8e1 -12.39, 8e3 -11.78, **7a1 -11.62** | **2a2 -2.81**, 9e1 -1.53, 9e3 -0.38, 9e2 -0.21 |
| | PySCF | 8e1 -11.06, 8e2 -10.81, 8e3 -10.33, **7a1 -10.24** | **9e3 1.80**, 7b2 1.92, 2a2 3.31, 9e2 3.45 |
| Ce(C8H8)2 (D8h) | EHT | 3e3u -13.33, 3e3g -13.32, 4e2u -11.33, **4e3u -11.28** | **9a2u -11.28**, 9e1u -11.27, 6e2g -11.13, 5e2u -10.85 |
| Cr(C6H6)2 staggered (D6d) | EHT | 4e5 -13.20, 6e1 -13.11, 4e2 -11.56, **8a1 -10.62** | **4e4 -8.09**, 5e5 -7.64, 5e2 -6.91, 4e3 -4.79 |
| | PySCF | 6e1 -10.67, 8a1 -9.91, 4e5 -9.85, **4e2 -6.61** | **9a1 2.68**, 4e4 3.71, 7e1 5.46, 7b2 5.56 |
| C18 polyyne (D9h) | EHT | 1e3'' -13.24, 5e3' -13.13, 1e4'' -12.04, **5e4' -11.87** | **2e4'' -9.52**, 6e4' -9.35, 2e3'' -7.24, 6e3' -7.23 |

How to read the diagrams:

- **The three rings.** Both methods give the ladder of the Hückel ring
  (theory subsection), the levels 98-100% of the Cn fragment: C7H7(+)
  a2'' < e1'' < e2'' < e3'' (EHT -14.46, -13.27, -9.89, -5.48 eV; PySCF
  -18.99, -15.53, -4.26, 2.87 eV), C8H8(2-) a2u < e1g < e2u < e3g < b2u (EHT
  -14.38, -13.53, -11.01, -7.07, -4.68 eV; PySCF -3.16, -1.14, 4.29, 15.09,
  19.80 eV) and C9H9(-) a2'' < e1'' < e2'' < e3'' < e4'' (EHT -14.40, -13.74,
  -11.75, -8.37, -5.00 eV; PySCF -8.54, -6.88, -2.13, 7.87, 14.00 eV). Six,
  ten and ten pi electrons fill the lowest two, three and three of them: the
  HOMO is 1e1'', 1e2u and 1e2'' in both methods. The extended-Hückel LUMO is
  the next pi level in all three; Hartree-Fock puts it there for C7H7(+) and
  C9H9(-), while for C8H8(2-) the levels 4a1g, 4e1u and 4e2g (mostly H8) lie
  below 1e3g. The sigma levels lie between the pi levels differently in the
  two methods (C7H7(+): EHT 1a2'' below 3e3' and 3e2', PySCF above them).
- **The anions in Hartree-Fock.** The dianion is not bound: the HOMO 1e2u of
  C8H8(2-) lies at +4.29 eV and all its pi levels lie above -3.2 eV (def2-SVP
  has no diffuse functions and keeps the two extra electrons on the ring).
  The HOMO 1e2'' of C9H9(-) lies at -2.13 eV.
- **S8.** The two methods agree on the HOMO 7a1 and on 8e3 below it, and
  exchange 8e1 and 8e2; the LUMO is 2a2 in extended Hückel and 9e3 in
  Hartree-Fock.
- **Cerocene (EHT).** The Ce 4f levels 9e1u, 9a2u and 4e3u lie at -11.27 to
  -11.28 eV, so the HOMO 4e3u and the LUMO 9a2u are degenerate (gap 0.00 eV);
  the filling puts eight electrons into the 4f-type levels 4e2u and 4e3u and
  leaves the ring levels 6e2g and 5e2u (87-97% SALC) empty. The Ce f shell
  spans A2u + E1u + E2u + E3u, as the SALC run of the README gives. The
  semi-quantitative extended-Hückel model does not decide the ground state of
  this molecule.
- **Cr(C6H6)2, staggered.** The Cr d shell spans A1 + E2 + E5 in D6d. The
  extended-Hückel HOMO is 8a1 (94% Cr 3d) above 4e2 (65% Cr 3d), with the
  ring level 4e4 as the LUMO; Hartree-Fock (all-electron def2-SVP) puts 4e2
  (51% Cr, 37% rings) on top, 8a1 below 4e5, and an a1 level of 93% Cr
  (9a1) as the LUMO.
- **C18 polyyne (EHT).** The 18 out-of-plane pz orbitals give the ladder
  1a2'' < 1e1'' < ... < 1e4'' < 2e4'' < ... < 2e1'' < 1a1'', and 18 electrons
  fill it up to 1e4''; among the in-plane levels the frontier pair is 5e4'
  (HOMO) and 6e4' (LUMO+1), so both frontier gaps lie between two e4
  levels.
- Wall time of each diagram (Apple M3 Ultra; extended Hückel one at a time,
  PySCF two at a time with 8 OpenMP threads each): extended Hückel 3 to 4 s
  each; PySCF C7H7(+) 12 s, C8H8(2-) 4 s, C9H9(-) 42 s, S8 4 s, Cr(C6H6)2
  75 s (three SCF runs each, the molecule and both fragments).

:::{dropdown} Limits and the refused groups

Limits:

- The terminal table of a two-fragment extended-Hückel diagram stops 12 eV
  above the LUMO (C7H7(+): 4e1' and the levels above it are in the HTML page
  only).
- The C18 polyyne is D9h only with `--tolerance 0.01`; at the default 0.3 it
  is analyzed as D18h.
- A molecule without a unique central atom needs `--ao-left` / `--ao-right`
  for its diagram (the S20 model of section 07-06 stops with
  `ERROR: could not identify a unique central atom; specify it with --center EL (single-center molecules only).`).
- Whether the atoms of a molecule are put on C2' or on C2'' (B1 or B2) is
  the first complete match of its operations, not a fixed rule (dropdown
  above).
- A principal axis of order 19 or more is refused by the SALC analysis
  (also with `--align`, `--visualize` and `--axial`) and by the
  single-center extended-Hückel diagram, with one sentence that names the
  supported groups
  (`crystod-mol --xyz XYZ_model_D19h.xyz --element C --orbital s`):

```
* Point group *
D19h (non-crystallographic point group)
ERROR: the SALC analysis supports the point groups C_n, S_2n, C_nh, D_n, C_nv, D_nd, D_nh with n up to 18, the five cubic point groups and the two icosahedral point groups; this molecule's group is D19h.
```

  The MO diagram says `ERROR: the MO diagram supports ...`.
  The two-fragment extended-Hückel diagram (`--ao-left` / `--ao-right`) and
  the PySCF diagram are not refused: as before section 07-07 the
  extended-Hückel table numbers the levels of the D19h model in energy order
  without irrep labels, and its PySCF page says
  `No character table for D19h in crystod-mol: the levels are numbered in energy order, without irrep labels.`
  Linear molecules (`XYZ_CO2.xyz`, D\*h) are served in every mode since
  section 07-09.
- The magnetic point groups of the spin configurations of these clusters
  are printed by `--axial --magnetic` (section 07-10, the Gd7 ring and the
  Gd8 antiprism); their vibrations are classified by
  `crystod-mol --vibration` (section 07-08).

:::

## 07-08. Molecular vibrations: irreps and IR / Raman activity

*Example directory: `example/07-08_molecular_vibrations` (testsuite section 07-08; it
holds its own copies of the molecule files)*

`crystod-mol --vibration` puts a displacement on every atom of the molecule
and classifies the 3N Cartesian displacements by the point group: their
characters, the split into translations, rotations and the 3N - 6
vibrations, the irreps of the vibrations with their infrared (IR) and Raman
activity, the contribution of every set of symmetry-equivalent atoms, and
the symmetry coordinates, displacement patterns of every vibrational irrep
without a translation or a rotation of the molecule. It is the molecular
counterpart of `crystod-phonon --vibration --qpoint GM`
([04-08](crystod-phonon.md#spectroscopic-activity-at-γ)), which does the same
for the Γ phonons of a crystal, and it serves the same point groups as
the SALC mode: the 129 finite groups of sections 07-01 to 07-07 and the
linear groups C\*v and D\*h, whose molecules have two rotations and
3N - 5 vibrations (section 07-09). No force constants are computed:
the irreps, activities and symmetry coordinates follow from the geometry
alone, and no frequency is computed.

```{seealso}
**Theory:** [Molecular vibrations: selection rules and symmetry coordinates](theory-representations.md#molecular-vibrations-selection-rules-and-symmetry-coordinates-crystod-mol) —
the characters of the displacement representation, the IR and Raman rules,
the Eckart conditions and the relation to `crystod-phonon --vibration`.
```

| Input | Command | Output |
|---|---|---|
| XYZ file of a molecule | `crystod-mol --vibration --xyz XYZ_NH3.xyz` | the six character rows, Gamma(total/trans/rot/vib), the activity of every vibrational irrep, the orbit breakdown and the symmetry coordinates; report `mol_vib_H3N` |
| the same in the standard frame | `crystod-mol --vibration --xyz XYZ_NH3.xyz --align` | the coordinates and the symmetry coordinates on the axes of the character table |
| the same with the viewer | `crystod-mol --vibration --xyz XYZ_NH3.xyz --visualize` | also `SALC_XYZ_NH3_vibration.html`: a ball-and-stick molecule (3Dmol.js) that vibrates in the symmetry coordinate chosen on a level diagram or in the table of modes |

The molecules of the example directory (copies of the files of sections
07-01, 07-02, 07-04 and 07-07) and what `--vibration` prints for them:

| file | group | Gamma(vib) | frequencies: IR, Raman, silent |
|---|---|---|---|
| `XYZ_H2O.xyz` | C2v | 2 A1 + B1 | 3: 3, 3, 0 |
| `XYZ_NH3.xyz` | C3v | 2 A1 + 2 E | 4: 4, 4, 0 |
| `XYZ_CH4.xyz` | Td | A1 + E + 2 T2 | 4: 2, 4, 0 |
| `XYZ_SF6.xyz` | Oh | A1g + Eg + T2g + 2 T1u + T2u | 6: 2, 3, 1 |
| `XYZ_C6H6.xyz` | D6h | 2 A1g + A2g + 2 B1g + E1g + 4 E2g + A2u + 2 B1u + 2 B2u + 3 E1u + 2 E2u | 20: 4, 7, 9 |
| `XYZ_ferrocene_eclipsed.xyz` | D5h | 4 A1' + A2' + 6 E1' + 6 E2' + 2 A1'' + 4 A2'' + 5 E1'' + 6 E2'' | 34: 10, 15, 9 |
| `XYZ_ferrocene_staggered.xyz` | D5d | 4 A1g + A2g + 5 E1g + 6 E2g + 2 A1u + 4 A2u + 6 E1u + 6 E2u | 34: 10, 15, 9 |
| `XYZ_C60.xyz` | Ih | 2 Ag + 3 T1g + 4 T2g + 6 Gg + 8 Hg + Au + 4 T1u + 5 T2u + 6 Gu + 7 Hu | 46: 4, 10, 32 |
| `XYZ_C7H7p.xyz` | D7h | 2 A1' + A2' + 3 E1' + 4 E2' + 4 E3' + A2'' + E1'' + 2 E2'' + 2 E3'' | 20: 4, 7, 9 |
| `XYZ_S8.xyz` | D4d | 2 A1 + B1 + B2 + 2 E1 + 3 E2 + 2 E3 | 11: 3, 7, 1 |
| `XYZ_CO2.xyz` | D\*h | Sigma_g+ + Sigma_u+ + Pi_u (3N - 5 = 4 vibrations) | 3: 2, 1, 0 |

A frequency that is both IR and Raman active is counted in both columns
(H2O, NH3, CH4: every frequency of C2v and C3v is both). No XYZ file of the
examples has the group T, Th or O; the testsuite checks these groups, like
every other served group, on model molecules.

```bash
crystod-mol --vibration --xyz XYZ_NH3.xyz
```

```
* Molecule *
XYZ_NH3.xyz (NH3, 4 atoms)

* Point group *
C3v (Hermann-Mauguin: 3m)

* Target sites (all atoms, 4 sites; center-of-mass frame) *
N1: (-0.000000, -0.000003,  0.064423)
H1: ( 0.807734,  0.466331, -0.298390)
H2: (-0.807709,  0.466374, -0.298391)
H3: (-0.000025, -0.932662, -0.298459)

* Reducible representation (all atoms x polar vector) *
class:               E   2C3  3sgv
chi(perm):           4     1     2
chi(polar):          3     0     1
chi(total):         12     0     2
chi(trans):          3     0     1
chi(rot):            3     0    -1
chi(vib):            6     0     2

* Decomposition *
Gamma(total) = 3(A1) + 1(A2) + 4(E)
Gamma(trans) = 1(A1) + 1(E)
Gamma(rot)   = 1(A2) + 1(E)
Gamma(vib)   = 2(A1) + 2(E)

* Vibrational activity *
IR active irreps:    A1, E
Raman active irreps: A1, E
A1 x2 (IR+Raman)
E x2 (IR+Raman)
6 vibrations (3N - 6) at 4 frequencies: 4 IR active, 4 Raman active, 0 silent

* Orbit breakdown *
  orbit N1 (1 atom): 1(A1) + 1(E)
  orbit H1-H3 (3 atoms): 2(A1) + 1(A2) + 3(E)
  sum over the orbits: 3(A1) + 1(A2) + 4(E) (equals Gamma(total))

* Symmetry coordinates (axes = input Cartesian axes; no translation, no rotation) *
A1: [0.216 z(N1) - 0.171 x(H1) - 0.099 y(H1) - 1.000 z(H1) + 0.171 x(H2) - 0.099 y(H2) - 1.000 z(H2) + 0.198 y(H3) - 1.000 z(H3)], [0.035 z(N1) + 0.866 x(H1) + 0.500 y(H1) - 0.163 z(H1) - 0.866 x(H2) + 0.500 y(H2) - 0.163 z(H2) - 1.000 y(H3) - 0.163 z(H3)]
E: [0.120 x(N1) - 0.331 x(H1) + 0.386 y(H1) + 0.373 z(H1) - 0.331 x(H2) - 0.386 y(H2) - 0.373 z(H2) - 1.000 x(H3), 0.154 y(N1) + 0.497 x(H1) - 1.000 y(H1) + 0.277 z(H1) - 0.497 x(H2) - 1.000 y(H2) + 0.277 z(H2) - 0.139 y(H3) - 0.555 z(H3)], [0.111 x(N1) - 1.000 x(H1) - 0.841 y(H1) + 0.347 z(H1) - 1.000 x(H2) + 0.841 y(H2) - 0.347 z(H2) + 0.456 x(H3), 0.075 y(N1) - 0.566 x(H1) - 0.020 y(H1) + 0.135 z(H1) + 0.566 x(H2) - 0.020 y(H2) + 0.135 z(H2) - 1.000 y(H3) - 0.270 z(H3)]


* Output files *
  Report written to: mol_vib_H3N (this output)
```

How to read the output:

- `* Target sites *`: all atoms, labelled by element and running number in
  the file (`N1`, `H1`, ...), in the centre-of-mass frame of the input axes
  (with `--align` the standard point-group frame), exactly as in the SALC
  mode.
- `* Reducible representation *`: `chi(perm)` is the number of atoms an
  operation leaves in place, `chi(polar)` the character tr(R) of the polar
  vector (x, y, z), `chi(total) = chi(perm) x chi(polar)` the character of
  the 3N displacements. `chi(trans)` is the polar vector again (the three
  translations), `chi(rot)` the axial vector det(R) tr(R) (the three
  rotations), and `chi(vib) = chi(total) - chi(trans) - chi(rot)`. The class
  line, the column widths, the exact texts with their legend and the cutting
  of tables wider than 100 columns are those of the SALC mode; all seven
  lines are cut in the same blocks.
- `* Decomposition *`: the four representations reduced with the character
  table of `crystod-group`; `Gamma(vib)` has dimension 3N - 6.
- `* Vibrational activity *`: the first two lines list every irrep of the
  group that occurs in the polar vector (IR) and in its symmetric square (the
  polarizability, Raman), in the row order of the table, also those that no
  vibration has (A2 of NH3 is in neither list). Then one line per irrep of
  `Gamma(vib)` with its multiplicity and activity (`IR`, `Raman`,
  `IR+Raman` or `silent`, the words of `crystod-phonon --vibration`), and the
  summary: 6 vibrations at 4 distinct frequencies (two A1 and two doubly
  degenerate E), of which a frequency that is IR and Raman active counts in
  both numbers. In a group with the inversion no irrep is both.
- `* Orbit breakdown *`: one line per set of symmetry-equivalent atoms, in
  the order of their first atom: the irreps of the 3 x (number of atoms)
  displacements of that set (`H1-H3` for consecutive labels of one element,
  otherwise the labels separated by commas; long lines are wrapped at 100
  columns with a four-space continuation). The lines add up to
  `Gamma(total)`. An atom on every symmetry element (N of NH3, Fe of
  ferrocene, S of SF6) gives the irreps of the polar vector.
- `* Symmetry coordinates *`: for every vibrational irrep, in table order,
  displacement patterns in the SALC line format of the `--orbital p` mode
  with the components `x(H1)`, `y(H1)`, `z(H1)`: one bracket per occurrence
  of the irrep (A1 occurs twice, so it has two brackets) and in each bracket
  one pattern per partner of the irrep (two for E). Every pattern has no
  translation and no rotation: it satisfies the Eckart conditions with the
  atomic masses (theory subsection), which is why N moves together with the
  H atoms. The patterns of an irrep span exactly its vibrational part.
- The split of a repeated irrep into its occurrences is not fixed by
  symmetry. `crystod-mol` makes it with a model force field (springs
  between all pairs of atoms, see the theory subsection) and lists the
  occurrences in the order of its eigenvalues; this is a reproducible
  choice, not a frequency calculation, and the true normal modes of A1 are
  combinations of the two A1 brackets. When the model leaves two
  occurrences (nearly) degenerate, as for weakly coupled equivalent
  fragments, they are separated by further models and last by a generic
  operator that commutes with the group (theory subsection). The models and
  that operator are built from the geometry alone, so the split (the space
  spanned by every bracket) does not depend on the order of the atoms in the
  XYZ file; the order only fixes the echelon basis inside a bracket and, as
  in the SALC mode, whether a set of two-fold axes is matched to the class
  C2' or C2'' of the table (benzene, D12, ...: B1 and B2 then swap names). The
  coefficients are printed as in the SALC mode, the largest one 1.000 with
  three decimals, but as integers only when the integer ratio is exact to
  1e-6 (the second B1g bracket of benzene has the ratio 0.045 : 1, not
  1 : 22).

### Larger molecules and the exact characters

The groups of section 07-07 print exact characters with the legend of the
symbols ck under the table (C7H7(+), D7h; `crystod-mol --vibration --xyz
XYZ_C7H7p.xyz`):

```
* Reducible representation (all atoms x polar vector) *
class:                 E     2C7   2C7^2   2C7^3    7C2'     sgh     2S7   2S7^5   2S7^3    7sgv
chi(perm):            14       0       0       0       2      14       0       0       0       2
chi(polar):            3    1+c1    1+c2    1+c3      -1       1    c1-1    c2-1    c3-1       1
chi(total):           42       0       0       0      -2      14       0       0       0       2
chi(trans):            3    1+c1    1+c2    1+c3      -1       1    c1-1    c2-1    c3-1       1
chi(rot):              3    1+c1    1+c2    1+c3      -1      -1    1-c1    1-c2    1-c3      -1
chi(vib):             36  -2-2c1  -2-2c2  -2-2c3       0      14       0       0       0       2
c1 = 2cos(2pi/7) = 1.24698, c2 = 2cos(4pi/7) = -0.44504, c3 = 2cos(6pi/7) = -1.80194

* Decomposition *
Gamma(total) = 2(A1') + 2(A2') + 4(E1') + 4(E2') + 4(E3') + 2(A2'') + 2(E1'') + 2(E2'') + 2(E3'')
Gamma(trans) = 1(E1') + 1(A2'')
Gamma(rot)   = 1(A2') + 1(E1'')
Gamma(vib)   = 2(A1') + 1(A2') + 3(E1') + 4(E2') + 4(E3') + 1(A2'') + 1(E1'') + 2(E2'') + 2(E3'')

* Vibrational activity *
IR active irreps:    E1', A2''
Raman active irreps: A1', E2', E1''
A1' x2 (Raman)
A2' x1 (silent)
E1' x3 (IR)
E2' x4 (Raman)
E3' x4 (silent)
A2'' x1 (IR)
E1'' x1 (Raman)
E2'' x2 (silent)
E3'' x2 (silent)
36 vibrations (3N - 6) at 20 frequencies: 4 IR active, 7 Raman active, 9 silent
```

The rotation C7 has chi(polar) = 1 + 2cos(2pi/7) = `1+c1` and the
rotoreflection S7 has `c1-1`, so chi(rot) = det(R) chi(polar) is `1-c1`
there; `chi(vib)` of `2C7` is `-2-2c1` because only the identity, the
mirror sgh and the C2' axes and mirrors through the atoms fix any atom.
Without an inversion an irrep can be IR and Raman active, but here none is:
the polar vector is E1' + A2'' and its symmetric square holds only A1',
E2' and E1''.
C60 (Ih, `crystod-mol --vibration --xyz XYZ_C60.xyz`) has 174 vibrations
at 46 frequencies, of which only the four T1u are IR active and the two Ag
and eight Hg Raman active:

```
* Vibrational activity *
IR active irreps:    T1u
Raman active irreps: Ag, Hg
Ag x2 (Raman)
T1g x3 (silent)
T2g x4 (silent)
Gg x6 (silent)
Hg x8 (Raman)
Au x1 (silent)
T1u x4 (IR)
T2u x5 (silent)
Gu x6 (silent)
Hu x7 (silent)
174 vibrations (3N - 6) at 46 frequencies: 4 IR active, 10 Raman active, 32 silent
```

Its class table prints `tau` in the columns of the fivefold classes, and its
symmetry coordinates fill most of the 600 kB README of the example
directory.

### The standard frame and the viewer (`--align`, `--visualize`)

With `--align` the molecule is rotated into the standard point-group frame
of the character table before the analysis, as in the SALC mode; the
characters, decompositions and activities do not change, the coordinates and
the symmetry coordinates refer to the new axes:

```
* Target sites (all atoms, 4 sites; standard point-group frame) *
N1: (-0.000000,  0.000000,  0.064423)
H1: ( 0.000000, -0.932676, -0.298413)
H2: ( 0.807721,  0.466338, -0.298413)
H3: (-0.807721,  0.466338, -0.298414)
...
* Symmetry coordinates (axes = standard point-group axes; no translation, no rotation) *
A1: [0.216 z(N1) + 0.198 y(H1) - 1.000 z(H1) - 0.171 x(H2) - 0.099 y(H2) - 1.000 z(H2) + 0.171 x(H3) - 0.099 y(H3) - 1.000 z(H3)], [0.035 z(N1) - 1.000 y(H1) - 0.163 z(H1) + 0.866 x(H2) + 0.500 y(H2) - 0.163 z(H2) - 0.866 x(H3) + 0.500 y(H3) - 0.163 z(H3)]
...
```

With `--visualize` an animated page is written (default name
`SALC_<stem>_vibration.html`, `-o` to choose another), in the look of the
vibration view of the application OrbiTUS: on the left a panel with the
summary, all controls, a level diagram and the table of modes, and on the
right a ball-and-stick molecule that vibrates in the symmetry coordinate you
choose. The terminal output gains the lines of the SALC mode:

```bash
crystod-mol --vibration --xyz XYZ_NH3.xyz --visualize
```

```
...
* Output files *
  SALC viewer written to SALC_XYZ_NH3_vibration.html
  Report written to: mol_vib_H3N (this output)
```

```{raw} html
<iframe src="_static/embed/SALC_XYZ_NH3_vibration.html" width="100%" height="640" loading="lazy" style="border:1px solid #8884; border-radius:8px; background:#fff;"></iframe>
<p style="margin-top:0.3em"><a href="_static/embed/SALC_XYZ_NH3_vibration.html" target="_blank">Open the NH3 vibration viewer full-screen</a></p>
```

What the page shows:

- The header: the formula of `* Molecule *` (`NH3`), and chips for the point
  group, the number of atoms and the number of vibrations (`3N - 6 = 6`;
  `3N - 5 = 4` for CO2).
- Above the molecule, the selected mode in words, e.g.
  `Mode 3 of 6: E, occurrence 1 of 2, partner 1 of 2, IR and Raman active`,
  and under it its symmetry coordinate exactly as the terminal prints it.
- The molecule: white background, balls and sticks in the Jmol colours,
  moving as $\mathbf r_i + A \sin\varphi\, \mathbf d_i$, where $\mathbf d$
  is the printed pattern divided by its longest atomic displacement (so that
  the largest atom moves by $A$), $A$ the amplitude in angstrom and $\varphi$
  the phase; the sticks follow the atoms.
- The orange arrows follow the vibration: the arrow of atom $i$ starts at the
  current centre of the atom, points along the current displacement,
  $\operatorname{sign}(\sin\varphi)\, \mathbf d_i$ (it turns round in the
  second half of the period), and is
  $\rho_i + g\, |\sin\varphi|\, |\mathbf d_i|$ angstrom long, with
  $\rho_i$ the radius of the drawn sphere and $g = \max(0.7, 2.4 A)$. The
  part outside the sphere is thus proportional to the distance of the atom
  from its rest position: zero at $\varphi = 0$ and $180^\circ$, largest at
  the turning points. An arrow whose part outside the sphere is shorter than
  0.05 angstrom is not drawn.
- The x / y / z compass in the lower left corner of the 3D view shows the
  axes the symmetry coordinates refer to (the input axes, with `--align` the
  standard point-group axes): it turns with the molecule about its own
  centre and keeps its place and size when you zoom. The molecule turns
  about its own centre (the middle of its bounding box), also after it was
  shifted with Ctrl + drag.
- The start orientation: z up and x towards the viewer, slightly tilted (as
  OrbiTUS); a planar molecule is turned so that its plane faces the viewer
  (z, else y, up), and a linear molecule stands along the vertical.
- Bonds: with `--bond EL1 EL2 MAX` (repeatable) the listed element pairs up
  to MAX angstrom; without `--bond` the rule of OrbiTUS, two atoms are bonded
  when their distance is at most 1.25 (r_i + r_j) with the covalent radii of
  Cordero et al. (2008) (1.5 angstrom for an element outside that table), and
  an atom left without a bond is joined to its nearest neighbour when it lies
  within 1.7 (r_i + r_j). The summary panel states the rule that was used.
- The summary: the line `Gamma(vib)` and the summary line of
  `* Vibrational activity *` as printed, the axes and the bond rule.
- The level diagram: one row per frequency of the summary line, that is per
  irrep and occurrence, from top to bottom in the printed order of
  `* Symmetry coordinates *`; in every row one bar per partner (one for A, B
  and Sigma, two for E and Pi, three for T, four for G, five for H), the
  running number, the irrep and the badges `IR` and `Raman`, filled when the
  irrep is active and hollow when not. The rows have no energy axis and no
  number that looks like a frequency, because the program computes none (the
  order of repeated irreps comes from the model force field above, not from
  frequencies); the note under the title of the diagram says so.
- The table of modes: one row per symmetry coordinate (3N - 6 or 3N - 5
  rows) with the columns Mode, Row (the row of the diagram), Irrep, Occ.,
  Partner, IR and Raman.
- The credit line: 3Dmol.js and the CrystOD citation.

The controls, with the ranges of OrbiTUS:

- a click on a bar selects that partner, a click on the label of a row its
  first partner, a click on a row of the table that mode; ArrowUp / ArrowDown
  select the previous / next mode and Space plays or pauses (in the page
  embedded above, click into it first so that the keys reach it);
- in the block `Controls` of the panel, which stays at the top of the panel
  while the long lists of a large molecule scroll under it: `Play` / `Pause`;
  `arrows` on or off; `xyz axes` (the compass) on or off (on at the start);
  `Reset view` for the start orientation, centre and zoom (fitted to the
  present size of the view); `Amplitude (angstrom)` from 0.05 to
  0.8 (0.3 at the start); `Speed (cycles/s)` from 0.2 to 2 (0.8 at the
  start). Drag the molecule to rotate it, scroll to zoom, Ctrl + drag (or
  drag with the middle button) to shift it.
- In a window narrower than 640 px the 3D view comes first and the panel
  below it.

At the start the first mode is selected and plays. The URL fragment chooses
another state, for links from other documents: `#mode=K` selects the mode
of row K of the table (1 to the number of modes), `&pause=1` stops the
motion and `&phase=DEG` sets the phase in degrees, e.g.
`SALC_XYZ_NH3_vibration.html#mode=3&pause=1&phase=90` shows the first E
pattern at its largest displacement; values that do not fit are ignored.

The page is one file and needs no other file of CrystOD. Unlike the other
viewers of the package, which load plotly.js from `cdn.plot.ly`, it loads
3Dmol.js 3.0.0 (BSD-3-Clause; N. Rego and D. Koes, Bioinformatics 31, 1322
(2015)) from `cdn.jsdelivr.net` with a pinned version and its sha384
checksum, so the browser needs a network connection and WebGL to draw the
molecule. Without them the viewer area shows one sentence that says so, and
the summary, the level diagram and the table still work.

### From Python

`crystod.mol.vibration_analysis` returns the same analysis as a
dictionary (see [Python API](python-api.md#molecular-vibrations)):

```python
from crystod import mol

result = mol.vibration_analysis("XYZ_NH3.xyz")
result["decompositions"]["vib"]     # {'A1': 2, 'A2': 0, 'E': 2}
result["activity"]                  # {'A1': 'IR+Raman', 'E': 'IR+Raman'}
```

:::{dropdown} Limits, refusals and parser errors

- A principal axis of order 19 or more is refused with the sentence of the
  SALC mode, which names the supported groups
  (`crystod-mol --vibration --xyz XYZ_model_D19h.xyz` in
  `example/07-07_axial_molecules`, exit status 1):

```
* Point group *
D19h (non-crystallographic point group)
ERROR: the vibration analysis supports the point groups C_n, S_2n, C_nh, D_n, C_nv, D_nd, D_nh with n up to 18, the five cubic point groups and the two icosahedral point groups; this molecule's group is D19h.
```

  Linear molecules (`XYZ_CO2.xyz` of the table above) are served since
  section 07-09 ([07-09](#vibrations-of-the-linear-molecules)).

- `--vibration` is a mode of its own and analyzes all atoms: together with
  `--symmetry`, `--diagram`, `--element`, `--orbital`, `--axial`,
  `--show-matrix` or an option that only the diagrams use (`--basis`,
  `--theory`, `--xc` and `--charge` count when they are given at all, also
  with their default value), it stops with a one-sentence parser error (exit
  status 2), e.g.

```
crystod-mol: error: --vibration cannot be combined with --symmetry.
crystod-mol: error: --vibration analyzes all atoms: it cannot be combined with --element/--orbital/--axial.
```

- A file that cannot be read as an XYZ file, and a single atom, stop with one
  line (exit status 1), e.g.
  `ERROR: the vibration analysis needs at least two atoms; XYZ_Ar.xyz holds 1.`

- The symmetry coordinates satisfy the Eckart conditions exactly for the
  symmetrized coordinates (the input coordinates averaged over the point
  group, as in the SALC mode), not for the printed input coordinates when
  the input is symmetric only within `--tolerance` (`XYZ_C6H6.xyz` is
  symmetric to about 1e-4 Å).
- Which twofold axes are called C2' (B1 or B2, the B rows of D6h, D4d, ...)
  is the first complete match of the molecule's operations, as in the SALC
  mode (section 07-07, dropdown "B1 or B2").
- No frequencies, force constants, Raman tensors, internal coordinates or
  isotopes; the masses are pymatgen's atomic masses (the masses of the
  centre of mass).

:::

## 07-09. Linear molecules (C\*v and D\*h)

*Example directory: `example/07-09_linear_molecules` (testsuite section 07-09;
it holds its own molecule files; not in the pip package)*

A molecule whose atoms lie on one line has a continuous point group: C\*v
(C-infinity-v; HCN, CO) or, with a centre of inversion, D\*h
(D-infinity-h; N2, CO2, C2H2). Every mode of `crystod-mol` serves both:
`--symmetry`, the SALCs with `--show-matrix`, `--align` and `--visualize`,
`--axial`, `--vibration` and `--diagram` in its three forms. The
`* Point group *` line keeps its form
`D*h (linear molecule; continuous non-crystallographic group)`, and the
output uses the names of the linear groups:

- irreps (ASCII): `Sigma+`, `Sigma-`, `Pi`, `Delta`, `Phi` for the angular
  momentum Lambda = 0, 1, 2, 3 about the axis (`Lambda4`, `Lambda5`, ... above), and in
  D\*h with the parity under the inversion: `Sigma_g+`, `Sigma_g-`,
  `Sigma_u+`, `Sigma_u-`, `Pi_g`, `Pi_u`, `Delta_g`, ...;
- classes: `E`, `2C(phi)` (the rotations by +phi and -phi about the axis),
  `(inf)sgv` (the mirror planes through the axis), and in D\*h `i`,
  `2S(phi)` (the rotoreflections) and `(inf)C2'` (the twofold axes
  perpendicular to the molecular axis);
- characters: integers, and in the columns `2C(phi)` and `2S(phi)` sums
  over `ck = 2cos(k phi)` in the spelling of section 07-07 (`1+c1`, `c1-1`,
  `2+2c1`), with the legend line `ck = 2cos(k phi)` under the table;
- levels of an MO diagram: the names of the `--pyscf` form in all three
  forms, the running number, the Greek lower-case letter and g / u in
  D\*h (`3σg`, `2σu`, `1πu`, `1πg`; in C\*v `5σ`, `1π`); these names are
  the only non-ASCII characters in the terminal output.

The engines work in the finite subgroups C18v and D18h, which represent
every Lambda up to 8 faithfully (theory subsection); nothing of these
groups is printed, and a function with Lambda above 8 would stop the run
with an error message instead of a wrong label.
The Character Table of C\*v and D\*h, with which every decomposition of
this section can be checked by hand, is printed by
`crystod-group --table --pg D_infh` (or `C_infv`;
[section 02-34](crystod-group-noncrystallographic.md#02-34-point-groups-of-linear-molecules-cv-dh),
with the hand check of the vibrations of CO2).

```{seealso}
**Theory:** [Linear molecules: characters of C-infinity-v and D-infinity-h](theory-representations.md#linear-molecules-characters-of-c-infinity-v-and-d-infinity-h-crystod-mol) —
the irreps and characters of the two groups, the link to |m_l|, the
faithful finite subgroup, the two rotations and the 3N - 5 vibrations.
```

| Input | Command | Output |
|---|---|---|
| XYZ file of a linear molecule | `crystod-mol --symmetry --xyz XYZ_HCN.xyz` | `C*v` or `D*h` and `* Symmetry operations (infinite) *` with the classes; report `mol_sym_CHN` |
| the same, element and shell | `crystod-mol --xyz XYZ_CO2.xyz --element O --orbital p` | the SALC report of section 07-01 with the classes of D\*h, the characters over ck and the irreps Sigma_g+, ..., Pi_u; `mol_salc_CO2_O_p` |
| the same, spins on the sites | `crystod-mol --xyz XYZ_CO2.xyz --element C --axial` | the spin configurations of section 07-05 (Sigma_g- + Pi_g); `mol_salc_CO2_C_axial` |
| the same, vibrations | `crystod-mol --vibration --xyz XYZ_CO2.xyz` | the report of section 07-08 with two rotations and 3N - 5 vibrations; `mol_vib_CO2` |
| the same, MO diagram | `crystod-mol --diagram --xyz XYZ_CO2.xyz -o MolOD_CO2_eht.html` | the extended-Hückel diagram of section 07-02 with the levels `3σg`, ..., `1πg` (`--ao-left`/`--ao-right` and `--pyscf` as there) |

The molecules of the example directory are ideal linear structures; the
second line of every XYZ file gives the lengths, and the README names their
sources:

| file | group | bond lengths | source |
|---|---|---|---|
| `XYZ_N2.xyz` | D\*h | N-N 1.0977 Å | r_e of Huber and Herzberg (1979) |
| `XYZ_CO.xyz` | C\*v | C-O 1.1283 Å | r_e of Huber and Herzberg (1979) |
| `XYZ_HCN.xyz` | C\*v | C-H 1.0655 Å, C-N 1.1532 Å | typical equilibrium lengths (no single tabulated source) |
| `XYZ_CO2.xyz` | D\*h | C-O 1.16 Å | typical length; the file of section 07-07 |
| `XYZ_C2H2.xyz` | D\*h | C-C 1.2033 Å, C-H 1.0605 Å | typical equilibrium lengths (no single tabulated source) |

```bash
crystod-mol --xyz XYZ_CO2.xyz --element O --orbital p
```

```
* Molecule *
XYZ_CO2.xyz (CO2, 3 atoms)

* Point group *
D*h (linear molecule; continuous non-crystallographic group)

* Target sites (O, 2 sites; center-of-mass frame) *
O1: ( 0.000000,  0.000000,  1.160000)
O2: ( 0.000000,  0.000000, -1.160000)

* Reducible representation (O sites x p orbital) *
class:                   E   2C(phi)  (inf)sgv         i   2S(phi)  (inf)C2'
chi(perm):               2         2         2         0         0         0
chi(p):                  3      1+c1         1        -3      c1-1        -1
chi(total):              6     2+2c1         2         0         0         0
ck = 2cos(k phi)

* Decomposition *
Gamma = 1(Sigma_g+) + 1(Sigma_u+) + 1(Pi_g) + 1(Pi_u)

* SALCs (orbital axes = input Cartesian axes) *
Sigma_g+: [pz(O1) - pz(O2)]
Sigma_u+: [pz(O1) + pz(O2)]
Pi_g: [px(O1) - px(O2), py(O1) - py(O2)]
Pi_u: [px(O1) + px(O2), py(O1) + py(O2)]


* Output files *
  Report written to: mol_salc_CO2_O_p (this output)
```

How to read the output:

- `* Target sites *` and `* SALCs *` have the format of section 07-01; the
  input frame is kept (the CO2 file already has its axis along z).
- `* Reducible representation *`: the six classes of D\*h (three in C\*v).
  `chi(perm)` is the number of O atoms an operation leaves in place: every
  rotation about the axis and every mirror through it fixes both, the
  inversion, the rotoreflections and the perpendicular twofold axes swap
  them. `chi(p)` is the character of the p shell, `1+c1` = 1 + 2cos(phi) on
  `C(phi)` and `c1-1` on `S(phi)`. The legend line `ck = 2cos(k phi)`
  follows every table in which a symbol ck occurs (not the s shell, whose
  characters are all integers).
- `* Decomposition *`: the Lambda content is read from the coefficients of
  cos(Lambda phi) in `chi(total)`; the two O p shells give Sigma_g+ and
  Sigma_u+ (pz) and Pi_g and Pi_u (px, py).
- A shell on the axis gives every Lambda from 0 to l once, Sigma+ for
  Lambda = 0 and the parity (-1)^l at a centre of inversion; the d and f
  shells of the C atom of CO2:

```
* Reducible representation (C sites x d orbital) *
class:                   E   2C(phi)  (inf)sgv         i   2S(phi)  (inf)C2'
chi(perm):               1         1         1         1         1         1
chi(d):                  5   1+c1+c2         1         5   1+c2-c1         1
chi(total):              5   1+c1+c2         1         5   1+c2-c1         1
ck = 2cos(k phi)

* Decomposition *
Gamma = 1(Sigma_g+) + 1(Pi_g) + 1(Delta_g)

* SALCs (orbital axes = input Cartesian axes) *
Sigma_g+: [dz2(C1)]
Pi_g: [dyz(C1), dxz(C1)]
Delta_g: [dxy(C1), dx2-y2(C1)]
```

```
* Reducible representation (C sites x f orbital) *
class:                     E     2C(phi)    (inf)sgv           i     2S(phi)    (inf)C2'
chi(perm):                 1           1           1           1           1           1
chi(f):                    7  1+c1+c2+c3           1          -7  c1+c3-1-c2          -1
chi(total):                7  1+c1+c2+c3           1          -7  c1+c3-1-c2          -1
ck = 2cos(k phi)

* Decomposition *
Gamma = 1(Sigma_u+) + 1(Pi_u) + 1(Delta_u) + 1(Phi_u)
```

  (`1+c2-c1` = 1 - 2cos(phi) + 2cos(2 phi), `c1+c3-1-c2` for f; the f
  functions keep the names of section 07-01.)

`--symmetry` lists the classes in one line (HCN, C\*v):

```
* Point group *
C*v (linear molecule; continuous non-crystallographic group)

* Symmetry operations (infinite) *
E, 2C(phi), (inf)sgv
```

`--show-matrix` prints one site-permutation matrix per class, for one
representative operation (N2):

```
* Site-permutation matrices *
E:
[[1 0]
 [0 1]]
C(phi):
[[1 0]
 [0 1]]
sgv:
[[1 0]
 [0 1]]
i:
[[0 1]
 [1 0]]
S(phi):
[[0 1]
 [1 0]]
C2':
[[0 1]
 [1 0]]
```

`--align` turns the molecular axis onto z. Its direction is fixed by the
molecule: the end atoms are compared pair by pair from the outside in, and
the one with the larger atomic number (then the larger distance from the
centre of mass) goes to +z; when every pair ties (D\*h) the first atom of
the file off the centre goes to +z. In HCN the N atom is at +z, the H atom
at -z (`crystod-mol --xyz XYZ_HCN.xyz --element H --orbital s --align`):

```
* Target sites (H, 1 sites; standard point-group frame) *
H1: ( 0.000000,  0.000000, -1.623442)
```

`--axial` puts an axial vector (Rx, Ry, Rz) on the sites, as in section
07-05. On the C atom of CO2 it is the rotation of D\*h, Sigma_g- (Rz) +
Pi_g (Rx, Ry) (`crystod-mol --xyz XYZ_CO2.xyz --element C --axial`):

```
* Reducible representation (C sites x axial vector) *
class:                   E   2C(phi)  (inf)sgv         i   2S(phi)  (inf)C2'
chi(perm):               1         1         1         1         1         1
chi(axial):              3      1+c1        -1         3      1-c1        -1
chi(total):              3      1+c1        -1         3      1-c1        -1
ck = 2cos(k phi)

* Decomposition *
Gamma = 1(Sigma_g-) + 1(Pi_g)

* Polynomial degree *
Sigma_g-: 0
Pi_g: 0

* SALCs (axial-vector axes = input Cartesian axes) *
Sigma_g-: [Rz(C1)]
Pi_g: [Rx(C1), Ry(C1)]
```

`--visualize` writes the viewer of the SALC mode (C2H2 with `--axial`,
`SALC_XYZ_C2H2_C_axial.html`, in the README of the example directory).

### Vibrations of the linear molecules

A linear molecule has only two rotations: the rotation about the axis moves
no atom. `chi(rot)` is therefore the axial vector without Rz, `Gamma(rot)`
is `Pi_g` in D\*h and `Pi` in C\*v, and 3N - 5 vibrations remain; the
symmetry coordinates satisfy the five Eckart conditions of a linear molecule
(three translations, two rotations). The rest is the output of section
07-08 (`crystod-mol --vibration --xyz XYZ_CO2.xyz`):

```
* Molecule *
XYZ_CO2.xyz (CO2, 3 atoms)

* Point group *
D*h (linear molecule; continuous non-crystallographic group)

* Target sites (all atoms, 3 sites; center-of-mass frame) *
C1: ( 0.000000,  0.000000,  0.000000)
O1: ( 0.000000,  0.000000,  1.160000)
O2: ( 0.000000,  0.000000, -1.160000)

* Reducible representation (all atoms x polar vector) *
class:                   E   2C(phi)  (inf)sgv         i   2S(phi)  (inf)C2'
chi(perm):               3         3         3         1         1         1
chi(polar):              3      1+c1         1        -3      c1-1        -1
chi(total):              9     3+3c1         3        -3      c1-1        -1
chi(trans):              3      1+c1         1        -3      c1-1        -1
chi(rot):                2        c1         0         2       -c1         0
chi(vib):                4      2+c1         2        -2        c1         0
ck = 2cos(k phi)

* Decomposition *
Gamma(total) = 1(Sigma_g+) + 2(Sigma_u+) + 1(Pi_g) + 2(Pi_u)
Gamma(trans) = 1(Sigma_u+) + 1(Pi_u)
Gamma(rot)   = 1(Pi_g)
Gamma(vib)   = 1(Sigma_g+) + 1(Sigma_u+) + 1(Pi_u)

* Vibrational activity *
IR active irreps:    Sigma_u+, Pi_u
Raman active irreps: Sigma_g+, Pi_g, Delta_g
Sigma_g+ x1 (Raman)
Sigma_u+ x1 (IR)
Pi_u x1 (IR)
4 vibrations (3N - 5) at 3 frequencies: 2 IR active, 1 Raman active, 0 silent

* Orbit breakdown *
  orbit C1 (1 atom): 1(Sigma_u+) + 1(Pi_u)
  orbit O1-O2 (2 atoms): 1(Sigma_g+) + 1(Sigma_u+) + 1(Pi_g) + 1(Pi_u)
  sum over the orbits: 1(Sigma_g+) + 2(Sigma_u+) + 1(Pi_g) + 2(Pi_u) (equals Gamma(total))

* Symmetry coordinates (axes = input Cartesian axes; no translation, no rotation) *
Sigma_g+: [z(O1) - z(O2)]
Sigma_u+: [1.000 z(C1) - 0.375 z(O1) - 0.375 z(O2)]
Pi_u: [1.000 x(C1) - 0.375 x(O1) - 0.375 x(O2), 1.000 y(C1) - 0.375 y(O1) - 0.375 y(O2)]


* Output files *
  Report written to: mol_vib_CO2 (this output)
```

The IR active irreps of D\*h are Sigma_u+ and Pi_u (z and (x, y)), the
Raman active ones Sigma_g+, Pi_g and Delta_g (the polarizability); in C\*v
Sigma+ and Pi are both, and Delta is Raman active. The bend of CO2 is the
doubly degenerate Pi_u, so the 4 vibrations have 3 frequencies; a single
vibration is written in the singular, `1 vibration (3N - 5) at 1 frequency`.
The five molecules of the example directory:

| file | group | Gamma(vib) | frequencies: IR, Raman, silent |
|---|---|---|---|
| `XYZ_N2.xyz` | D\*h | Sigma_g+ | 1: 0, 1, 0 |
| `XYZ_CO.xyz` | C\*v | Sigma+ | 1: 1, 1, 0 |
| `XYZ_HCN.xyz` | C\*v | 2 Sigma+ + Pi | 3: 3, 3, 0 |
| `XYZ_CO2.xyz` | D\*h | Sigma_g+ + Sigma_u+ + Pi_u | 3: 2, 1, 0 |
| `XYZ_C2H2.xyz` | D\*h | 2 Sigma_g+ + Sigma_u+ + Pi_g + Pi_u | 5: 2, 3, 0 |

Acetylene (`crystod-mol --vibration --xyz XYZ_C2H2.xyz`) has two Sigma_g+
stretches, split by the model force field of section 07-08:

```
* Decomposition *
Gamma(total) = 2(Sigma_g+) + 2(Sigma_u+) + 2(Pi_g) + 2(Pi_u)
Gamma(trans) = 1(Sigma_u+) + 1(Pi_u)
Gamma(rot)   = 1(Pi_g)
Gamma(vib)   = 2(Sigma_g+) + 1(Sigma_u+) + 1(Pi_g) + 1(Pi_u)

* Vibrational activity *
IR active irreps:    Sigma_u+, Pi_u
Raman active irreps: Sigma_g+, Pi_g, Delta_g
Sigma_g+ x2 (Raman)
Sigma_u+ x1 (IR)
Pi_g x1 (Raman)
Pi_u x1 (IR)
7 vibrations (3N - 5) at 5 frequencies: 2 IR active, 3 Raman active, 0 silent
```

With `--align` the molecule is turned onto z by the rule above (H1, the
first atom of the file, at +z) and `--visualize` writes the animated page
(`crystod-mol --vibration --xyz XYZ_C2H2.xyz --align --visualize --bond C C 1.3 --bond C H 1.2`):

```
* Target sites (all atoms, 4 sites; standard point-group frame) *
H1: ( 0.000000,  0.000000,  1.662150)
C1: ( 0.000000,  0.000000,  0.601650)
C2: ( 0.000000,  0.000000, -0.601650)
H2: ( 0.000000,  0.000000, -1.662150)
...
* Output files *
  SALC viewer written to SALC_XYZ_C2H2_vibration.html
  Report written to: mol_vib_C2H2 (this output)
```

### MO diagrams of the linear molecules

The three forms of section 07-02 run on linear molecules. Their levels carry
the names of the `--pyscf` form, wherever the diagrams of the other groups
print names such as `2a1g`: in the table of molecular orbitals, in the
compositions, in the electron filling, in the HOMO / LUMO line and on the
page, which writes D∞h / C∞v as the `--pyscf` page does. The running numbers
count the core levels (the line `MO numbering counts the core shells` of the
single-centre form); the ligand SALCs keep the ASCII irrep names of the SALC
mode. CO2 has a central atom (`crystod-mol --diagram --xyz XYZ_CO2.xyz -o MolOD_CO2_eht.html`):

```
* Molecule *
XYZ_CO2.xyz (CO2, 3 atoms)

* Point group *
D*h (linear molecule; continuous non-crystallographic group)

* Fragments *
central atom: C; ligands: 2 O

* Valence Atomic Orbital (AO) parameters (single-zeta STO, extended Hueckel) *
C 2s:  zeta = 1.625 / bohr,  H_ii = -21.4 eV
C 2p:  zeta = 1.625 / bohr,  H_ii = -11.4 eV
O 2s:  zeta = 2.275 / bohr,  H_ii = -32.3 eV
O 2p:  zeta = 2.275 / bohr,  H_ii = -14.8 eV

* Ligand SALCs (standard point-group axes) *
-- 2O 2s --
Sigma_g+: [2s(O1) + 2s(O2)]
Sigma_u+: [2s(O1) - 2s(O2)]
-- 2O 2p --
Sigma_g+: [2pz(O1) - 2pz(O2)]
Sigma_u+: [2pz(O1) + 2pz(O2)]
Pi_g: [2px(O1) - 2px(O2), 2py(O1) - 2py(O2)]
Pi_u: [2px(O1) + 2px(O2), 2py(O1) + 2py(O2)]

* Ligand SALC | central AO overlap integrals *
Sigma_g+:  < 1σg (E =  -32.73 eV) | C 2s >  S = 0.5744
Sigma_g+:  < 2σg (E =  -15.16 eV) | C 2s >  S = 0.4281
Sigma_u+:  < 1σu (E =  -31.86 eV) | C 2p >  S = 0.6873
Sigma_u+:  < 2σu (E =  -14.36 eV) | C 2p >  S = 0.4622
Pi_u:  < πu (E =  -14.86 eV) | C 2p >  S = 0.3405

* Molecular orbitals (Wolfsberg-Helmholz, K = 1.75) *
    MO    E (eV)  occ  composition
   4σu     55.52    0  78% C 2p, 12% SALC 1σu, 10% SALC 2σu
   5σg     20.14    0  58% C 2s, 22% SALC 2σg, 20% SALC 1σg
2πu x2     -7.65    0  73% C 2p, 27% SALC πu
1πg x2    -14.74    4  100% SALC πg
   3σu    -15.20    2  90% SALC 2σu, 9% C 2p, 1% SALC 1σu
1πu x2    -16.04    4  73% SALC πu, 27% C 2p
   4σg    -17.43    2  79% SALC 2σg, 15% C 2s, 6% SALC 1σg
   2σu    -32.63    2  87% SALC 1σu, 13% C 2p
   3σg    -35.66    2  73% SALC 1σg, 27% C 2s

* Electron filling (16 valence electrons) *
(3σg)^2 (2σu)^2 (4σg)^2 (1πu)^4 (3σu)^2 (1πg)^4
(MO numbering counts the core shells, not shown: 2O 1s -> σg + σu; C 1s -> σg)
HOMO = 1πg (-14.74 eV), LUMO = 2πu (-7.65 eV), gap = 7.09 eV

Method: symmetry-adapted extended Hueckel over single-zeta STOs
(exact two-center overlaps; energies are semi-quantitative).
M. Wolfsberg and L. Helmholz, J. Chem. Phys. 20, 837 (1952);
R. Hoffmann, J. Chem. Phys. 39, 1397 (1963).

MO diagram written to MolOD_CO2_eht.html

If you use CrystOD in your research, please cite:
  H. Koiso and Y. Mochizuki et al., Phys. Rev. B 110, 064104 (2024). https://doi.org/10.1103/PhysRevB.110.064104
```

The 16 valence electrons fill `(3σg)^2 (2σu)^2 (4σg)^2 (1πu)^4 (3σu)^2
(1πg)^4`: the HOMO is the nonbonding 1πg pair of the O atoms (100 % SALC,
-14.74 eV), the LUMO the 2πu pair. The two-fragment form
`--ao-left C --ao-right O2` gives the same levels at the same energies, with
the fragment levels as compositions:

```
* Molecular orbitals (extended Hueckel, Wolfsberg-Helmholz K = 1.75) *
     MO     E (eV)  occ  composition
 2πu x2      -7.65    0  80% C 1πu, 20% O2 1πu
 1πg x2     -14.74    4  100% O2 1πg
    3σu     -15.20    2  81% O2 3σu, 19% C 1σu
 1πu x2     -16.04    4  66% O2 1πu, 34% C 1πu
    4σg     -17.43    2  79% O2 3σg, 19% C 2σg, 3% O2 2σg
    2σu     -32.63    2  63% O2 2σu, 37% C 1σu
    3σg     -35.66    2  60% O2 2σg, 39% C 2σg

* Electron filling (16 valence electrons) *
(3σg)^2 (2σu)^2 (4σg)^2 (1πu)^4 (3σu)^2 (1πg)^4
HOMO = 1πg (-14.74 eV), LUMO = 2πu (-7.65 eV), gap = 7.09 eV
```

N2, CO and C2H2 have no central atom and take the two-fragment form; a
fragment that the inversion does not map onto itself (one N of N2) is
labelled in C\*v (`N(L) 3σ`, `N(R) 1π`). For N2
(`crystod-mol --diagram --xyz XYZ_N2.xyz --ao-left N --ao-right N -o MolOD_N2_eht.html`)
the occupied levels are 2σg, 2σu, the 1πu pair and 3σg, the LUMO the 1πg
pair:

```
* Point group *
D*h

* Fragments (N | N) *
    N(L): N0 (5 valence e-)
    N(R): N1 (5 valence e-)

* Molecular orbitals (extended Hueckel, Wolfsberg-Helmholz K = 1.75) *
     MO     E (eV)  occ  composition
 1πg x2      -9.49    0  50% N(R) 1π, 50% N(L) 1π
    3σg     -13.44    2  50% N(L) 3σ, 50% N(R) 3σ
 1πu x2     -15.60    4  50% N(L) 1π, 50% N(R) 1π
    2σu     -19.89    2  27% N(R) 3σ, 27% N(L) 3σ, 23% N(L) 2σ, 23% N(R) 2σ
    2σg     -32.07    2  45% N(R) 2σ, 45% N(L) 2σ, 5% N(L) 3σ, 5% N(R) 3σ

* Electron filling (10 valence electrons) *
(2σg)^2 (2σu)^2 (1πu)^4 (3σg)^2
HOMO = 3σg (-13.44 eV), LUMO = 1πg (-9.49 eV), gap = 3.95 eV
```

The terminal table of the two-fragment form stops 12 eV above the LUMO
(N2: 3σu is on the page only). In HCN the C and N atoms lie almost equally
far from the centre of mass (0.56 and 0.59 Å), so its single-centre diagram
needs `--center C` (`crystod-mol --diagram --xyz XYZ_HCN.xyz --center C`).

The valence levels (eV) of the README of the example directory, extended
Hückel (EHT) and `--pyscf` (Hartree-Fock, def2-SVP), from the bottom to the
LUMO:

| molecule | method | valence levels (HOMO in bold), LUMO |
|---|---|---|
| N2 | EHT, N \| N | 2σg -32.07, 2σu -19.89, 1πu -15.60, **3σg -13.44**; 1πg -9.49 |
| N2 | RHF, N \| N | 2σg -39.81, 2σu -20.78, 3σg -17.27, **1πu -16.79**; 1πg 4.54 |
| CO | EHT, C \| O | 3σ -34.57, 4σ -18.95, 1π -15.63, **5σ -13.48**; 2π -9.19 |
| CO | RHF, C \| O | 3σ -41.07, 4σ -21.71, 1π -17.50, **5σ -14.99**; 2π 4.01 |
| HCN | EHT, centre C | 3σ -29.79, 4σ -19.71, 1π -14.72, **5σ -14.33**; 2π -8.23 |
| HCN | RHF, H \| CN | 3σ -33.31, 4σ -21.90, 5σ -15.71, **1π -13.53**; 6σ 4.78 |
| CO2 | EHT, centre C (and C \| O2) | 3σg -35.66, 2σu -32.63, 4σg -17.43, 1πu -16.04, 3σu -15.20, **1πg -14.74**; 2πu -7.65 |
| CO2 | RHF, O2 \| C | 2σg -41.25, 2σu -39.84, 3σg -21.44, 3σu -20.15, 1πu -19.51, **1πg -14.78**; 4σg 5.69 |
| C2H2 | EHT, C2 \| H2 | 2σg -27.08, 2σu -19.58, 3σg -15.50, **1πu -13.55**; 1πg -7.08 |
| C2H2 | RHF, C2 \| H2 | 2σg -27.65, 2σu -20.67, 3σg -18.50, **1πu -11.17**; 1πg 5.34 |

The two methods agree in the letter and g / u of every valence level. They
differ in the order of 1πu and 3σg of N2 and of 1π and 5σ of HCN, and in
the running numbers of the σg levels of CO2: the `--pyscf` form shows the
two O 1s core levels (σg and σu, 0.002 eV apart) as one level `1σu` with
four electrons, so its valence σg levels are 2σg and 3σg, while the
extended-Hückel diagrams count O 1s → σg + σu and C 1s → σg and give 3σg
and 4σg (`crystod-mol --diagram --xyz XYZ_CO2.xyz --pyscf`):

```
* Molecular orbitals *
    MO     E (eV)  occ  composition
3πu x2      16.33    0  88% C 2πu, 6% O2 5πu, 2% C 1πu, 2% O2 1πu
   4σu      12.95    0  87% C 2σu, 12% C 1σu
2πu x2       5.71    0  68% C 1πu, 24% O2 1πu, 6% O2 5πu
   4σg       5.69    0  67% C 3σg, 24% C 2σg, 5% C 6σg
1πg x2     -14.78    4  97% O2 1πg, 2% C 2πg
1πu x2     -19.51    4  57% O2 1πu, 41% C 1πu
   3σu     -20.15    2  53% O2 2σu, 29% C 2σu, 14% O2 1σu, 2% O2 6σu
   3σg     -21.44    2  57% O2 3σg, 18% C 3σg, 12% O2 2σg, 6% C 7σg, 6% C 2σg
   2σu     -39.84    2  45% C 1σu, 45% O2 1σu, 8% O2 2σu
   2σg     -41.25    2  49% O2 2σg, 41% C 2σg, 8% O2 3σg
(+ 3 core level(s) below; visible in the HTML by panning the energy window)
(26 fragment level(s) dominated by the ghost basis (BSSE artifacts) are omitted from the diagram and the compositions)

* Electron filling (22 electrons, molecule spin 2S = 0) *
(1σu)^4 (1σg)^2 (2σg)^2 (2σu)^2 (3σg)^2 (3σu)^2 (1πu)^4 (1πg)^4
HOMO = 1πg (-14.78 eV), LUMO = 4σg (5.69 eV), gap = 20.46 eV
```

The `--pyscf` form is the one of section 07-02, unchanged.

:::{dropdown} Limits

- A function with Lambda above 8 cannot occur for the s, p, d and f shells,
  the axial vector and the vibrations; it would stop the run with an
  `ERROR:` line instead of a label.
- A molecule is linear when every atom lies within half the tolerance of
  one line (section 07-01); a slightly bent input within that tolerance is
  analyzed as linear, with its symmetrized geometry. Quasi-linear molecules,
  Renner-Teller states and spin-orbit (Omega) labels are not part of
  `crystod-mol`.
- A single atom is not a linear molecule.
- A class table wider than 100 columns (a long chain with f orbitals, such
  as H-C10-H with `--element C --orbital f`: `chi(total)` at `2C(phi)` is
  `10+10c1+10c2+10c3`) is cut as in section 07-07, into
  `proper classes:` (E, 2C(phi), (inf)C2') and `improper classes:`
  ((inf)sgv, i, 2S(phi)), with the legend under the last part.
- The class tables of the example directory fit in one piece. The Gamma and
  SALC lines are not wrapped, as in the other sections.
- The refusal sentence of a principal axis of order 19 or more (section
  07-07) is unchanged.
- No frequencies (section 07-08).

:::

## 07-10. Magnetic point groups of the spin configurations of a cluster (`--axial --magnetic`)

*Example directory: `example/07-10_cluster_magnetic_point_groups` (testsuite section 07-10,
which replays every transcript of its README; not in the pip package)*

Which magnetic point group does a spin configuration of a cluster keep, and
what does that group allow? `--magnetic` adds this to the output of
[`--axial`](#07-05-spin-configurations-on-a-cluster---axial): for every irrep
of the line `Gamma = ...` of `* Decomposition *`, in the order of that line
and once per irrep (not once per copy), every direction of its order
parameter with its magnetic point group, the order and the index of that
group, and whether the group allows a net magnetization, a toroidal moment,
an electric polarization and the linear magnetoelectric effect. The rows are
those of [`crystod-mag --pg PG --irrep IR`](crystod-mag.md#05-12-magnetic-point-groups-of-a-point-group---pg)
(section 05-12) for the point group PG of the cluster, with the same strings;
only the column widths are computed over the printed rows. It serves every
point group of `--axial` except the linear ones: the 32 crystallographic
point groups and the 97 non-crystallographic ones (the icosahedral, the
pentagonal and decagonal, the octagonal and dodecagonal point groups and the
axial point groups with a principal axis of order 7 to 18).

```{seealso}
**Theory:** [05-12-A. The magnetic point group of a direction](crystod-mag.md#05-12-a-the-magnetic-point-group-of-a-direction)
(the stabiliser of a time-odd order parameter in the grey group, the strata
of the doubled group), [05-12-B](crystod-mag.md#05-12-b-the-symbols) (the
symbols) and [05-12-C](crystod-mag.md#05-12-c-what-a-magnetic-point-group-allows)
(the allowed quantities). Why the rows of an irrep hold for every spin
configuration of that irrep on the cluster is shown below.
```

| Input | Command | Output |
|---|---|---|
| XYZ file, element | `crystod-mol --xyz XYZ_Gd12_icosahedron.xyz --element Gd --axial --magnetic` | the output of `--axial`, then `* Magnetic point groups of the spin configurations *` (irrep with the direction of the order parameter, subgroup, order, index), `* Allowed by symmetry *` (or its two halves when a line would pass 100 columns) and a note; report `mol_salc_Gd12_Gd_axial` |
| the same, in textbook axes | add `--align` | the cluster rotated into the setting of the table first; the note names the Cartesian axes |
| the same, drawn | add `--visualize` | the viewer page of section 07-05 with the table Mode \| Irrep (order parameter) \| Subgroup: one mode per copy of an irrep, its rows with their magnetic point groups, a click draws the configuration (see [The page of `--visualize`](#the-page-of---visualize)); the blocks are in the terminal output and the report |

```bash
crystod-mol --xyz XYZ_Gd12_icosahedron.xyz --element Gd --axial --magnetic
```

```
* Point group *
Ih (Hermann-Mauguin: m-3-5)
...
* Decomposition *
Gamma = 2(T1g) + 1(T2g) + 1(Gg) + 1(Hg) + 1(Au) + 1(T1u) + 1(Gu) + 2(Hu)
...
* Magnetic point groups of the spin configurations *
irrep                         subgroup  order  index
T1g(0,a,tau a)                -5m'      20     12
T1g(a,0,(1 + tau) a)          -3m'      12     20
T1g(0,0,a)                    m'm'm     8      30
T1g(0,a,b)                    2'/m'     4      60
T1g(a,b,c)                    -1        2      120
T2g(0,a,(-1 + tau) a)         -5m'      20     12
T2g(0,a,(1 + tau) a)          -3m'      12     20
T2g(0,0,a)                    m'm'm     8      30
T2g(0,a,b)                    2'/m'     4      60
T2g(a,b,c)                    -1        2      120
Gg(a,0,0,0)                   m-3       24     10
Gg(0,0,a,a)                   -3m'      12     20
Gg(a,(-1 + 2tau) a,0,0)       -3m       12     20
Gg(0,0,0,a)                   m'm'm     8      30
Gg(a,b,b,b)                   -3        6      40
Gg(0,0,a,b)                   2'/m'     4      60
Gg(a,0,0,b)                   2/m       4      60
Gg(a,b,c,d)                   -1        2      120
Hg(12a,0,(-1 + 2tau) a,0,3a)  -5m       20     12
Hg(a,a,0,a,0)                 -3m       12     20
Hg(0,0,0,a,0)                 m'm'm     8      30
Hg(0,0,a,0,b)                 mmm       8      30
Hg(0,a,0,b,0)                 2'/m'     4      60
Hg(0,0,a,b,c)                 2/m       4      60
Hg(a,b,c,d,e)                 -1        2      120
Au(a)                         m'-3'-5'  120    2
T1u(0,a,tau a)                -5'm      20     12
T1u(a,0,(1 + tau) a)          -3'm      12     20
T1u(0,0,a)                    m'mm      8      30
T1u(0,a,b)                    2'/m      4      60
T1u(a,b,c)                    -1'       2      120
...
Hu(a,b,c,d,e)                 -1'       2      120

* Allowed by symmetry: net magnetization and toroidal moment *
irrep                         net magnetization   toroidal moment
T1g(0,a,tau a)                along [0 1 tau]     none
...
Gg(a,0,0,0)                   none                none
Gg(0,0,a,a)                   along [0 1+tau -1]  none
...
Au(a)                         none                none
T1u(0,a,tau a)                none                along [0 1 tau]
T1u(a,0,(1 + tau) a)          none                along [1 0 1+tau]
T1u(0,0,a)                    none                along z
T1u(0,a,b)                    none                in the yz plane
T1u(a,b,c)                    none                any direction
...

* Allowed by symmetry: electric polarization and magnetoelectric effect *
irrep                         electric polarization  magnetoelectric
T1g(0,a,tau a)                none                   none
...
Au(a)                         none                   1 component
T1u(0,a,tau a)                none                   1 component
T1u(a,0,(1 + tau) a)          none                   1 component
T1u(0,0,a)                    none                   2 components
...

Magnetic (time-odd) order parameters of the paramagnetic group m-3-51': subgroup = the magnetic
point group M of the direction of the order parameter in the irrep (a prime marks an element
combined with the time reversal); order = the number of elements of M, primed ones included; index =
[m-3-51' : M], the number of magnetic domains. M belongs to the direction: it is the same in every
copy of the irrep (when Gamma holds it more than once) and for every set of sites. A configuration
with components along different directions in two copies has the intersection of their groups, the
group of a general combination of the two directions (again a row of this irrep, up to an operation
of m-3-5). The components of a direction refer to the basis of crystod-mag --pg m-3-5 --irrep IR,
not to the order of the SALCs printed above. Allowed by symmetry: what M allows (net magnetization:
time-odd axial vector; toroidal moment: time-odd polar vector; electric polarization: polar vector;
magnetoelectric: the independent components of the linear magnetoelectric tensor), not what a given
configuration shows; a quantity of another irrep is a secondary effect. The directions of the
allowed quantities hold in the Cartesian axes of the target sites, which are the axes of the
standard setting of m-3-5. crystod-mag --pg m-3-5 --irrep IR explains the symbols.


* Output files *
  Report written to: mol_salc_Gd12_Gd_axial (this output)
```

**How to read the output.**

- `* Magnetic point groups of the spin configurations *`: `irrep` is the
  irrep of `Gamma` with a direction of its order parameter, written as in
  `crystod-mag --pg PG --irrep IR`; `subgroup` the magnetic point group M of
  that direction (a prime marks an element combined with the time reversal
  θ); `order` the number of elements of M, primed ones included; `index`
  $[G1' : M] = 2|G|/|M|$, the number of magnetic domains (the configurations
  that the paramagnetic group maps it onto). The rows of one irrep are its
  strata in the doubled group $D(G) \cup -D(G)$ (section 05-12-A).
- `* Allowed by symmetry *`: what M allows, in the words of section 05-12
  (`none`, `along z`, `in the yz plane`, `any direction`, a direction such
  as `along [0 1 tau]`, the number of independent components of the
  magnetoelectric tensor). A table wider than 100 columns is printed as the
  two blocks `net magnetization and toroidal moment` and `electric
  polarization and magnetoelectric effect`, as `crystod-mag --pg` does.
- The note says in which axes the directions of the allowed quantities hold
  ([below](#the-axes-of-the-note)).
- For a crystallographic point group the note is followed by the lines
  `Conventions and validation: ...` that `crystod-mag --pg` prints for these
  groups: their rows come from the engine of `crystod-mag --parent`, whose
  magnetic isotropy subgroups and symbols follow the ISOTROPY Software Suite
  and ISO-MAG (section 05-12-D).

### The magnetic point group of a spin configuration

Every site $i$ of the element carries a spin $\mathbf s_i$, an axial vector.
An operation $g = R$ of the point group $G$ maps the site $i$ onto
$\pi_g(i)$ and the spin onto $\det(R)\,R\,\mathbf s_i$; on the $3N$ spin
components this is

$$
\Gamma(g) = P(g) \otimes \det(R)\,R ,
$$

the representation that `--axial` decomposes, with $P(g)$ the permutation
matrix of the sites. The time reversal θ reverses every spin, so it acts as
$-1$. A configuration $\mathbf s = (\mathbf s_1, \dots, \mathbf s_N)$ keeps
the magnetic point group

$$
M(\mathbf s) = \{\, g \in G : \Gamma(g)\,\mathbf s = \mathbf s \,\}
\;\cup\; \{\, \theta g : \Gamma(g)\,\mathbf s = -\mathbf s \,\} ,
$$

its stabiliser in the paramagnetic (grey) group $G1' = G \cup \theta G$.

**Why the group depends only on the irrep and the direction.** Let one copy
$W$ of the irrep $\Gamma_\alpha$ (matrices $D(g)$, the basis of `crystod-mag
--pg PG --irrep IR`) occur in the decomposition, and let
$\varphi : V_\alpha \to W$ be the linear map that carries that basis onto
the copy,

$$
\Gamma(g)\,\varphi(\boldsymbol\eta) = \varphi\bigl(D(g)\,\boldsymbol\eta\bigr)
\quad \text{for every } g \in G .
$$

$\varphi$ is one to one, so $\Gamma(g)\varphi(\boldsymbol\eta) =
\pm\varphi(\boldsymbol\eta)$ holds exactly when $D(g)\boldsymbol\eta =
\pm\boldsymbol\eta$, and

$$
M\bigl(\varphi(\boldsymbol\eta)\bigr) = M(\boldsymbol\eta) ,
$$

the magnetic point group of the direction $\boldsymbol\eta$ that
`crystod-mag --pg` prints. Neither the copy (another copy has another
$\varphi$ with the same $D$) nor the positions of the sites enter: the rows
are printed once per irrep, and two clusters with the same point group get
the same rows. The printed SALCs of an irrep are a basis of its copies, but
not in general the basis that transforms with the matrices $D(g)$ of
`crystod-mag --pg`; the components $(a, b, \dots)$ of a direction therefore
do not refer to the order of the printed SALCs.

**Configurations that mix.** Two copies of one irrep, or two irreps, span
invariant subspaces whose sum is direct, and $\Gamma(g)$ maps each into
itself. For $\mathbf s = \varphi_1(\boldsymbol\eta_1) +
\varphi_2(\boldsymbol\eta_2)$ (both parts nonzero) $\Gamma(g)\mathbf s =
\pm\mathbf s$ holds exactly when it holds for each part, so

$$
M(\mathbf s) = M(\boldsymbol\eta_1) \cap M(\boldsymbol\eta_2) ,
$$

the intersection of the groups of the two directions, each the group of a
printed row or a conjugate of it (in the frame of the cluster).
Two copies of one irrep carry the same matrices $D(g)$, so for them
$M(\boldsymbol\eta_1) \cap M(\boldsymbol\eta_2) = M(a\boldsymbol\eta_1 +
b\boldsymbol\eta_2)$ for general real $a$, $b$: the group of a general
combination of the two directions, again a row of this irrep up to an
operation of the point group. It is the group of the same row when
$\boldsymbol\eta_1$ and $\boldsymbol\eta_2$ lie in the fixed space of one
row (in particular two copies in the same direction, $\boldsymbol\eta_2
\propto \boldsymbol\eta_1$, keep $M(\boldsymbol\eta_1)$), and of a row of
lower symmetry otherwise. This is what the note says. The intersection is a
subgroup of both groups, so it allows everything that either of them
allows.

**Net and toroidal moments.** The net moment and the toroidal moment of a
configuration,

$$
\mathbf m(\mathbf s) = \sum_i \mathbf s_i , \qquad
\mathbf t(\mathbf s) = \sum_i \mathbf r_i \times \mathbf s_i ,
$$

transform as

$$
\mathbf m\bigl(\Gamma(g)\mathbf s\bigr) = \det(R)\,R\,\mathbf m(\mathbf s) , \qquad
\mathbf t\bigl(\Gamma(g)\mathbf s\bigr) = R\,\mathbf t(\mathbf s)
$$

(with $R\mathbf a \times R\mathbf b = \det(R)\,R\,(\mathbf a \times
\mathbf b)$), and both change sign under θ: $\mathbf m$ is a time-odd axial
vector, $\mathbf t$ a time-odd polar vector. Both maps commute with the
group, so by Schur's lemma $\mathbf m$ vanishes on the copies of every
irrep that is not contained in the axial vector, and $\mathbf t$ on those
of every irrep not contained in the polar vector. In the icosahedral group
these are all irreps but T1g (= (Rx, Ry, Rz)) and all but T1u (= (x, y, z)).
A row of T2g that allows a net magnetization therefore describes a secondary
effect: a configuration of the T2g copy alone has $\mathbf m = 0$, but its
group M leaves a T1g configuration invariant, which can be added without
lowering the symmetry. This is the sense of "allowed by symmetry is not
present in this configuration" in the note. Testsuite section 07-10 checks,
for every printed row of the clusters of the example directory, that the
configurations with the symmetry M (in the whole $3N$-dimensional space)
have net moments that span exactly the printed directions of the
magnetization, and toroidal moments inside the printed directions; for the
seven clusters of the example directory the toroidal moments span them as
well.

### The axes of the note

The words `along z`, `in the xy plane`, `along [0 1 tau]` of the rows refer
to the standard setting of the point group: for the 97 non-crystallographic
point groups the setting of `crystod-group --table --pg PG`; for the 32
crystallographic point groups the standard Cartesian axes of the reference
space group of `crystod-mag --pg PG`, which are the axes of `crystod-group
--tensor --pg PG` (the unique axis of 2, m and 2/m is y; the twofold axes of
−6m2 lie along y and its images under the threefold rotation). The molecule
can be given in any orientation, and `crystod-mol` names its irreps through
its own identification of the operations of the molecule with the classes of
the table. The program
therefore determines a proper rotation $Q$ such that

1. $Q R Q^{\mathsf T}$ is an operation of the molecule, in the frame of the
   block `* Target sites *`, for every operation $R$ of the standard setting,
   and
2. under $g = Q R Q^{\mathsf T}$ every irrep of the decomposition has the
   characters that the irrep of the same name has under $R$ in the table
   (B1 and B2, the three B irreps of D2 and D2h, `'` and `''`, g and u
   included).

$Q$ is the identity whenever the identity satisfies both; then the note says
`The directions of the allowed quantities hold in the Cartesian axes of the
target sites, ...`. Otherwise the note gives the columns of $Q$, the axes of
the standard setting written in the frame of the target sites with three
decimals, `x' = [...], y' = [...], z' = [...]`. A direction
$\mathbf d = (d_x, d_y, d_z)$ of a row is, for the molecule as printed,

$$
Q\,\mathbf d = d_x\,\mathbf x' + d_y\,\mathbf y' + d_z\,\mathbf z' .
$$

The choice when the identity fails is deterministic: the candidates are the
rotation of `crystod-mol`'s own identification of the operations (the
identity with `--align`) composed with the operations of the table, tried
from the one closest to the identity (largest trace); the first that
satisfies both conditions is $Q$. With `--align` the target sites are
printed in the standard setting and, in every run of the example directory,
the note names the Cartesian axes.

**The Gd5 pentagon as given.** `XYZ_Gd5_pentagon.xyz` has Gd1 on +y, so the
twofold axis C2' that the table puts along x is not an axis of this input.
Without `--align` the rows are the same as with it, and the note ends with

```bash
crystod-mol --xyz XYZ_Gd5_pentagon.xyz --element Gd --axial --magnetic
```

```
* Target sites (Gd, 5 sites; center-of-mass frame) *
Gd1: (-0.000000,  3.062343,  0.000000)
Gd2: (-2.912461,  0.946316,  0.000000)
Gd3: (-1.800000, -2.477487,  0.000000)
Gd4: ( 1.800000, -2.477487,  0.000000)
Gd5: ( 2.912461,  0.946316,  0.000000)
...
E1''(0,a)        m'm'2     4      10
E1''(a,0)        m'm2'     4      10
E1''(a,b)        m'        2      20
...
E1''(0,a)        along x            none             along x                3 components
E1''(a,0)        along y            along z          along x                2 components
...
configuration shows; a quantity of another irrep is a secondary effect. The directions of the
allowed quantities hold in the axes x' = [ 0.951 -0.309  0.000], y' = [ 0.309  0.951  0.000],
z' = [ 0.000  0.000  1.000] (frame of the target sites), the standard setting of -10m2. crystod-mag
--pg -10m2 --irrep IR explains the symbols.
```

$\mathbf x'$ lies at the azimuth −18°, on the line through the centre and
Gd2 (azimuth 162°): the twofold axis through Gd2 is the x axis of the
table. `along x` in the row E1''(0,a) therefore means a moment along the
twofold axis through Gd2, and `along y` in E1''(a,0) a moment along
$\mathbf y'$ (azimuth 72°), normal to the mirror that contains that axis.
To read the words of the rows as plain Cartesian directions, run the
cluster with `--align`: the target sites are then printed in the standard
setting (Gd4 on −x) and the note says

```
configuration shows; a quantity of another irrep is a secondary effect. The directions of the
allowed quantities hold in the Cartesian axes of the target sites, which are the axes of the
standard setting of -10m2. crystod-mag --pg -10m2 --irrep IR explains the symbols.
```

In that run the first two E1'' SALCs are the uniform configurations along x
and y. The one along x keeps m'm'2 and belongs to the row E1''(0,a), not to
(a,0): the components of a direction do not follow the order of the SALCs.
The square antiprism `XYZ_Gd8_antiprism.xyz` (−82m) is the same case: its
twofold axes lie at the azimuths 22.5°, 67.5°, 112.5° and 157.5° of the
input, and the note gives $\mathbf x' = [0.924\ 0.383\ 0]$.

**Several rows with one symbol: the Gd4 rectangle (mmm).** The rectangle
lies in the xy plane with its long side (5.6 Å) along x of the input.

```bash
crystod-mol --xyz XYZ_Gd4_rectangle.xyz --element Gd --axial --magnetic
```

```
...
* SALCs (axial-vector axes = input Cartesian axes) *
Ag: [Rz(Gd1) - Rz(Gd2) + Rz(Gd3) - Rz(Gd4)]
B1g: [Rx(Gd1) + Rx(Gd2) + Rx(Gd3) + Rx(Gd4), Ry(Gd1) - Ry(Gd2) + Ry(Gd3) - Ry(Gd4)]
B2g: [Rz(Gd1) + Rz(Gd2) + Rz(Gd3) + Rz(Gd4)]
B3g: [Ry(Gd1) + Ry(Gd2) + Ry(Gd3) + Ry(Gd4), Rx(Gd1) - Rx(Gd2) + Rx(Gd3) - Rx(Gd4)]
...

* Magnetic point groups of the spin configurations *
irrep            subgroup  order  index
Ag(a)            mmm       8      2
B1g(a)           m'm'm     8      2
B2g(a)           m'm'm     8      2
B3g(a)           m'm'm     8      2
Au(a)            m'm'm'    8      2
B1u(a)           m'mm      8      2
B2u(a)           m'mm      8      2
B3u(a)           m'mm      8      2

* Allowed by symmetry *
irrep            net magnetization  toroidal moment  electric polarization  magnetoelectric
Ag(a)            none               none             none                   none
B1g(a)           along z            none             none                   none
B2g(a)           along y            none             none                   none
B3g(a)           along x            none             none                   none
Au(a)            none               none             none                   3 components
B1u(a)           none               along z          none                   2 components
B2u(a)           none               along y          none                   2 components
B3u(a)           none               along x          none                   2 components
...
allowed quantities hold in the axes x' = [ 0.000  1.000  0.000], y' = [ 0.000  0.000  1.000],
z' = [ 1.000  0.000  0.000] (frame of the target sites), the standard setting of mmm. crystod-mag
--pg mmm --irrep IR explains the symbols.

Conventions and validation: the magnetic isotropy subgroups of the ISOTROPY
...
```

`crystod-mol` puts the twofold axis C2 of D2h (z of the table) along the
long side, so the axes of the note are a permutation of the Cartesian axes:
$\mathbf x'$ = y, $\mathbf y'$ = z, $\mathbf z'$ = x of the input. B1g, B2g
and B3g all print m'm'm, and B1u, B2u and B3u all print m'mm: for a
crystallographic point group the symbol is the point-group part of the BNS
symbol, which names the type of M (section 05-12-B). The rows are told apart
by the directions of the allowed quantities. The first SALC of B1g, all
spins along x of the input, has its moment along $\mathbf z'$ (`along z`);
the uniform configurations along z and y of the input (B2g, the first of
B3g) have theirs along $\mathbf y'$ and $\mathbf x'$.

### The Gd12 icosahedron, row by row

The icosahedral group m-3-5 contains the inversion, and every irrep is
even (g) or odd (u) under it: $D(\bar 1) = \pm 1$. Every M of a g irrep
therefore contains the inversion $\bar 1$, every M of a u irrep contains
$\theta\bar 1$ ($\bar 1'$). Under $\bar 1$ a polar vector changes sign and an
axial one does not; θ reverses the time-odd quantities. Hence:

| irreps | element of every M | can be allowed | never allowed |
|---|---|---|---|
| T1g, T2g, Gg, Hg | $\bar 1$ | net magnetization | toroidal moment, electric polarization, magnetoelectric effect |
| Au, T1u, Gu, Hu | $\bar 1'$ | toroidal moment, magnetoelectric effect | net magnetization, electric polarization |

From the 46 printed rows:

- **Ferromagnetic rows.** The five rows of T1g, the irrep of the uniform
  configurations (the first T1g copy, polynomial degree 0), allow a net
  magnetization along the direction of the order parameter: along a fivefold
  axis (-5m', 12 domains), a threefold axis (-3m', 20), a twofold axis
  (m'm'm, 30), in the plane normal to a twofold axis (2'/m', 60) or in any
  direction (-1, 120). A configuration with a net moment exists only in the
  T1g copies. The five rows of T2g, six of the eight rows of Gg and four of
  the seven rows of Hg allow a magnetization as a secondary effect: 20 rows
  in all.
- **Toroidal rows.** The five rows of T1u, the irrep of the whirls
  $\mathbf s_i = \mathbf e \times \mathbf r_i$ (section 07-05), allow a
  toroidal moment along the direction of the order parameter; six rows of Gu
  and four of Hu allow one as a secondary effect: 15 rows.
- **Magnetoelectric rows.** All 21 rows of the u irreps allow the linear
  magnetoelectric effect. Au, the radial (hedgehog) configuration, keeps the
  whole rotation group unprimed and every improper element primed,
  m'-3'-5' (index 2), with one component: $\alpha_{ij} = \alpha\,\delta_{ij}$
  (section 05-12-C).
- **Rows that allow nothing.** Gg(a,0,0,0) (m-3), Gg(a,(-1 + 2tau) a,0,0)
  (-3m), Hg(12a,0,(-1 + 2tau) a,0,3a) (-5m), Hg(a,a,0,a,0) (-3m) and
  Hg(0,0,a,0,b) (mmm): their M has no primed element, so the time-odd
  quantities would have to be invariant under a group that contains the
  inversion and, here, enough rotations to leave no axial vector invariant.
  These five configurations are fully compensated in the four quantities.
- No row allows an electric polarization.

**Whirling configurations.** Section 07-05 names the rare-earth icosahedra
of quasicrystal approximants as clusters of this kind. A configuration in
which every spin is tangential to the cluster is described here by geometry
and symmetry only. The rigid whirl $\mathbf s_i = \mathbf e \times
\mathbf r_i$ about a unit vector $\mathbf e$ has no net moment and the
toroidal moment

$$
\mathbf t = \sum_i \mathbf r_i \times (\mathbf e \times \mathbf r_i)
= \sum_i \bigl( |\mathbf r_i|^2\,\mathbf e - (\mathbf r_i \cdot \mathbf e)\,\mathbf r_i \bigr)
= \tfrac{2}{3} \sum_i |\mathbf r_i|^2\,\mathbf e ,
$$

because $\sum_i \mathbf r_i \mathbf r_i^{\mathsf T} = \tfrac13 \sum_i
|\mathbf r_i|^2\,\mathbb 1$ for an orbit of the icosahedral group (the only
invariant symmetric tensor of rank 2 is a multiple of the identity); for the
Gd12 file (edge 5.0 Å) $\sum_i |\mathbf r_i|^2 = 271.35$ Å² and
$|\mathbf t| = 180.90$ Å². The rows of T1u give its symmetry:

| whirl about | row | M | index | toroidal moment | magnetoelectric |
|---|---|---|---|---|---|
| a fivefold axis | T1u(0,a,tau a) | -5'm | 12 | along the axis | 1 component |
| a threefold axis | T1u(a,0,(1 + tau) a) | -3'm | 20 | along the axis | 1 component |
| a twofold axis | T1u(0,0,a) | m'mm | 30 | along the axis | 2 components |

A whirl about another axis falls into the rows T1u(0,a,b) or T1u(a,b,c). A
configuration that combines a whirl with a configuration of another irrep
(Gu, Hu, or a g irrep) keeps the intersection of the two groups, which
allows everything that either row allows: a whirl about a fivefold axis
(-5'm) combined with a uniform moment along the same axis (-5m') keeps only
the elements that carry the same prime in both, the five rotations about
the axis and the five twofold axes normal to it combined with θ (52', order
10), which allows the magnetization and the toroidal moment along the axis
together.

### An axial cluster: the Gd7 ring

`crystod-mol --xyz XYZ_Gd7_ring.xyz --element Gd --axial --magnetic` (the
regular heptagon of section 07-07, −14m2, given in the standard setting)
prints 21 rows for the 9 irreps of `Gamma = 1(A2') + 1(E1') + 1(E2') +
1(E3') + 1(A1'') + 1(A2'') + 2(E1'') + 2(E2'') + 2(E3'')`:

```
A2'(a)           -14m'2'   28     2
...
A1''(a)          -14'm'2   28     2
A2''(a)          -14'm2'   28     2
...
A2'(a)           along z            none             none                   none
...
A1''(a)          none               none             none                   2 components
A2''(a)          none               along z          none                   1 component
```

A2' is the ferromagnet along the sevenfold axis; A1'' (the radial
arrangement in the plane) and A2'' (the whirl $\mathbf e_z \times \mathbf r$,
toroidal moment along z) are fully compensated and allow the
magnetoelectric effect with 2 and 1 components. Each E irrep has three rows
(index 14, 14 and 28). Every row of the two-dimensional irreps E1', E2',
E3', E1'', E2'' and E3'' allows an electric polarization in the plane (along
x for the rows (a,0) and (0,a), in the xy plane for (a,b)); the rows of the
one-dimensional irreps A2', A1'' and A2'' allow none. The absence of the
inversion in −14m2 is necessary for a polarization, not sufficient.

### The page of `--visualize`

With `--visualize`, `--magnetic` turns the table of the viewer page of
section 07-05 (*SALC basis (click to show)*) into the three columns
Mode | Irrep (order parameter) | Subgroup. A **mode** is one copy of an
irrep of `Gamma`, an irreducible invariant subspace of the spin
configurations: the copies are numbered over the irreps in the order of
`Gamma` and, within an irrep, in the order of the degrees of
`* Polynomial degree *` (the Gd12 icosahedron: mode 1 = T1g of degree 0,
mode 2 = T1g of degree 2, mode 3 = T2g, ..., mode 10 = Hu of degree 3). A
degree step that holds several copies of a multi-dimensional irrep is split
into copies by the configurations of a direction with one free parameter
(for a row that holds a pair of complex-conjugate irreps, one copy after the
other). Every mode lists the rows of its irrep as the terminal prints them,
the label and the magnetic point group M (58 rows for Gd12: T1g and Hu
twice), and a click on a row draws the spin configuration of that copy along
that direction: a configuration of the copy that every element of M keeps
(an element without prime leaves it unchanged, a primed one reverses every
spin). A direction with one free parameter has one such configuration up to
a factor; a direction with more (`T1g(0,a,b)`, `Hg(a,b,c,d,e)`) is drawn by
one general configuration of it: of 20 fixed combinations of the canonical
basis of those configurations (five sets of unequal weights, four sign
patterns), the one that keeps exactly M and lies farthest from every
configuration of a larger group, measured on the printed numbers (no random
numbers: the page is the same on every run). Every drawn configuration is
checked, on the printed numbers, to keep exactly M, no larger group. The
configuration of every row is scaled so that its longest site vector is 1
(three decimals), so that every row is drawn with the longest arrow of the
page. The
title of the view names the mode, the row, M and the degree
(`Mode 2 T1g(0,0,a) — m'm'm · degree 2`). Without `--magnetic`, and when the
terminal prints the sentence instead of the blocks (a linear molecule), the
page is the one of section 07-05.

### Relation to `crystod-mag --pg` and to `--axial`

- **`crystod-mag --pg PG --irrep IR`** (section 05-12) prints the same rows
  for the point group alone: the list of the magnetic point groups of PG,
  the rows of every irrep in the basis of its matrices, and the rules of the
  symbols. `--magnetic` takes from it the rows of the irreps that the spin
  configurations of the cluster contain, in the order of `Gamma`, and adds
  the frame of the molecule. In Python the rows are
  `crystod.mag.magnetic_point_groups(PG, IR).rows` (section 05-12);
  `crystod-mol` adds no function of its own (the configurations of the
  page of `--visualize` come from
  `crystod.molecular_salc.magnetic_arrow_modes`).
- **`--axial`** (section 07-05) classifies the spin configurations by the
  irreps of the point group of the cluster; without `--magnetic` its output
  is unchanged, byte for byte. `--magnetic` adds the time reversal: the
  magnetic point group of each direction and what it allows.

:::{dropdown} Options and limits

**Options and limits.**

- `--magnetic` needs `--axial` (and with it `--element`); otherwise the
  parser stops with exit status 2:
  `crystod-mol: error: --magnetic is only available with --axial (the spin configurations), e.g. --element Gd --axial --magnetic.`
- With `--align`, `--show-matrix`, `--visualize` (`-o`, `--bond`) the blocks
  are printed in the terminal output and in the saved report; with
  `--visualize` the viewer page lists the order-parameter rows (see
  [The page of `--visualize`](#the-page-of---visualize)).
- A linear molecule (C\*v, D\*h) gets one sentence in place of the blocks,
  with exit status 0 and the rest of the output unchanged:
  `--magnetic: the magnetic point groups of the spin configurations are not available for the linear point group D*h (crystod-mag --pg serves the 129 point groups of crystod-group --isotropy --pg).`
  (`crystod-mol --xyz XYZ_CO2.xyz --element O --axial --magnetic` with the
  file of section 07-09).
- A principal axis of order 19 or more is refused by `--axial` itself, as in
  section 07-07 (`ERROR: the SALC analysis supports the point groups ...`).
- Magnetic point groups only: no magnetic space groups, no spin groups and
  no double-valued irreps; the rows describe the symmetry of a configuration,
  not its energy.

:::
