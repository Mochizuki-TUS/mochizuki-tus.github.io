# Theoretical background

This page collects the group theory behind the outputs of CrystOD. Its first
part is the shared basis of every command: the representation matrices of the
symmetry operations, the characters that reduce them to irreducible
representations, the projection operator that turns an irrep into an actual
symmetry-adapted function, and the rules that fix the irrep labels. The later
parts give, command by command, the background of the individual features —
the derivations, conventions and validations that the command pages leave out
so that they can show plainly what goes in and what comes out.

*Example directory: `example/01-01_wigner_d` (testsuite section 01-01); after pip install: `crystod-example 01-01`*

```{note}
The basics below are theoretical background, **not a command-line mode**:
there is no CLI flag for them. Everything described here is what CrystOD evaluates
internally every time one of the commands is executed; the machinery is exposed
through the Python API only (`crystod.operations.wigner_D_real`). No prior
familiarity with group theory is assumed.
```

## How to read this page

Each command page answers *what to give, what to run and what comes out*; its
**Theory** boxes lead here for the *why*. If group theory is new to you, read
the basics first — they explain the notions that every output uses. The
background of the single features follows, one part per command, in the order
of the Commands menu.

| part | background for |
|---|---|
| [What is a representation matrix?](#what-is-a-representation-matrix) to [Irrep labels and the frame of a structure](#irrep-labels-and-the-frame-of-a-structure) | every command: representation matrices, characters, the projection operator, the irrep labels and the frame they refer to |
| [crystod](#crystod-crystal-orbitals-bands-and-response-tensors) | spin configurations, double-valued irreps, band irreps from a WAVECAR, electronic band unfolding, dipole selection rules, response tensors, the SALC viewer |
| [crystod-group](#crystod-group-products-correlations-and-invariants) | direct products and character tables, symmetrized squares and Jahn-Teller modes, ligand fields, the crystal-field levels of J multiplets, basis functions, property tensors, correlation and compatibility, Landau invariants, multi-electron terms, CIF settings, spin-orbit compatibility, the point-group tables in Bethe notation, the icosahedral groups, the pentagonal point groups |
| [crystod-bz](#crystod-bz-brillouin-zones-and-special-k-points) | the Brillouin-zone polyhedron, the ISO-IR special points, supercell folding |
| [crystod-phonon](#crystod-phonon-lattice-vibrations) | phonon labels, IR and Raman activity, mode effective charges, Raman tensors, modulation, vibration bases, phonon unfolding, the mode viewer, mode-resolved force constants and irrep-resolved Hessians |
| [crystod-mag](#crystod-mag-magnetic-structures) | spin bases as axial-vector SALCs, magnetic space groups, collinear classes and altermagnets |
| [crystod-md](#crystod-md-molecular-dynamics-trajectories) | displacement parameters and mode amplitudes from a trajectory |
| [crystod-mol](#crystod-mol-molecules) | molecular SALCs, fivefold point groups, spin configurations on a cluster, exact characters and ring levels of the axial point groups up to an 18-fold axis, molecular vibrations, the linear groups C∞v and D∞h |
| [crystod-xrd](#crystod-xrd-diffraction-patterns) | superlattice reflections of a distorted structure |
| [crystod-slab](#crystod-slab-surface-slabs) | slab construction, polar slabs, families of Miller indices |

Two more theory pages hold the background of two larger subjects:
[How the orbital diagrams are computed](theory-orbital-diagrams.md) (the
numerical engines of `crystod --diagram` and `crystod-mol --diagram`) and
[Order parameters and isotropy subgroups](theory-isotropy-subgroups.md)
(isotropy subgroups, the symmetry-mode analysis, magnetic isotropy subgroups).

## What is a representation matrix?

Take a symmetry operation of a crystal — say a 90-degree rotation about the z
axis, `C4z` (x -> y, y -> -x, z -> z). Apply it to the three p orbitals, which
have the same shapes as the functions x, y, z:

- p_x -> p_y, p_y -> -p_x, p_z -> p_z.

Each orbital turns into a *linear combination* of the orbitals of the same
shell. Collecting the coefficients into a matrix gives the **representation
matrix** `D(R)` of the operation on that shell. CrystOD writes the image of the
j-th orbital into the j-th **column**: `f_j(R^-1 r) = sum_i D[i, j] f_i(r)`,
the convention in which `D(AB) = D(A) D(B)` (the transpose, with the images in
the rows, is `D(R^-1)`). For p orbitals the matrix is then simply the 3x3
rotation matrix itself; its first column says p_x -> p_y:

```
D^(1)(C4z) =  [ 0 -1  0 ]      (basis order: x, y, z;
              [ 1  0  0 ]       column j = image of orbital j)
              [ 0  0  1 ]
```

For d orbitals the same idea gives a 5x5 matrix. Under `C4z`:
xy -> -xy, yz -> -xz, z^2 -> z^2, xz -> yz, x^2-y^2 -> -(x^2-y^2), so, with
the same column convention (the yz column holds -1 in the xz row, the xz
column +1 in the yz row),

```
D^(2)(C4z) =  [-1  0  0  0  0 ]      (basis order: xy, yz, z^2, xz, x^2-y^2;
              [ 0  0  0  1  0 ]       column j = image of orbital j)
              [ 0  0  1  0  0 ]
              [ 0 -1  0  0  0 ]
              [ 0  0  0  0 -1 ]
```

These matrices for the orbital shells (any `l`) are the **Wigner D matrices**
on real spherical harmonics. `crystod.operations.wigner_D_real(l, R)` returns
them for an arbitrary O(3) operation `R` (rotation, rotoinversion, or mirror):

```python
import numpy as np
from crystod.operations import wigner_D_real

c4z = np.array([[0.0, -1.0, 0.0], [1.0, 0.0, 0.0], [0.0, 0.0, 1.0]])

wigner_D_real(1, c4z)           # l = 1 (p): equals the 3x3 rotation matrix itself
wigner_D_real(2, c4z)           # l = 2 (d): the 5x5 matrix above
np.trace(wigner_D_real(2, c4z)) # character of C4z on the d shell: -1
wigner_D_real(3, -np.eye(3))    # inversion: (-1)^l x identity (parity), here -1 x 1(7)
```

Key properties (verified in testsuite section 01-01):

- for proper rotations at `l` = 1 the matrix equals `R` itself;
- inversion is represented by `(-1)^l` times the identity — even shells
  (s, d, ...) are unchanged, odd shells (p, f, ...) flip sign (the *parity* of
  the orbital);
- the map is a group homomorphism, `D(AB) = D(A) D(B)` — performing two
  operations in sequence is the same as multiplying their matrices;
- all matrices are orthogonal, `D D^T = 1`.

## How CrystOD computes D for any l

Rotation matrices act directly on (x, y, z), so `l` = 1 is trivial — but how do
we get the 5x5, 7x7, ... matrices for d, f, ... shells without working out every
monomial by hand? CrystOD follows the classic quantum-mechanics route
(prototyped in `matsym/wigner_d.ipynb` by Hiroki Koiso):

1. **Split off the inversion.** Any O(3) operation is a proper rotation times
   (possibly) the inversion: `R = det(R) x R_proper`. Work with the proper
   rotation `R_proper = det(R) R` first.
2. **Convert the rotation to Euler angles** (alpha, beta, gamma) in the ZYZ
   convention.
3. **Evaluate Wigner's formula** for the complex D matrix `D^(l)(alpha, beta,
   gamma)` — the standard result for how the complex spherical harmonics
   `Y_l^m` (m = -l..l) transform under rotations. This works for *any* l.
4. **Change basis from complex to real orbitals.** The real orbitals are fixed
   linear combinations of `Y_l^m` (e.g. `p_x = (Y_1^-1 - Y_1^1)/sqrt(2)`), so a
   unitary matrix `C` converts the complex D matrix to the real-orbital one:
   `D_real = C D_complex C^-1`.
5. **Restore the parity.** If the original operation was improper
   (`det(R) = -1`), multiply by the inversion eigenvalue `(-1)^l`.

The production implementation in `crystod/operations.py` performs these steps
in pure NumPy (no symbolic algebra), with the orbital ordering
p: (x, y, z) / d: (xy, yz, z^2, xz, x^2-y^2) / f: (7 components).

## From matrices to irreps: characters and the reduction formula

The trace of a representation matrix, `chi(R) = tr D(R)`, is called the
**character** of the operation. Characters are the workhorse of applied group
theory because they do not depend on the basis choice, and because tabulated
**character tables** list the characters `chi_Gamma(R)` of each *irreducible
representation* (irrep) Gamma — the elementary building blocks into which any
representation decomposes. The number of times an irrep appears is given by the
reduction formula

```
n_Gamma = (1/|G|) * sum_g  chi_Gamma(g)* chi(g),
```

an average over all `|G|` operations of the group. A complex-conjugate pair
stored as one real irrep in the point-group tables (such as `Eg` of `-3` or
`m-3`) has norm `sum_g |chi_Gamma(g)|^2 = 2|G|`, so the reduction divides by
the norm of each irrep rather than by `|G|`. This is exactly how the
ligand-field splitting of `crystod-group --ligand-field` (section 02-17) works:
the characters of the d shell in the
m-3m field, `chi(g) = tr D^(2)(g)`, reduce to `Eg + T2g` — the familiar
two-below-three splitting of d orbitals in an octahedral crystal field.

In a crystal, a space-group operation `g = {R | t}` does two things to an
atomic orbital: it moves the atom to a symmetry-equivalent site, and it mixes
the orbital components on that site with `D^(l)(R)`. The character of the
crystal-orbital representation at a k point is therefore the trace of
`D^(l)(R)` summed over the atoms that `g` maps onto themselves (modulo a
lattice translation), weighted by the Bloch phase `exp(-ik.t)` of that
translation. Reducing these characters against the little-group character table
gives the irrep content printed by the SALC analysis and the crystal-orbital
diagrams of `crystod` (sections 01-02 and 01-03).

## From irreps to basis functions: the projection operator

Knowing *how many times* an irrep appears is half the story; the other half is
*what the symmetry-adapted functions look like*. They are extracted with the
**projection operator**

```
P^(Gamma) = (d_Gamma/|G|) * sum_g  chi_Gamma(g)* O(g),
```

where `O(g)` is the representation matrix of `g` on some convenient trial basis
and `d_Gamma` is the irrep dimension. Applied to a trial function, `P^(Gamma)`
kills every component except the part transforming as Gamma.

The workflow — prototyped in `matsym/get_basis_functions.ipynb` by Hiroki
Koiso — is the engine of `crystod-group --basis` / `--generate-basis`
(sections 02-15 and 02-16 of `crystod-group`):

1. get the symmetry operations from **spglib** and the irreps from **spgrep**;
2. build the representation matrices `O(g)` of the trial basis — for the linear
   monomials (x, y, z) these are the rotation matrices themselves; for the
   quadratic monomials (x^2, y^2, z^2, xy, yz, zx) a 6x6 matrix follows from
   substituting the rotated coordinates into each monomial, and so on;
3. project with `P^(Gamma)` (spgrep's `project_to_irrep`) and read off the
   symmetry-adapted polynomials — e.g. in m-3m the quadratic monomials separate
   into `x^2+y^2+z^2` (A1g), `(2z^2-x^2-y^2, x^2-y^2)` (Eg), and
   `(xy, yz, zx)` (T2g).

It is worth *looking* at the matrices of step 2 before projecting. The two
galleries below (regenerated from the notebook by
`doc/make_rep_matrix_figures.py`) show `O(g)` for **all 48 operations** of the
Pm-3m point group of ScF3 at the Gamma point — one small panel per operation,
with red = +1, blue = -1, white = 0.

```{figure} images/rep_matrices_linear.png
:name: fig-rep-linear
:width: 85%

The 48 representation matrices on the linear basis (x, y, z) — i.e. the 3x3
rotation matrices themselves. Red = +1, blue = -1, white = 0.
```

Two things are immediately visible. First, every panel has exactly one colored
cell per row and per column: for a high-symmetry (cubic) group the operations
do nothing more exotic than **permute the basis functions and flip signs** —
these are *signed permutation matrices* (the first panel, the identity, is the
plain red diagonal). Second, no single monomial stays put in every panel, which
is the visual way of saying that x, y, z individually are *not*
symmetry-adapted: they mix, and only the projection operator can disentangle
the combinations that transform cleanly.

```{figure} images/rep_matrices_quadratic.png
:name: fig-rep-quadratic
:width: 85%

The same 48 operations on the quadratic basis (x^2, y^2, z^2, xy, yz, zx) —
now 6x6 signed permutation matrices.
```

The quadratic gallery shows one more feature: a **block structure**. The
upper-left 3x3 block (x^2, y^2, z^2) and the lower-right 3x3 block
(xy, yz, zx) never mix — a rotation can turn x^2 into y^2, or xy into -yz, but
never a square into a product. Note also that the squares block is *always
red*: a square can never acquire a minus sign, which is why the totally
symmetric average `x^2+y^2+z^2` (A1g) survives. The projection operator is
nothing but a weighted average of these 48 panels — multiply each panel by the
irrep character `chi_Gamma(g)*` and sum — and the block structure you see here
is exactly what reappears in the result: the squares block yields
`A1g + Eg`, the products block yields `T2g`, reproducing step 3 above (and the
`crystod-group --generate-basis --order 2` output of section 02-16 of
`crystod-group`).

The SALCs of the main `crystod` command and of its SALC viewer (section 01-06 of
`crystod`) come from the *same* projection with
the trial basis replaced by the atomic orbitals on all symmetry-equivalent
sites — `O(g)` then combines the site permutation, the Bloch phases, and
`D^(l)(R)` from [How CrystOD computes D for any l](#how-crystod-computes-d-for-any-l) above. And replacing `D^(1)(R) = R` by the
axial-vector
representation `det(R) R` (magnetic moments do not flip under inversion) turns
the same machinery into the spin-multipole bases of `crystod-mag` (section 05-02).

*Further reading:* B. Souvignier, "Representations of crystallographic groups"
([MaThCryst summer school notes, Nancy 2010](https://www.crystallography.fr/mathcryst/pdf/nancy2010/Souvignier_irrep_slides.pdf));
the spgrep documentation, e.g. the
[symmetry-adapted tensor example](https://spglib.github.io/spgrep/examples/symmetry_adapted_tensor.html).
Run `python demo_wigner_d.py` in `example/01-01_wigner_d` for a printed walk-through.

## Irrep labels and the frame of a structure

Every space-group irrep label that CrystOD prints — the SALC analysis,
`--atomic-orbital` and `--diagram` of `crystod`, `crystod-phonon --irreps`,
`--vibration`, `--vector` and `--modulation`, `crystod-mag` and the
space-group modes of `crystod-group` — comes from the bundled ISO-IR tables of
the ISOTROPY Software Suite (Miller-Love convention: `GM4-`, `R5-`, `DT5`,
`LD3`). The small irreps themselves are computed by spgrep, and each one is
named by comparing its characters with the tabulated characters at its k
point. The tables hold no double-valued irreps; those of a spin-orbit
treatment (`crystod --spinor`, `--extract-irrep` and the overlap engine on
spin-orbit runs) are named from the single-valued labels of the same k point,
with the numbering of Bradley & Cracknell (1972), Table 6.5, apart from two
stated exceptions
([Double-valued irreps](#double-valued-irreps-and-their-names-crystod---spinor)), so they
follow the same frame; they are fixed at the representative arm of the star
of k and carried to the other arms by conjugation, so that, like the
single-valued labels, they do not depend on the arm.

A label is defined only relative to a description of the crystal in the
ISO-IR standard setting, and the setting leaves a choice. Moving the origin to
another point of the same site symmetry (Sr or Ti at the origin of Pm-3m, Si
on Wyckoff 8a or 8b of Fd-3m) or turning the axes by a lattice rotation that
maps the space group onto itself (the sixfold axis of P-6m2, the twofold axis
that reverses the polar axis of P4) gives another standard description — an
element of the Euclidean normalizer of the group — and it permutes labels at
zone-boundary points: the octahedral tilt of SrTiO3 is `R5-` with Sr at the
origin and `R4+` with Ti at the origin. CrystOD fixes the frame by three
rules, so that one structure gets one set of names in every command:

1. **A cell that is already in the ISO-IR setting keeps its own axes and
   origin**: the conventional cell, its primitive cell in the standard
   centring, and a diagonal supercell of either (n1 x n2 x n3 multiples of its
   axes with the same origin, of any size). The setting chosen in the input
   file is respected.
2. **Any other cell gets a canonical frame of the crystal** (a shifted origin,
   rotated or re-based axes, a non-diagonal supercell such as sqrt2 x sqrt2 x
   1, a supercell of such a cell). The candidates are spglib's standard frame
   composed with the proper lattice rotations that map the group onto itself
   and with the origin shifts of the normalizer; frames that keep the cell's
   own origin are preferred when there are any (when that origin is the
   origin of a standard description, such as Sr or Ti in SrTiO3); among the
   candidates the one with the smallest sorted list of atomic positions is
   taken, coordinates being compared, and reduced into the unit cell, at
   0.71, 0.071 and 0.0071 times the symmetry tolerance (not round multiples
   of it, so that coordinates given to a few decimals cannot fall exactly on
   a level). Along a polar axis, where the origin is free, it is put on an
   atom of the species with the smallest atomic number (centring copies
   included).
3. **A working cell derived from the input cell** (phonopy's primitive cell,
   the spglib standardization) **inherits the frame of the input cell**.

| input | rule | labels |
|---|---|---|
| `221_PPOSCAR_SrTiO3` (Sr at the origin) | 1 | R tilt `R5-` |
| the same with Ti at the origin | 1 | R tilt `R4+` |
| the same shifted by (0.1234, 0.2345, 0.3456) | 2 | R tilt `R4+` (Ti at the origin) |
| `221_PPOSCAR_ScF3` with the empty cube centre at the origin | 1 | R spaces `R2-`, `R3-`, `R4-`, `R5+`, `R5-` (Sc at the origin: `R1+`, `R3+`, `R4+`, `R4-`, `R5+`) |
| 2x2x2 and 2x1x1 supercells of `221_PPOSCAR_SrTiO3` | 1 | Ti d at R `R3- + R4-`, as the cell |
| 2x2x1 supercell of MoS2 (P-6m2) | 1 | Mo d at M `M1..M4` and at L `L1..L4`, as the cell |
| sqrt2 x sqrt2 x 1 supercell of `221_PPOSCAR_SrTiO3` (rows (1,1,0), (-1,1,0), (0,0,1)), Sr at the origin | 2, own origin kept | R tilt `R5-` |
| the same supercell shifted by (0.1234, 0.2345, 0.3456) | 2 | R tilt `R4+` |
| `131_PPOSCAR_CuO` (P4_2/mmc) and its 1x1x2 supercell | 1 | Cu p at A `A1 + A2 + A4`, at R `R1- + 2 R2- + R3- + 2 R4-` |
| sqrt2 x sqrt2 x 1 supercell of `131_PPOSCAR_CuO`, shifted or not; the shifted cell | 2 | Cu p at A `A1 + A2 + A3`, at R `2 R1+ + R2+ + 2 R3+ + R4+` |

Inputs whose origin is a general point (shifted copies of the crystal) are
therefore labelled in one frame, whatever their shift, orientation, basis or
cell size. An input that is not in the ISO-IR setting but has its origin at
the origin of a standard description keeps that origin under rule 2 and is
named accordingly, so it and a shifted copy of it can name a mode
differently: the unshifted sqrt2 x sqrt2 x 1 supercell of SrTiO3 has the
Sr-origin tilt `R5-`, its shifted copy `R4+`. A diagonal supercell of a cell
in the ISO-IR setting keeps that cell's axes and origin and is labelled like
the cell; a non-diagonal supercell is labelled by rule 2 and can get names
that differ from the cell's by a normalizer element (`A3` for `A4` and `R+`
for `R-` in CuO). Two inputs that are both in the ISO-IR setting but differ by
a normalizer element (Sr or Ti at the origin) name the same mode differently,
so compare labels between inputs given in the same setting.

### k points: star arms, k + G, lines and -k

Any arm of a star and any copy k + G of a k point carry the same name and
labels. On a symmetry line or plane the ISO-IR label depends on the value of
the line parameter, and one k point has one value per arm and per copy k + G.
The label is evaluated at the canonical value, the smallest parameter (the
positive one when the two signs are equally small), so a k point gets the
same label however it is written: `crystod-group --table --sg 216 --kpoint
-1/4 -1/4 0` and `--kpoint 3/4 3/4 0` print the same rows (`DT4` with the
characters 1, -1, -1, 1), because DT of F-43m at the conventional (0,0,-1/2)
is evaluated on the arm (0,0,-a) at a = 1/2. On a line that no symmetry
element reverses (LD of P2_1, DT of P6_3) the two signs belong to different
stars, k and its -k partner (next paragraph).

In a group without inversion the star of -k can differ from the star of k.
At a special point ISO-IR tabulates one of the two (P of I-4, not PA). On a
line, a plane or the general point the ISO-IR entry covers both signs of the
parameter when -k lies on the same line or plane at the opposite parameter
(LD of P2_1 and P4, DT of P6_3, GP), and CrystOD gives the ISO-IR name to the
star at the canonical parameter (the smallest, the positive one first): that
is the name ISOTROPY gives when that parameter value is entered, its
parametrization of every line and plane being the same as that of ISO-IR.
Where -k lies on another line (the line P of P3 through K and H, whose -k
partner runs through K' and H'), both signs of the parameter of P keep the
name P. The other star, the -k partner, is named as the ISOTROPY software
names it in its physically irreducible labels (`P1PA1`, `LD1LE1`, `DT6DU6`,
`GP1GQ1`): LE for LD, DU for DT, SN for SM, GQ for GP, the suffix A for the
other letters (PA, KA, HA, WA, BA, ...), and the suffix C, as ISOTROPY uses
it, for P, B, C, D and E in P3, P3_1 and P3_2, for P and C in P31m and P31c,
for D in P3m1 and P3c1 and for B and E in P-6. The partner irreps carry the
numbers of the tabulated ones and are their complex conjugates: `PA1` is the
complex conjugate of `P1`, `LE1` that of `LD1`. Over all 230 groups these
partners are exactly the k types whose -k lies outside the star.
`crystod -c 82_PPOSCAR_AlPO4 --element Al --orbital p --kpoint -0.25 -0.25
-0.25` prints the k point `PA` and `1.0 [PA2(1)] + 1.0 [PA3(1)] + 1.0
[PA4(1)]`; `crystod-group --table --sg 173 --kpoint 0 0 7/12` prints the k
point `DU` of P6_3 with the rows `DU2`, `DU1`, `DU6`, ..., the conjugates of
`DT2`, `DT1`, `DT6`, ... at (0,0,5/12). `crystod-group --product`, `--parent`
and `--supergroup-cif` use the same names (`M1 x P1 = PA1` in I-42d,
`P1 x X1 = LD1 + LD2 + LE1 + LE2` in I4, the pairs `P1PA1`, `LD1LE1`,
`GP1GQ1`).

Names and labels refer to one frame. The special points of the ISO-IR
tables that a command lists or surveys (`crystod` and `--atomic-orbital`,
`--diagram`, `--visualize` without `--kpoint`, `crystod-phonon --irreps`,
`--vector` and `--subgroup`, the `crystod-mag` survey, and the MCP tools
`crystod_phonon_irreps` and `crystod_crystal_orbital_irreps`) are named in
the frame of the labels, a point that is there the -k partner of a
tabulated one being replaced by its -k; a name given to them (`--kpoint P`,
`--qpoint P`) is resolved in that frame; and coordinates given on the
command line are named by the same labeller. An input outside the ISO-IR
setting can differ from spglib's basis by a normalizer element that turns P
into PA: `82_PPOSCAR_AlPO4` shifted by (0.0731, 0.1593, 0.2417) lists
`P [-0.25, -0.25, -0.25]` above `1.0 [P1(1)] + 1.0 [P2(1)] + 1.0 [P3(1)]`
(Al p), analyzes that point for `--kpoint P`, and names (1/4, 1/4, 1/4)
`PA`, with the labels `PA1`, `PA2`, `PA3`; a species-sorted 2x2x2 supercell
of `143_PPOSCAR_HgBr`, which spglib re-bases to (-b, -a, -c), lists `H` with
`H1 + H2 + H3` as the cell does. Negative coordinates can be given back as
printed, as decimals or as fractions (`--kpoint -1/4 -1/4 -1/4`).

The seekpath lists (`crystod-phonon --vibration`, `crystod-mag --qpoint`,
`crystod --star-of-k` and `--visualize --kpoint`) keep seekpath's names
(`GAMMA`, `H_2`, ...). A seekpath point to which the frame of the labels
gives another ISO-IR type than spglib's frame, in which seekpath names it,
is moved to the point that has that type (the seekpath `P` of the shifted
AlPO4 above is listed at (-1/4, -1/4, -1/4), with P labels), and the
coordinates of a listed point are named as the list names them. The k-path
of `crystod-phonon --irreps --all-irreps` cannot move its endpoints; an
endpoint of that kind is printed with its ISO-IR name (`GM-X-PA-N-...` for
the shifted AlPO4). seekpath's letters are not the ISO-IR names in every
lattice: for a triclinic cell its X, Y, Z, R, T, U and V denote other points
than the ISO-IR letters do. The seekpath `Z` of `1_PPOSCAR_RbBe2F5` is
(-1/2, 0, 0), whose vibrations carry the label `X1`, while `crystod --kpoint
Z` analyzes the ISO-IR Z, (0, 0, 1/2), with `Z1`; give such a point by its
coordinates when the two commands are compared.

### Limits of the frame rules

- Rule 2 keeps the cell's own origin when that origin is the origin of a
  standard description. An unshifted description with rotated or re-based
  axes, or a non-diagonal supercell, can therefore name a mode differently
  from a shifted copy of itself: the sqrt2 x sqrt2 x 1 supercell of SrTiO3
  has the tilt `R5-` with Sr at the origin and `R4+` when shifted. The labels
  agree among descriptions whose origin is a general point.
- Rule 1 follows the axes of the input, including the sense of a polar axis:
  a P4 cell and the same cell with the polar axis reversed, both in the ISO-IR
  setting, exchange the complex pair `GM3`/`GM4`. It also accepts the
  (b, -a, c) setting of the C-centred orthorhombic groups whose symbol that
  exchange leaves unchanged (C222_1, Cmm2, Ccc2, Cmmm and Cccm, SG 21, 35,
  37, 65 and 66): the supercell (a+b, -a+b, c) of the conventional cell is a
  2x2x1 supercell of the primitive cell of that setting, and its names follow
  those axes (`GM3` and `GM4`, for example, exchanged against the standard
  setting).
- A P1 cell is in the ISO-IR setting whatever its axes and origin, and a P-1
  cell whatever its axes when its origin is an inversion centre (rule 1), so
  their k-point names follow the axes of the input. A non-diagonal supercell
  of a P1 cell and a P-1 cell whose origin is a general point take rule 2.
- A double-valued irrep follows the single-valued labels, except within a
  tied complex-conjugate pair (the little co-groups 2, m, 2/m, 32, 3m and
  -3m), whose order is fixed by the axes of the frame (at the representative
  arm of the star; the other arms and k + G inherit it by conjugation). Two
  frames that differ by a normalizer element and give every single-valued
  label the same name can therefore exchange such a pair: a P2/m cell given
  in the basis (-a,-b,c), a P3m1 or P-31m cell translated rigidly (see
  [Double-valued irreps](#double-valued-irreps-and-their-names-crystod---spinor)).
- Near the symmetry tolerance an accidental lattice symmetry (a metric within
  the tolerance of a higher one) can enter or leave the candidates of rule 2
  and switch the canonical frame.
- An orthorhombic group whose symbol is invariant under a cyclic permutation
  of the axes (Pbca) with a = b exactly can still be labelled differently for
  different descriptions: that permutation is not a rotation of the lattice
  and is not among the candidates.

## crystod: crystal orbitals, bands and response tensors

Background for the [crystod](crystod.md) page (sections 01-02 to 01-07). The numerical engines of the crystal-orbital diagram are described in [How the orbital diagrams are computed](theory-orbital-diagrams.md).

### Spin configurations and the axial-vector representation (`crystod --axial`)

*Command:* `crystod --axial` — [Spin configurations](crystod.md#spin-configurations---axial)

Why the spin configurations of the sites of one element decompose as they do,
how their labels are chosen, and how the decomposition is checked. With
`crystod -c POSCAR --element EL --axial` every site of the element carries one
axial vector (Rx, Ry, Rz), a magnetic moment, and the decomposition is that of
the magnetic representation, i.e. the irreps of the spin configurations of
those sites.

The rotation character of the axial vector is that of the p shell times
det(R) (the same on a proper rotation, no sign change on an improper one:
inversion keeps a spin), so on an inversion centre the irreps are those of
`--orbital p` with the parity flipped. This is the axial-vector representation
det(R) R in place of D^(1)(R) = R, described with the projection operator
above, applied to the SALC decomposition. A magnetic moment is single-valued,
which is why `--axial` does not take `--spinor`.

The labels are the ordinary ISO-IR irreps of the little group, without the `m`
prefix ISOTROPY gives the time-odd irreps (GM4+ of SrTiO3 with Ti on the
origin is mGM4+ there), as in [crystod-mag](crystod-mag.md). Because a spin
configuration is real, at a time-reversal-invariant k point a complex irrep and
its conjugate are printed once under the pair label with the real dimension,
`2.0 [GM3+GM4+(2)]` for the Ti sites of P4/m Ti2Ga3, where `--orbital` lists
`GM3+(1)` and `GM4+(1)` separately. These are exactly the terms of the survey
of `crystod-mag -c POSCAR --element EL`. In Python,
`CrystalOrbital(cell).irreducible_decomposition(k, "Ti", "axial")` returns the
unmerged irreps.

Testsuite section 01-02 compares the decomposition, at every special point and for
every element, with the explicit spin-representation matrices of `crystod-mag`
on one structure per space group: 23 groups by default, all 230 (4050 cases)
with `CRYSTOD_AXIAL_SWEEP=1`.

### Double-valued irreps and their names (`crystod --spinor`)

*Command:* `crystod --spinor` — [Double-valued irreps](#double-valued-irreps-and-their-names-crystod---spinor)

How CrystOD names the double-valued (spinor) irreps of a spin-orbit treatment,
how the names compare with Bradley & Cracknell's and with the Bilbao tables,
and what was checked. With `--spinor` every orbital carries spin 1/2 and the
little groups are the double groups: the crystal orbitals are decomposed into
the double-valued irreps, those of a calculation with spin-orbit coupling. The
ten Ti 3d spin-orbitals of SrTiO3 at Γ, for example, are the scalar ones times
the spin-1/2 representation D(1/2): e_g (`GM3+(2)`) becomes `-GM8+(4)`, and t2g
(`GM5+(3)`) `-GM7+(2)` + `-GM8+(4)`, the doublet and the quartet that spin-orbit
coupling splits t2g into.

#### The naming rule of the double-valued irreps

The bundled ISO-IR tables hold single-valued irreps only, so CrystOD names the
double-valued irreps itself, on the ISO-IR labels of the same k point in the
same frame, with the numbering of Bradley & Cracknell (1972), Table 6.5
(Koster's Γ numbers), apart from two exceptions given below. As in Bradley &
Cracknell the index continues after the single-valued irreps and parity
partners share it (Γn±); the overbar is written as a leading `-` (as in the
Bilbao tables). One rule serves `--spinor`, `--atomic-orbital --spinor`,
[`--extract-irrep`](crystod.md#band-irreps-of-a-vasp-run---extract-irrep)
and the [WAVECAR-overlap engine](crystod.md#wavecar-overlap-engine---diagram---vasp---vasp-engine-overlap)
(`crystod.wavecar_irreps.double_valued_names` in Python), so the four name the
irreps of one cell alike:

- **Fingerprint.** A double-valued irrep D is identified by the
  decomposition of D x D(1/2) into the single-valued ISO-IR irreps at k.
- **Name.** `-K<n><p>`: the overbar of the double-group label written as a
  leading `-` (R̄6+ is `-R6+`), the ISO-IR k label (`GM`, `R`, `DT`, ...),
  an index n, and the parity suffix `+`/`-` when the single-valued irreps at
  k carry one (the parity is read off the fingerprint). Parity partners share
  n.
- **Index.** n continues after the largest single-valued index at k. The
  classes of irreps (a parity pair is one class) are numbered in the order of
  their dimension, then of their fingerprint (lexicographic in the
  single-valued labels).
- **Ties.** Two one-dimensional irreps that are complex conjugates of each
  other can have the same fingerprint: the pair of the little co-groups 2, m
  and 2/m, the one-dimensional pair of 32, 3m and -3m, and their analogues at
  other k points. They are ordered by their characters at the first operation
  (in a canonical order of the operations) where the two differ, +i before
  -i, with every two-fold rotation lifted to SU(2) as the rotation by +pi
  about its axis [uvw] in the ISO-IR frame, the first nonzero component
  positive, except that in 2, m and 2/m the unique axis is lifted as +pi
  about -[uvw]: that is Bradley & Cracknell's C2z = (C4z-)^2, so `-GM3` is
  their (Koster's) Γ3, the irrep with chi(C2z) = +i in their lift. At Γ of
  P2/m, `-GM3+` and `-GM3-` have chi(2) = -i in the lift about +[uvw]
  (+i in B&C's), `-GM4+` and `-GM4-` have +i. The C2' axes of 32, 3m and -3m
  keep the lift about +[uvw], which makes `-GM4` B&C's Γ5 (1E).
- **Arms of a star.** The names are fixed at the representative arm k0 of
  the star of k, the arm the ISO-IR table lists first (at the parameters of
  k on a line or plane), and carried to every other arm and to every copy
  k + G by conjugation, D'(h) = D(g^-1 h g) with g k0 = k; at a k point
  named through -k (the 'A' partners, LE of LD) the irreps are the complex
  conjugates of those at k0, under the same index. An irrep therefore has
  one name on the whole star, as its single-valued labels have
  (`crystod.isoir.IsoIRLabeler.representative_k`,
  `crystod.wavecar_irreps.transport_double_valued_names`).
- **Lift.** Otherwise the SU(2) matrices U_g are spgrep's (rotation angle in
  [0, pi], U(-R) = U(R): inversion does not act on the spin), and the spin
  factor of the orbital characters is tr U_g.

#### Double-valued irreps at the Gamma point and Bradley and Cracknell Table 6.5

At Γ of Pm-3m (O_h) the single-valued irreps are GM1± to GM5±, so the
double-valued ones are `-GM6` to `-GM8`:

| name | dim | D x D(1/2) | first in D(j) | Koster |
|---|---|---|---|---|
| `-GM6+`, `-GM6-` | 2 | GM1± + GM4± | j = 1/2 (D(1/2) itself, E1/2) | Γ6± |
| `-GM7+`, `-GM7-` | 2 | GM2± + GM5± | j = 5/2 | Γ7± |
| `-GM8+`, `-GM8-` | 4 | GM3± + GM4± + GM5± | j = 3/2 | Γ8± |

The order by dimension and fingerprint gives, at Γ (with the parity suffixes
in the centrosymmetric classes), next to Bradley & Cracknell's Table 6.5:

| point group of k | double-valued irreps | B&C Table 6.5 |
|---|---|---|
| m-3m, 432, -43m | `-GM6` = E1/2, `-GM7` (two-dimensional), `-GM8` (four-dimensional) | Γ6, Γ7, Γ8 |
| 4/mmm, 422, 4mm, -42m | `-GM6` = E1/2 (chi(C4) = +sqrt2), `-GM7` | Γ6, Γ7 |
| 6/mmm, 622, 6mm, -6m2 | `-GM7` = E1/2, `-GM8` = E5/2, `-GM9` = E3/2 | Γ7, Γ8, Γ9 |
| m-3, 23 | `-GM5` = E1/2, `-GM6`, `-GM7` | Γ5, Γ6, Γ7 |
| mmm, 222, mm2 | `-GM5` = E1/2 | Γ5 |
| 2/m, 2, m | `-GM3` (1E), `-GM4` (2E): a tied pair, see above | Γ3, Γ4 |
| 4/m, 4, -4 | `-GM5` (2E1), `-GM6` (1E1), `-GM7` (1E2), `-GM8` (2E2) | Γ5, Γ6, Γ8, Γ7 |
| 6/m, 6, -6 | `-GM7` to `-GM12`, three complex pairs | Γ7 to Γ12 |
| -3m, 32, 3m | `-GM4` (1E), `-GM5` (2E): the one-dimensional pair, tied; `-GM6` = E1/2 (two-dimensional) | Γ5, Γ6, Γ4 |
| -3, 3 | `-GM4`, `-GM5` (the E1/2 pair), `-GM6` (the real irrep, chi(C3) = -1) | Γ4, Γ5, Γ6 |
| -1, 1 | `-GM2` | Γ2 |

**Bradley & Cracknell.** C. J. Bradley and A. P. Cracknell, *The
Mathematical Theory of Symmetry in Solids* (Clarendon Press, Oxford, 1972),
Tables 6.5 (the double point groups, with the Γ numbers of G. F. Koster,
J. O. Dimmock, R. G. Wheeler and H. Statz, *Properties of the Thirty-Two
Point Groups*, MIT Press, 1963), 6.13 and 6.14 (the double-valued
representations of the space groups and their labels). At Γ the names agree
with Table 6.5 for 26 of the 32 point groups. They differ in two families:

- **32, 3m, -3m.** The classes are ordered by dimension (the order of Miller
  & Love, 1967, which is also that of the CDML and Bilbao tables and of the
  usual labels at L of the fcc lattice, `-L4`, `-L5` one-dimensional, `-L6`
  two-dimensional), so the two-dimensional E1/2 is the last, `-GM6`, where
  Table 6.5 has it first, Γ4; the one-dimensional pair `-GM4`, `-GM5` is
  B&C's Γ5, Γ6.
- **4, -4, 4/m.** `-GM7` and `-GM8` are Table 6.5's Γ8 and Γ7. In the cyclic
  co-groups 3, -3, 4, -4, 4/m, 6, -6 and 6/m the complex pairs are not ties:
  their order follows the single-valued ISO-IR labels through the
  fingerprints. Bradley & Cracknell number these pairs inconsistently
  themselves: for the group 4, Table 6.5 has 1E1 = Γ6 and 2E1 = Γ5, Table
  6.14 (G8^1 a) 1E1 = Γ5 and 2E1 = Γ8; the Γ indices of Table 6.5 and of
  Tables 6.13 and 6.14 disagree at Γ of 3, 4, -4, 6, -6 and 6/m, and 4/m
  read through Tables 6.13 and 6.14 agrees with CrystOD. CrystOD keeps the
  order of the ISO-IR labels there.

The `NOTE:` line that `--spinor` prints under the irreps of a k point
(described with the command) marks these cases: where the proper parts of the
little co-group form the point group 32 (the first family), and where they
form a cyclic group of order 3, 4 or 6 and the irreps at k hold a
complex-conjugate pair (the cyclic co-groups, whose pairs Bradley & Cracknell
number inconsistently).

#### Checks of the double-valued names

For all 32 crystallographic point groups at Γ the names pass the checks of
group theory: the squared dimensions add up to the order of the group, the
names are unique, the indices start after the single-valued ones, every `+`
irrep has its `-` partner, and the names do not change under a rigid rotation
of the crystal, another primitive setting or a supercell, in the ISO-IR frame.
Away from Γ they agree with the literature at L of Fd-3m (`-L4±`, `-L5±`
one-dimensional, `-L6±` two-dimensional), at L and X of F-43m, at X, R and M
of Pm-3m and at K of P6_3/mmc. On every arm of the stars of the special
points and of a point on every symmetry line of the structures in
`example/test_POSCARs`, and at k + G, each irrep carries the name of its
conjugate at the representative arm, and at -k the conjugate irrep carries
the index of the irrep at k. A double-valued irrep that cannot be named
keeps the generic key `irrep_i(dim)`, and a `NOTE:` line under the irreps
gives the reason; on the special points of the structures in
`example/test_POSCARs` every irrep is named.

#### Limits of the double-valued names

- The names are not the Bilbao Crystallographic Server (BCS) numbering, which
  numbers all double-valued irreps at k in one sequence without a parity
  suffix: at Γ of Pm-3m, CrystOD's `-GM6+`, `-GM6-`, `-GM8+` and `-GM8-` are
  BCS's `-GM6`, `-GM8`, `-GM10` and `-GM11`. The output does not restate
  how the names are numbered (the rule is the one above; the `NOTE:` lines
  mark the k points where it departs from Bradley & Cracknell). The overlap
  engine can put IrRep's Bilbao names on its levels (`--vasp-irrep-json`).
- Where the numbering differs from Table 6.5 (32, 3m, -3m and 4, -4, 4/m
  above), and anywhere away from Γ, compare a name with another table
  through the characters or the fingerprint, not through the number (no
  command prints the double-valued character table of a little group away
  from Gamma; at Gamma the characters are those of the double group of the point
  group, `crystod-group --table --pg PG --spinor`): the comparison with
  Bradley & Cracknell is made at Γ, and their Tables 6.13 and 6.14 are not
  followed point by point.
- The order of a tied pair is relative to the ISO-IR frame in use (it no
  longer depends on the arm of the star or the copy k + G that is given).
  Frames related by an element of the Euclidean normalizer (an origin shift,
  an equivalent basis such as (-a,-b,c), a 60-degree rotation in the
  trigonal groups) keep every single-valued label but can swap such a pair,
  as they can swap a complex single-valued pair (see
  [Irrep labels and the frame of a structure](theory-representations.md#irrep-labels-and-the-frame-of-a-structure)).
  The decomposition line is unaffected when the two have equal multiplicity,
  as always at Γ and the other time-reversal-invariant points for real
  orbitals; character tables and band labels can swap. Compare names between
  inputs given in the same setting.

### Band irreps from the plane waves of a WAVECAR (`crystod --extract-irrep`)

*Command:* `crystod --extract-irrep` — [Band irreps of a VASP run](crystod.md#band-irreps-of-a-vasp-run---extract-irrep)

How the bands of one finished VASP run are labelled straight from the
plane-wave coefficients of its WAVECAR, and how a level that holds several
irreps is classified. No crystal-orbital diagram, no sublattice runs and no
PROCAR are involved.

The labelling engine is the one of the
[WAVECAR-overlap engine](crystod.md#wavecar-overlap-engine---diagram---vasp---vasp-engine-overlap)
(`crystod.wavecar_irreps`), so the labels are CrystOD's ISO-IR labels — the
names every other command prints — and, for a spin-orbit run, the
double-valued names of `crystod --spinor` (`-R6+`; the convention is in
[Double-valued irreps and their names](#double-valued-irreps-and-their-names-crystod---spinor)).

#### Levels, degeneracy and time reversal in the band irreps

Bands are grouped into levels by `--degeneracy-tol` (default 1 meV, the
overlap engine's): bands within the window of the first band of a level are
one level, whatever the irreps of its bands. Every level is decomposed by its
characters; a level of several irreps is labelled `A/B` and classified by
Wigner's test of time reversal at that k point (time reversal combined with
each space-group operation that takes k to −k), and what the engine flags is
reported in the note column of the table, never hidden. Two irreps that time
reversal makes degenerate are Wigner's case c (`-L4/-L5` at L of zincblende
with spin-orbit coupling, `DT3/DT4` along Γ–X of zincblende without it); two
copies of one irrep that time reversal makes degenerate are case b (the
Kramers pairs `-GP2/-GP2` of a centrosymmetric spin-orbit run at a general k
point); irreps within the degeneracy window that no symmetry holds together
are an accidental degeneracy.

A complete level always has the degeneracy of its irrep (or the summed
dimensions of `A/B`), so the degeneracies of a k point add up to NBANDS. VASP
often returns the two bands of a time-reversal pair as pure states, one irrep
each, and the labelling engine then names each band on its own (the overlap
engine keeps it that way); `--extract-irrep` still lists them as one level,
and the per-band irreps are in the Python result (`BandLevel.parts`).

Time reversal is assumed when a level is classified: a magnetic spin-orbit run
(vasp_ncl with an ordered moment) breaks it, and its split pairs then carry the
`time-reversal partner ... not in this level` note.

#### Spin channels and spin-orbit runs in the band irreps

Each channel of an `ISPIN = 2` run is labelled by the irreps of the space group
of the POSCAR, which is exact for a ferromagnet; in an antiferromagnet whose
spin sublattices are one species in the POSCAR the levels that the magnetic
order splits come out unassigned.

A spin-orbit (`vasp_ncl`, `LSORBIT`) run is recognised from the WAVECAR (each
band record holds two spinor components): one band holds one electron and the
levels carry the double-valued irreps (`-GM8+`, `-R6+`; the CsPbI₃
valence-band maximum is `-R6+`, its conduction-band minimum `-R6-`), named as
by `crystod --spinor` and the overlap engine: Bradley & Cracknell's Table 6.5
numbering with the exceptions given in
[Double-valued irreps and their names](#double-valued-irreps-and-their-names-crystod---spinor),
not the Bilbao numbering, the same on every arm of a star and at k + G, and
where two complex-conjugate irreps tie (little co-groups 2, m, 2/m, 32, 3m and
-3m) their order is relative to the ISO-IR frame of the run's POSCAR. They have
no Mulliken symbols.

### Electronic band unfolding (`crystod --unfold`)

*Command:* `crystod --unfold` — [Electronic band unfolding of two VASP runs](crystod.md#electronic-band-unfolding-of-two-vasp-runs---unfold)

The phonon counterpart, with the same conventions for M, the images and the settings, is [Phonon band unfolding](#phonon-band-unfolding-crystod-phonon---unfold).

How `crystod --unfold` splits each Bloch state of a low-symmetry (child) VASP
run over the parent wave vectors it unfolds onto, why the weight of a
degenerate level does not depend on the basis VASP returns, which parent path
points a child run covers, and how the energy zero, the energy range and the
alignment diagnostic of the summary are defined.

A distorted phase and its high-symmetry parent are usually computed side by
side: the *parent* in its small cell, the low-symmetry *child* in its own,
larger cell. The child's bands then come out folded into its smaller Brillouin
zone: I4/mcm SrTiO3 (10 atoms, two cubic cells) has twice the bands of cubic
SrTiO3 at every k, and which of them carries which cubic band cannot be read
off its band plot. `--unfold` reads the two finished band runs and draws the
child's bands in the Brillouin zone of the parent: every child Bloch state at
the child wave vector K is split over the N = det M parent wave vectors
k = M^-1 K + g_i it unfolds onto, with the share of its plane-wave
coefficients on each (V. Popescu and A. Zunger, Phys. Rev. B 85, 085201
(2012); the scheme of fold2Bloch, O. Rubel, A. Bokhanchuk, S. J. Ahmed and
E. Assmann, Phys. Rev. B 90, 115202 (2014)). No new VASP run is needed: the
two runs are the ordinary band calculations of the two phases, each along its
own path, and the parent eigenvalues are drawn over the unfolded child wherever
the two runs sample the same parent k. The numbers quoted below are those of
the SrTiO3 example of the command page (I4/mcm in its 10-atom primitive cell
unfolded onto Pm-3m, both runs with `METAGGA = LAK` and `ENCUT = 550`).

#### Plane-wave weights of an electronic band

The conventions are those of `crystod-phonon --unfold`: lattice vectors are
rows, `A_child = M A_parent` with an integer matrix M, N = det M, and
fractional wave vectors transform as `K = M k` (`k = M^-1 K` in the parent).
The N parent wave vectors g_i with `M g_i` integer are those that fold onto
the child Γ point; they are named with their ISO-IR labels in the parent (here
g0 = GM and g1 = R, the k point of the condensed rotation). A child plane wave
K + G, with G an integer triple of the child reciprocal basis as the WAVECAR
lists it, is a parent plane wave at `M^-1 (K + G) = M^-1 K + g_i` with
`g_i = M^-1 G mod 1`. The plane waves of a child state therefore fall into N
cosets, and the weight of band n on image i is

```
w_i(n) = sum_{G in coset i} sum_spinor |C_n(G)|^2  /  sum_G sum_spinor |C_n(G)|^2
```

The coset of every G is integer arithmetic, so nothing is interpolated. The
WAVECAR holds the PAW pseudo wave functions, whose plane-wave norm is not 1
(sum |C|^2 between 0.295 and 1.548 on these runs; the summary prints the
range): every band is normalised before the split, and the one-centre
(augmentation) part of the PAW wave function is neglected, as plane-wave
unfolding codes do. The weights of a band add up to 1 over its images; the
summary prints the largest deviation (5.4e-15 here), and above 1e-10 the run
stops with an internal ERROR. A spin-orbit (vasp_ncl) run adds both spinor
components. The weights do not depend on the occupations, so a metallic run is
unfolded in the same way.

#### Level weights of a degenerate electronic level

Bands within `--degeneracy-tol` (default 1 meV, single linkage) form one
level. Inside a degenerate level the weights of the single bands depend on the
basis VASP happens to return, so a level of deg bands carries the level weight

```
W_i = Re Tr(S^-1 P_i),    S = C C^H,    P_i = C Pi_i C^H
```

with C the deg rows of plane-wave coefficients of the level and Pi_i the mask
of coset i. W_i adds up to deg over the images, equals w_i(n) for a single
band and the sum of the band weights when the rows are orthogonal, and does not
change under any mixing of the degenerate bands: mixing all 1070 degenerate
levels of the I4/mcm run with random unitary matrices changes W by at most
2.7e-15, while the weights of the single bands change by up to 0.98. The
tables, the figure (marker area W, color W/deg), the parent-path view, the
checks and the YAML file use W; the `.dat` file holds both. The share printed
in the vertex tables, w(k) = W_k / deg, is the share of the level's spectral
weight on the parent image k (the level carries deg x w).

#### Equivalent settings in electronic unfolding

Only the integer matrix M enters the weights; the origin shift and the
rotation between the two frames do not. The child sits in the parent in
several equivalent settings (24 here), which describe one crystal in
differently oriented frames: another setting puts another arm of a parent star
on an image, with the same weights (with `--trans-mat 1 0 1 1 0 -1 -1 1 0`
the child X point unfolds onto X (0, 1/2, 0) and M (1/2, 0, 1/2) instead of
X (1/2, 0, 0) and M (0, 1/2, 1/2)).
`--trans-mat` chooses one, as in `crystod-phonon --unfold`; a matrix that is
not one of them is refused with the list of the valid ones.

The `strain` line of the setup block compares the parent cell as it sits in
the child, `inv(M) A_child`, with the parent run's cell, and `frame rotation`
is the rigid rotation between the two frames. Neither enters the weights, but a
strained child is compared with its parent at the same fractional k, not at the
same Cartesian k.

#### Symmetry transport of the electronic unfolding weights

Two k points of the child related by an operation of the child are related
in the parent as well: if `K' = R K` for an operation R of the child point
group (on fractional reciprocal coordinates, `(W^-1)^T` of the real-space
rotation W; time reversal adds `-R`), the weight of the parent point k_p at K
is the weight of `M^-1 R M k_p` at K'. This symmetry transport serves a
parent path point whose `K = M k_p` is not in the child list but one of its
images under the child point group or time reversal is. The summary checks
it on the equivalent points of the child path (S|S0 and R|G of the example).

Where an operation of the child (or time reversal) exchanges the images at K,
as at P and N of the body-centred tetragonal child, every share is 1/N by
symmetry; such points are counted apart in the summary (`mixed levels`: the
whole P-N leg of the example). A level that shows other shares there is one
band of a degenerate pair that VASP split by more than `--degeneracy-tol` (a
larger tolerance joins it). A vertex that an operation of the child or time
reversal relates to an earlier one (S0 to S, G to R) has the shares of the
earlier vertex with the images permuted.

An `ISPIN = 2` child is a different case: its POSCAR symmetry need not be a
symmetry of the spin density, so only K and -K relate child k points (for the
parent-path view, the overlay and the symmetry checks). A spin-orbit
(`vasp_ncl`) child uses the child point group and time reversal, which assumes
a non-magnetic, time-reversal-symmetric run; the child path view (page 1 of the
figure) uses no symmetry of the child.

#### Parent-path coverage of the electronic unfolding

A parent path point k_p is covered when `K = M k_p`, or an image of it under
the child point group or time reversal, is a k point of the child run; there
the unfolded spectrum is exact (the Popescu-Zunger effective band structure),
elsewhere the child run has no k point. Which parent arms a child run samples
depends on the setting (the settings are orientation domains of the child,
which sample different parent arms, with the same images and weights in every
setting), so the coverage is computed for every equivalent setting (pure
k-point matching, a few milliseconds), and a NOTE names the setting that
covers the most. In the example, the child path of the body-centred
tetragonal zone meets the parent legs Γ-X, Γ-R and R-M at every point and the
other three at their end points only, and `--trans-mat 1 0 1 1 0 -1 -1 1 0`
adds the whole X-M leg.

A child run on the k points that `--unfold-kpoints` writes covers the whole
parent path. That file holds K as `M k_p`, not reduced into the first zone:
the parent R (1/2, 1/2, 1/2) is the child K = (1, 0, 0), the child Γ point
plus a reciprocal-lattice vector. VASP takes such a point as it is, and
`--unfold` treats K and K + G alike (the copies check matches their image
columns, since K + G permutes the images).

#### Energy zero and range of the electronic unfolding

The energy zero is taken from the **child** run and applied to both runs
(`--zero vbm`, the default: the child's valence-band maximum over all its k
points), so the offsets between the two runs are the raw ones: on these runs
the raw eigenvalues agree to a median of -0.009 eV (the alignment line of the
summary), while zeroing each run at its own VBM would add the 0.121 eV by which
the two maxima differ. `--zero efermi` (or `fermi`) takes the child's E_fermi,
`--zero raw` (or `none`) the eigenvalues as written, and `--zero EV` any energy
in eV. VASP puts E_fermi of an insulator anywhere in the gap (the smearing
midpoint), so `--zero efermi` on an insulator is arbitrary within the gap (a
NOTE says so). `--separate-zero` zeros each run at its own reference instead
(with `--zero vbm` or `--zero efermi`): the setup block prints both values,
and the footers of the figure say which zero is in force. On a metallic run the
VBM zero is the highest level occupied above 1/2, and `--zero efermi` is
usually the better zero.

Without `--window`, the energy range follows the spectrum. The child path
levels are sorted, and from the highest level at or below the zero the
*valence block* runs down as long as consecutive levels are closer than
2 eV (here it ends at -4.528 eV, the bottom of the O 2p bands). The figure
shows from 1 eV below the block to 1 eV above the completeness limit (or
0.3 eV above the top child level, if lower), the tables from 0.5 eV below the
block to 6 eV (not above the figure's top), both rounded outward to 0.5 eV:
-6 .. 10 eV and -5.5 .. 6 eV here. Both pages use the same range,
`--window EMIN EMAX` (eV relative to the zero) sets both, and the summary names
the range that holds the whole spectrum (`--window -35 12`). The `.dat` and
`.yaml` files hold every level whatever the range.

The child run has N times the bands of one parent cell only up to its lowest
top band: above that energy (here 8.554 eV, from 48 child bands = 2 x 24)
some child k miss bands that would unfold there, so the unfolded spectrum is
incomplete. The figure shades that region, and the summary says where it
starts.

#### Alignment diagnostic of the electronic unfolding

The `alignment` line of the summary gives `E_child - E_parent` over the *pure*
levels (a share of at least 0.9 on an image that is a k point of the parent
run), each paired with the nearest parent level at that k, in the range of the
tables and then below the completeness limit. It is a diagnostic, not a fit:
since every child level takes its nearest parent level, the rms is a lower
bound of the misfit. It shows how well the two runs agree in their settings
(ENCUT, POTCAR, functional) and how far the distortion moves the levels; the
larger deviations of the second line (up to 0.52 eV) come from the semicore
levels between -20 and -10 eV and the conduction levels above 5 eV. For a
meaningful overlay the two runs should use the same ENCUT, POTCARs and
functional.

### Dipole selection rules at the band edge (`crystod --diagram`)

*Command:* `crystod --diagram` — [Dipole selection rules](crystod.md#01-04-dipole-selection-rules---diagram)

The group theory behind the `* Dipole selection rules *` block that every
`crystod --diagram` run prints per k point, the frame of its polarizations, and
the textbook cases it is checked on.

A vertical transition i -> f is allowed for light polarized along a only if
Γ<sub>f</sub>* ⊗ Γ<sub>V</sub> ⊗ Γ<sub>i</sub> contains the identity of the
little group of k with an invariant that has a nonzero a-component
(Γ<sub>V</sub>: the polar vector). The answer is resolved per component with
the representation matrices of the two small irreps: at X of SrTiO3 the pair
X1+ / X3- is allowed only for the polarization along k, y here, the pair
X1+ / X5- only perpendicular to it, x and z.

The polarizations x, y, z are the Cartesian axes of the input POSCAR, the frame
of the Raman tensors of `crystod-phonon --raman-tensor`: the operations of the
standardized cell are rotated back into the input axes with spglib's
`std_rotation_matrix`. An allowed polarization subspace that is not spanned by
coordinate axes is printed as vectors in the input frame. Such vectors appear
along a k arm that is not an axis even in the standard setting, as at L and M
of wurtzite ZnO (P6<sub>3</sub>mc), and in an input cell rotated against the
standard setting: rutile with the whole cell rotated by 45° about x prints
`allowed (0 1 -1)` at M where the standard setting prints `allowed (z)`,
polarization along c in both cases. In Python,
`little_group_dipole_table(..., axes="standardized")` gives the rules in the
axes of the standardized primitive cell instead of the input cell.

"Allowed" means that symmetry does not forbid the transition; its strength
needs the matrix elements. The rules are for vertical (direct) one-photon
electric-dipole transitions between the levels of the diagram, and which
levels form the band edges is the engine's answer.

Two textbook checks (testsuite section 01-04): in cuprite Cu<sub>2</sub>O
(Pn-3m, the Ag<sub>2</sub>O structure type) the Cu 3d GM5+ -> Cu 4s GM1+
transition at Γ is even-to-even and dipole-forbidden, the origin of the
weak yellow exciton series; in Si (Fd-3m) GM5+ (Γ<sub>25'</sub>) -> GM4-
(Γ<sub>15</sub>), the E<sub>0</sub>' critical point, is allowed. The
extended-Hückel engine places the Cu 4p band of Cu<sub>2</sub>O below Cu 4s,
so its band-edge line there names a d -> p transition; the d -> s pair can
be checked on the page by pressing "Show all energy levels" (GM1+ #7 lies
outside the opening energy window) and clicking the two levels.

### Projecting VASP response tensors onto their symmetric form (`crystod --check-symmetry`)

*Command:* `crystod --check-symmetry` — [Symmetry of the response tensors of a VASP run](crystod.md#01-07-symmetry-of-the-response-tensors-of-a-vasp-run---check-symmetry)

How `crystod --check-symmetry` compares the tensors one finished VASP run
computed with the form the symmetry of its structure allows (Neumann's
principle, the form `crystod-group --tensor` gives), what its residuals do and
do not say, and the conventions of the piezoelectric and elastic tables.

#### How the tensor comparison is made

- **The projection.** Each tensor T is averaged over the point group of the
  structure, T_sym = (1/|G|) Σ_g g·T, together with the index symmetry of its
  kind (c_ijkl = c_jikl = c_klij, e_ijk = e_ikj). This is the orthogonal
  projection onto the allowed tensors, so T − T_sym is exactly the part of T
  that breaks the symmetry. The average is made in the Cartesian frame of the
  input file, with the operations of spglib.
- **Site tensors.** Z\* and Λ belong to an atom: each is averaged over the
  site-symmetry group of its atom, and the atoms of one orbit are made
  consistent by the space group (Z\*\_gκ = R Z\*\_κ Rᵀ). The table gives
  the components the site group allows; the summary line separates the part
  the site groups remove from the disagreement within the orbits.
- **Names and axes.** The independent components carry the names of
  `crystod-group --tensor -c POSCAR` (`eps11`, `c44`, `e15`; `T11`, `T12` for
  the site tensors), in its tensor axes: x ‖ a, z ‖ c of the standard
  conventional cell, printed in the frame of the input file under
  `* Space group *`. A site tensor is quoted in these crystal axes, not in
  axes of its own, so a site whose mirror lies along a diagonal (O 8h, m.2m,
  in I4/mcm) has the off-diagonal T12 among its independent components.
- **Residuals.** `relative residual` is ‖T − T_sym‖ / ‖T‖, the Frobenius norm
  of the full Cartesian tensor (every shear component carries its true
  weight, which a norm of the 6×6 matrix would not), and
  `max |raw - symmetrized|` the largest single component, with its name. The
  `relations` line is the one of `crystod-group --tensor`.
- **Sum rules and parts of Z\*.** The acoustic sum rule Σ_κ Z\*_κ = 0 and
  the sum rule Σ_κ Λ_κ = 0 are reported, not imposed. For Z\* the isotropic
  part tr(Z\*)/3 and the antisymmetric part (A23, A31, A12),
  A_ij = (Z_ij − Z_ji)/2, are listed, with whether the site group allows an
  antisymmetric part (on a 4/m site it does: Ti in I4/mcm has
  A12 = ∓0.334).

#### What a tensor residual says

On the example of the command page (SrTiO3 I4/mcm, a linear-response run with
`IBRION = 8`, `ISYM = 2`):

- With `ISYM > 0` VASP symmetrizes Z\*, the dielectric tensors, the forces
  and the stress itself, so their residuals sit at the printed digits
  (above: < 1e-15) whatever their accuracy. A small residual does not prove a
  tensor right.
- Quantities VASP does not symmetrize can break the symmetry: above, the
  ionic-relaxation elastic moduli give C44 = −14.3888 and C55 = −14.4631 kBar
  where 4/mmm requires C44 = C55 (relative residual 2.5e-4; −14.42595 kBar
  after the average), and the shear components of the internal-strain
  tensors break the site groups by 0.5 % (Sr), 1.2 % (O 8h) and 24 % for the
  apical O on 4a (422), whose force along z under the shear xy, T36 =
  0.035 eV/Å, the four-fold axis through the atom forbids. The normal
  components are exact.
- The acoustic sum rule of Z\* holds to 2.0e-8 with the eight decimals of
  the `vasprun.xml` and to 2.0e-5 with the five of the `OUTCAR`.

#### Piezoelectric and elastic conventions of VASP

The piezoelectric tensor of VASP (and Quantum ESPRESSO) is the stress type e,
P_i = e_ijk ε_jk with e_iL = e_ijk: the kind `piezoelectric-e` of
`crystod-group --tensor`, not Nye's `piezoelectric` (d_iL = 2 d_ijk for
L = 4–6). The two have the same number of independent components, but the
relations differ in the trigonal and hexagonal classes (3m: e16 = −e22 against
d16 = −2 d22). VASP prints six-component tables in the column order
`XX YY ZZ XY YZ ZX`; every name of the `--check-symmetry` tables uses Nye's
L = 1–6 for 11, 22, 33, 23, 13, 12 (VASP's columns are L = 1, 2, 3, 6, 4, 5).

#### Reading the OUTCAR response blocks

The files are read by `crystod.vasp_io.read_vasprun_response` and
`read_outcar_response`, which match every `OUTCAR` heading word for word and
take its last block (the intermediate `BORN EFFECTIVE CHARGE FOR ION`,
`PIEZOELECTRIC TENSOR FIELD DIRECTION n` and `INTERNAL STRAIN TENSOR FOR ION n
DIRECTION m` tables of a linear-response run are not the results). Where both
files hold a tensor the `vasprun.xml` (eight decimals against five) is used and
the agreement of the two is printed.

### Site and atomic gauge of the SALC viewer (`crystod --visualize`)

*Command:* `crystod --visualize` — [SALC basis visualization](crystod.md#01-06-salc-basis-visualization---visualize)

Why the coefficients that `crystod --visualize` prints and the lobes its page
draws can differ by phases, and how `--real-coefficient` finds a real basis.

The printed coefficients are in the site gauge: the Bloch sum of atom a
carries the phase exp(2 pi i k.(T+x_a)). The page draws them in the atomic
gauge, multiplied by exp(2 pi i k.x_a) and by the phase exp(2 pi i k.T) of
each displayed cell, as the eigen-level viewers do. Where that factor is the
same for all atoms of the element (every Γ page, and every element with one
atom per primitive cell, such as Sc of ScF3) the drawn and the printed
coefficients coincide and nothing more is printed. Where it differs between
atoms, the relative phases of the drawing differ from those of the printed
lines, and one NOTE line between the decomposition and the coefficients says
so; the printed coefficients themselves are not changed. The first atom listed
keeps its printed coefficients on the page, and a component whose drawn
coefficients would all be purely imaginary (no lobe in the Bloch cell) is
turned by one constant phase so that the largest coefficient of its first atom
is real and positive.

`--real-coefficient` re-combines degenerate SALC components into
real-coefficient form whenever the projected space is closed under complex
conjugation (real-type irreps at k = -k points); the spanned space is
unchanged, only the unitary basis choice within the irrep space is rotated.
The closure is tested in the atomic gauge, where complex conjugation is time
reversal, and the real basis is the one the page draws; the printed lines stay
in the site gauge, so at a k point with a gauge NOTE they can still carry
factors of i (Si p X3 at X: `Si1 (atom 0): p_z: +0.7071` /
`Si2 (atom 1): p_x: (+0.0000+0.7071j)`, drawn as real lobes). An irrep space
that is not closed under conjugation keeps its complex basis.

## crystod-group: products, correlations and invariants

Background for the [crystod-group](crystod-group.md) page (sections 02-01 to 02-10, 02-13 to 02-23 and 02-31). The isotropy subgroups (`--parent`, `--child`, `--graph`) and the symmetry-mode analysis (`--supergroup-cif`) are described in [Order parameters and isotropy subgroups](theory-isotropy-subgroups.md).

### Direct products and character tables of space-group irreps (`crystod-group --product, --table`)

*Command:* `crystod-group --product`, `crystod-group --table` — [02-01. Direct products](crystod-group.md#02-01-direct-products---product)

How the direct products of full space-group irreps are reduced and checked,
and why the character tables of `--table --space-group` have one column per
operation.

#### Wave-vector selection and validation of the space-group direct products

The direct product of full space-group irreps (`crystod-group --product
R4- R5+ --sg Pm-3m`) is decomposed into full space-group irreps with ISO-IR
labels. The wavevector selection rule k1 + k2 = k3 (mod reciprocal lattice)
over the star arms decides which stars appear, and the dimension check under
the result (star size x small dim) verifies the reduction.

This is the offline counterpart of the **DIRPRO** program of the Bilbao
Crystallographic Server, cross-validated against it line by line (9007
products, 20 space groups covering all Bravais classes; see
`example/02-01_direct_product/README`).

#### Columns of the space-group character tables

Unlike a point-group table, the table of `crystod-group --table --space-group
SG --kpoint ...` has the individual symmetry operations in Seitz notation as
its columns, not classes, because at a general k point the Bloch phases of a
class need not coincide. These are exactly the characters against which the
SALC, phonon, and spin analyses are reduced.

#### k-point spellings in the space-group character tables

Any coordinates of a k point are accepted by `--table --space-group SG
--kpoint`, and every spelling of one k point gets the same labels. On a
symmetry line the label is evaluated at the canonical value of the line
parameter (the smallest one, positive when the two signs are equally small):
`--kpoint -1/4 -1/4 0` and `--kpoint 3/4 3/4 0` of F-43m print the same
table, whose row with the characters 1, -1, -1, 1 is `DT4`, while at
`--kpoint 1/4 1/4 0` that row is `DT3`. A k point whose star ISO-IR tabulates
only through -k is named with an `A` suffix and its rows are the complex
conjugates of the tabulated ones (`--sg 82 --kpoint -1/4 -1/4 -1/4` prints
`PA` with the rows `PA1`, `PA4`, `PA2`, `PA3`). On a line that no symmetry
element reverses the star at the negative parameter is the -k partner of the
star at the positive one and carries ISOTROPY's partner name with the
conjugate rows (`--sg 173 --kpoint 0 0 7/12` of P6_3 prints `DU` with the
rows `DU2`, `DU1`, `DU6`, ..., the conjugates of `DT2`, `DT1`, `DT6`, ... at
(0,0,5/12)).

#### Direct products with double-valued irreps

*Command:* `crystod-group --product -GM8- -GM7+ --sg Pm-3m`, `crystod-group --product E1/2g G3/2u --pg m-3m` — [02-31. Direct products with double-valued irreps](crystod-group.md#02-31-direct-products-with-double-valued-irreps---product)

A double-valued irrep D of the double group is a projective representation of
the ordinary group: with the SU(2) matrix U(g) chosen for every operation g,
D(g)D(h) = ω(g,h) D(gh) with ω = ±1 given by U(g)U(h) = ω U(gh). The product
of two double-valued irreps has the factor ω² = 1 and is an ordinary
(single-valued) representation; a product with an odd number of
double-valued factors keeps one factor ω and is double-valued. This parity
rule holds only if every factor uses the same U(g): a factor written with
the other lift −U(g) on some operations would change the signs of its
characters there. `crystod-group --product` therefore takes the lift of
`crystod --spinor` for all factors and for every candidate term, and an
operation carried to the coset representative of the algebra multiplies
the character by the Bloch phase of its translation and by the sign that
relates the two SU(2) matrices.

The full characters of every factor are induced from its little group over
the arms of its star, multiplied, and reduced with

$$
m_\Gamma = \frac{1}{|G/T|}\sum_{g\in G/T} \chi_\Gamma(g)^{*}\,\prod_i \chi_i(g)
$$

over the candidate irreps of every star k_a + k_b (+ ...), single-valued or
double-valued by the parity rule. Because the sum runs over coset
representatives, the formula needs the candidate characters to be
orthonormal on them; this is checked before the reduction, together with
the integer multiplicities and the dimensions.

The decomposition is that of the unitary double group: time reversal is
not applied, as in the single-valued products of `--product --sg`, so a
complex irrep is multiplied as it is and its conjugate is not added. With
`--pg` a complex-conjugate pair row of `--table --spinor` is one factor
D + D*, so the two forms differ for complex irreps (`-GM5 x -GM5` of P4 is
GM3, `E1/2 x E1/2` of 4, with E1/2 = -GM5 + -GM6, is 2(A) + 1(E)), and each
form says so in a printed note. For one double-valued irrep D the two parts
of the square use the formula (χ(g)² ± χ(g²))/2 of the single-valued squares,
with χ(g²) = tr D(g)² taken from the matrices so that the lift and the
translation part of g² are those of D itself; but with `--sg` the square is
that of D itself, also for a complex D, whereas a single-valued complex
irrep is squared in its real form D + D* (below), and with `--pg` it is that
of the pair row. For a pseudoreal irrep (Frobenius-Schur indicator
−1) the antisymmetric square contains
the identity once and is the time-reversal-even part of the bilinears
ψ^†ψ of the level, and the symmetric square is the time-reversal-odd part
([Bilinear order parameters of a double-valued irrep](theory-isotropy-subgroups.md#bilinear-order-parameters-of-a-double-valued-irrep-crystod-group---parent-sg---irrep--gm8)).
A single-valued irrep Γ times the spin-1/2 representation D(1/2) (-GM6+ of
Pm-3m) is the spin-orbit compatibility Γ x D(1/2) of
`--correlate-double-group`.

The reference for the 32 double point groups is the multiplication table of
Koster, Dimmock, Wheeler and Statz (1963); there is no DIRPRO counterpart for
double-valued irreps.

#### Double-group character tables of the little group of k

*Command:* `crystod-group --table --sg Pm-3m --kpoint R --spinor` — [02-32. Double-group character tables of the little group](crystod-group.md#02-32-double-group-character-tables-of-the-little-group---table---sg---kpoint---spinor)

**Factor system.** A double-valued small irrep D of the little group G_k is a
projective representation of G_k: with one SU(2) matrix U(g) chosen for every
operation g = {R|t},

$$
D(g)\,D(h) = \omega(g,h)\,D(gh), \qquad
U(g)\,U(h) = \omega(g,h)\,U(gh), \quad \omega = \pm 1 ,
$$

for operations g, h of G_k with their translations; the Bloch phases are
those of the single-valued small irreps, and ω comes only from the spin. The characters χ(g) = tr D(g) depend on the choice of
U(g): the other lift −U(g) is the barred operation ḡ (g followed by a rotation
by 2π, which is −1 in SU(2)), and since ḡ acts as −1 on every double-valued
irrep, χ(ḡ) = −χ(g). A table of double-valued characters is therefore
meaningful only together with the lift of each column.

**The lift rule.** `--table --sg --spinor` fixes the lift by the printed
Seitz symbol, so that a reader can rebuild U from the column header alone:

$$
U = \cos\tfrac{\theta}{2}\,\mathbb 1 - i\sin\tfrac{\theta}{2}\,\mathbf n\cdot\boldsymbol\sigma,
\qquad \theta = \pm\frac{2\pi}{n}\ \text{for}\ n^{\pm}_{uvw},\quad
\theta = \pi\ \text{for}\ 2_{uvw}\ (U = -i\,\mathbf n\cdot\boldsymbol\sigma),
$$

with **n** the unit vector of the Cartesian direction [uvw] (the direction of
the conventional cell in the symbol). The identity and the inversion take
U = 1; a mirror m_uvw = −1·2_uvw and a rotoinversion −n^± take the U of their
proper part det(R) R, because the inversion commutes with all rotations and
does not act on the spin. CrystOD asserts at run time that this U is a
rotation by the proper part, R_ij = ½ tr(σ_i U σ_j U†) = det(R) R_ij
(Cartesian), for every operation it lifts; the gated sweep of testsuite
section 02-32 exercises this assertion on every operation of the 230 space
groups. The irreps are computed by spgrep, whose
spin-orbit irreps carry their own SU(2) matrices; on a column where spgrep's
matrix is −U of the rule the characters are multiplied by −1 (the barred
operation was stored). Both tables take the same coset representatives, and
CrystOD asserts that the stored translations are those of the columns. The rows
are then orthonormal on the columns, Σ |χ|² = |G_k/T| per row, and Σ dim² =
|G_k/T|, both checked.

**Herring's test for spin 1/2.** Time reversal Θ is antiunitary with
Θ² = −1 on a spin-1/2 state. It maps a Bloch state at k to one at −k, and
combined with an operation g whose rotation sends k to −k (R_g k ≡ −k) it
leaves k fixed. Whether this adds a degeneracy is decided by

$$
W = \frac{1}{|G_\mathbf k/T|}\sum_{g\in G/T,\; R_g\mathbf k\equiv-\mathbf k}
\chi\!\left(g^{2}\right),
$$

where g² = {R²|Rt + t} has the SU(2) matrix U(g)²; its character is read at
the column of R² with the Bloch phase of the lattice difference and the sign
between U(g)² and the U of that column. For spin 1/2 the cases are W = −1
(a: no extra degeneracy), W = +1 (b: D is doubled) and W = 0 (c: the
partner D′, with χ′(h) = conj χ(g₀⁻¹ h g₀) for one g₀ with R_{g₀} k ≡ −k, is
another irrep at k and the two are degenerate). The
signs are the opposite of the single-valued test, where Θ² = +1. When k ≡ −k,
every g of G_k sends k to −k, so the sum runs over G_k and W is the
Frobenius-Schur indicator of D, the quantity that splits the bilinears of
[section 02-30](theory-isotropy-subgroups.md#bilinear-order-parameters-of-a-double-valued-irrep-crystod-group---parent-sg---irrep--gm8);
at Γ and at the one-arm points with k ≡ −k, where section 02-30 applies, the
two are compared irrep by irrep. In a centrosymmetric
group the product ΘI leaves every k fixed and squares to −1, so every
degenerate set has even dimension (two-fold Kramers degeneracy throughout
the zone); the same holds at a time-reversal-invariant k.

**−k not in the star.** When no operation sends k to −k (K of P3, a general
point of P1), the sum is empty and the test does not apply: time reversal
pairs each irrep at k with one at −k, which belongs to another star (in
ISO-IR the partner star `KA` of `K`), and adds no degeneracy at k itself. The
output then prints one line that names that star instead of the case table.

### Symmetrized squares and vibronic selection rules (`crystod-group --symmetric, --antisymmetric, --jahn-teller`)

*Command:* `crystod-group --product IR IR --symmetric --antisymmetric`, `crystod-group --jahn-teller` — [02-02. Symmetrized squares and Jahn-Teller modes](crystod-group.md#02-02-symmetrized-squares-and-jahn-teller-modes---symmetric---antisymmetric---jahn-teller)

What the two parts of the square of an irrep are, what they mean physically,
worked on the square of a vector, and why the Jahn-Teller and
pseudo-Jahn-Teller modes are read off them.

#### Characters of the symmetric and antisymmetric squares

The symmetric part `[IR x IR]` has the characters `(chi(g)^2 + chi(g^2))/2`
and holds the quadratic forms of the components, the vibronic couplings and
the orbital parts of two-electron singlets; the antisymmetric part
`{IR x IR}`, with `(chi(g)^2 - chi(g^2))/2`, holds the two-electron triplets.

With `--sg`, a complex-type single-valued irrep is squared in its physically
irreducible real form `D + D*`. The identity irrep then also occurs in the
antisymmetric square, since the real form has an invariant antisymmetric
form. A double-valued irrep with `--sg` is squared as D itself
([Direct products with double-valued irreps](#direct-products-with-double-valued-irreps)).

#### The square of a vector: scalar product, quadrupole and vector product

T1u of m-3m and of m-3-5 is the irrep of a polar vector $(x, y, z)$
(`crystod-group --basis x y z --point-group m-3m` and `--point-group m-3-5`
both give `[T1u]`), so `T1u x T1u` classifies the nine products $a_i b_j$ of
the components of two vectors $\mathbf{a}$ and $\mathbf{b}$:

$$
a_i b_j = \tfrac{1}{3}(\mathbf{a}\cdot\mathbf{b})\,\delta_{ij}
+ \left[\tfrac{1}{2}(a_i b_j + a_j b_i) - \tfrac{1}{3}(\mathbf{a}\cdot\mathbf{b})\,\delta_{ij}\right]
+ \tfrac{1}{2}(a_i b_j - a_j b_i)
$$

The first two terms do not change when $\mathbf{a}$ and $\mathbf{b}$ are
exchanged and make up the symmetric square (six functions); the third changes
sign and is the antisymmetric square (three functions, the components of
$\mathbf{a}\times\mathbf{b}$):

| Part | Functions | Rotation group | m-3m | m-3-5 |
|---|---|---|---|---|
| symmetric | scalar product $\mathbf{a}\cdot\mathbf{b}$ | $L = 0$ | A1g | Ag |
| symmetric | five quadrupole (d-like) functions: $2a_zb_z - a_xb_x - a_yb_y$, $a_xb_x - a_yb_y$, $a_yb_z + a_zb_y$, $a_zb_x + a_xb_z$, $a_xb_y + a_yb_x$ | $L = 2$ | Eg + T2g | Hg |
| antisymmetric | vector product $\mathbf{a}\times\mathbf{b}$: $a_yb_z - a_zb_y$, $a_zb_x - a_xb_z$, $a_xb_y - a_yb_x$ | $L = 1$ | T1g | T1g |

This is what `crystod-group --product T1u T1u --pg m-3m --symmetric
--antisymmetric` prints, `[T1u x T1u] = A1g + Eg + T2g` and
`{T1u x T1u} = T1g`; with `--pg m-3-5` the lines are `[T1u x T1u] = Ag + Hg`
and `{T1u x T1u} = T1g`. The two groups differ only in the five d-like
functions, which split into Eg + T2g in a cubic field and stay together as Hg
in an icosahedral one (`crystod-group --ligand-field d --pg m-3-5` gives
`1(Hg)`). For the strain, which is such a symmetric square, this is the
difference between the two shear moduli of a cubic crystal,
$(C_{11} - C_{12})/2$ for the Eg strains and $C_{44}$ for the T2g strains, and
the single shear modulus of an icosahedral, elastically isotropic body. T1g is
the irrep of an axial vector (`--basis Rx Ry Rz` gives `[T1g]` in both
groups): the rotations $(R_x, R_y, R_z)$, an angular momentum, a
magnetization.

The meaning of the two parts is the sign under the exchange of the two
factors. If one and the same vector is used twice ($\mathbf{a} = \mathbf{b}$),
the antisymmetric part vanishes, $\mathbf{a}\times\mathbf{a} = 0$, and the
symmetric part is the six quadratic forms $x^2$, $y^2$, $z^2$, $yz$, $zx$,
$xy$. The antisymmetric part exists only for two distinguishable factors.

#### Which two factors are multiplied

The same decomposition appears wherever two quantities of the same irrep are
multiplied; what changes is the pair of factors:

| The two factors | Symmetric part (scalar product and quadrupole) | Antisymmetric part (vector product) |
|---|---|---|
| gradient $\nabla$ and displacement $\mathbf{u}$ | strain $\varepsilon_{ij} = (\partial_i u_j + \partial_j u_i)/2$: volume change and shear | rigid rotation $\tfrac{1}{2}\nabla\times\mathbf{u}$ |
| two electrons in one level | orbital part of the spin singlets | orbital part of the spin triplets |
| bra and ket of one degenerate level | operators even under time reversal: strain, vibration (Jahn-Teller) | operators odd under time reversal: orbital angular momentum, magnetic field |
| two quanta of one vibration | the first overtone level | absent (bosons) |
| one static polarization $\mathbf{P}$ used twice | $P_i P_j$, which couples to the strain (electrostriction) | $\mathbf{P}\times\mathbf{P} = 0$ |
| displacement $\mathbf{Q}$ and velocity $\dot{\mathbf{Q}}$ of a degenerate mode | time derivative of $Q_i Q_j$ | $\mathbf{Q}\times\dot{\mathbf{Q}}$, the angular momentum of the mode |
| incident and scattered electric fields | the Raman tensors of `--tensor raman` | antisymmetric Raman tensor (magnetic and resonant scattering) |
| spins $\mathbf{S}_1$, $\mathbf{S}_2$ on two sites | Heisenberg exchange $J\,\mathbf{S}_1\cdot\mathbf{S}_2$ and symmetric anisotropic exchange | Dzyaloshinskii-Moriya interaction $\mathbf{D}\cdot(\mathbf{S}_1\times\mathbf{S}_2)$ |

The last row multiplies two axial vectors, T1g x T1g, which decomposes in the
same way (`[T1g x T1g] = A1g + Eg + T2g`, `{T1g x T1g} = T1g` in m-3m).

For two electrons in one T1u level the orbital functions are

$$
\Phi^{\pm}_{ij} = \frac{1}{\sqrt{2}}\left[p_i(1)\,p_j(2) \pm p_j(1)\,p_i(2)\right],
$$

of the form $a_i b_j \pm a_j b_i$ ($i \neq j$; the other three symmetric
functions are $p_i(1)\,p_i(2)$). The antisymmetry of the total wave function
joins the symmetric ones to the spin singlet and the antisymmetric ones to the
spin triplet. `crystod-group --multiplet T1u2 --pg m-3m` gives
`^3T1g + ^1A1g + ^1Eg + ^1T2g` and `--pg m-3-5` gives `^3T1g + ^1Ag + ^1Hg`:
the terms $^3P$, $^1S$ and $^1D$ of the free-atom configuration $p^2$, with
$15 = \binom{6}{2}$ states. The plain product (singlets and triplets of every
irrep, 36 states) is the answer for two electrons in two different T1u levels.
The antisymmetric functions vanish where the two electrons meet
($\mathbf{r}_1 = \mathbf{r}_2$, as $\mathbf{a}\times\mathbf{a} = 0$), which
lowers their Coulomb repulsion by the exchange integral (Hund's first rule).
The general construction is in
[The Pauli principle in multi-electron terms](#the-pauli-principle-in-multi-electron-terms-antisymmetrized-squares-and-ci-matrices).

#### Matrix elements inside one degenerate level: operators even and odd under time reversal

For a spinless level whose irrep $\Gamma$ is real, the basis functions
$\psi_a$ can be chosen real. Time reversal is then the complex conjugation, so
the matrix $O_{ab} = \langle\psi_a|\hat{O}|\psi_b\rangle$ of a Hermitian
operator obeys $O_{ab} = \pm O_{ab}^{*} = \pm O_{ba}$: it is real and symmetric
if the operator is even under time reversal (a potential, a strain, the
derivative of the Hamiltonian with respect to a nuclear displacement) and
purely imaginary and antisymmetric if it is odd (an orbital angular momentum,
the coupling to a magnetic field). An operator of symmetry $\Gamma_O$
therefore has matrix elements inside the level only if

$$
\begin{aligned}
\Gamma_O &\subset [\Gamma \times \Gamma] &&\text{(operator even under time reversal)},\\
\Gamma_O &\subset \{\Gamma \times \Gamma\} &&\text{(operator odd under time reversal)}.
\end{aligned}
$$

The first rule is the Jahn-Teller selection rule of the next subsection.
Example: the nine real parameters of a Hermitian $3 \times 3$ matrix in a T1u
(p-like) level of m-3m are the identity (A1g), five quadrupole operators
(Eg + T2g; Hg in m-3-5: `--jahn-teller T1u` gives `JT-active: Eg + T2g` and
`JT-active: Hg`, the latter being the T1u x hg problem of the C60 anion, whose
added electron occupies a t1u level) and the three components of the orbital
angular momentum, $\langle p_a|\hat{L}_c|p_b\rangle = -i\hbar\,\epsilon_{abc}$
(T1g). A T2g level also has `{T2g x T2g} = T1g`, the orbital moment of the
t2g shell, whereas `{Eg x Eg} = A2g` does not contain T1g: the orbital angular
momentum has no matrix elements inside an Eg level (it is quenched in first
order), and the only operator odd under time reversal there has A2g symmetry
(a magnetic octupole of $xyz$ type).

For double-valued irreps (half-integer spin with spin-orbit coupling) the two
parts exchange their roles: operators even under time reversal belong to the
antisymmetric square, which for a Kramers doublet is the identity irrep alone,
so no strain or vibration splits it. `--jahn-teller` treats spinless levels
only.

#### Jahn-Teller and pseudo-Jahn-Teller selection rules

A vibration of symmetry Gamma_Q couples linearly to a degenerate level Gamma
when Gamma_Q occurs in `[Gamma x Gamma]`; the totally symmetric part does not
lower the symmetry, so the **Jahn-Teller active** modes printed by
`crystod-group --jahn-teller` are `[Gamma x Gamma]` without the identity
irrep. For one degenerate level the answer is the Jahn-Teller theorem: the
linear vibronic coupling to the listed modes is allowed by symmetry.

With two irreps the output lists the **symmetry-allowed pseudo-Jahn-Teller
coupling modes**: a mode Q can mix the two levels when Gamma_Q occurs in the
plain product, and the non-totally-symmetric irreps of the product are listed.

#### Phonons: strain coupling, angular momentum, overtones and Raman tensors

Take a polar T1u mode of a cubic crystal (GM4- of Pm-3m) with amplitude
$\mathbf{P} = (P_x, P_y, P_z)$.

**Static coupling to the strain.** One order parameter enters twice, so only
the symmetric square counts: $P_i P_j$ spans A1g + Eg + T2g, the strain spans
the same irreps, and the free energy has one bilinear coupling per irrep,

$$
F \supset -\sum_{\Gamma = A_{1g},\,E_g,\,T_{2g}} q_\Gamma \sum_{\gamma} \varepsilon_{\Gamma\gamma}\,[PP]_{\Gamma\gamma}
$$

with $[PP]_{E_g} = (2P_z^2 - P_x^2 - P_y^2,\ \sqrt{3}(P_x^2 - P_y^2))$ and
$[PP]_{T_{2g}} = (P_yP_z,\ P_zP_x,\ P_xP_y)$: three coupling constants, the
electrostriction constants $Q_{11}$, $Q_{12}$ and $Q_{44}$ of a cubic crystal.
Besides the A1g volume strain, a polarization along [001] has only the Eg
component and induces a tetragonal strain, one along [111] only the T2g
component and a rhombohedral strain. In m-3-5 the Eg and T2g parts merge into
Hg and two constants remain. The same strains are listed as secondary order
parameters by
[`--secondary`](crystod-group.md#secondary-order-parameters---secondary)
(section 02-03): `crystod-group --parent Pm-3m --irrep GM4- --order-parameter
0 0 a --secondary` gives the strains GM1+ and GM3+ (Eg), and
`--order-parameter a a a` gives GM1+ and GM5+ (T2g).

**Angular momentum.** The displacement $\mathbf{Q}$ and the velocity
$\dot{\mathbf{Q}}$ of a degenerate mode are two different vectors of the same
irrep, so their antisymmetric product does not vanish:

$$
\mathbf{L} \propto \mathbf{Q} \times \dot{\mathbf{Q}} \;\in\; \{T_{1u} \times T_{1u}\} = T_{1g}
$$

It is zero for a linear vibration ($\mathbf{Q}$ parallel to
$\dot{\mathbf{Q}}$) and equals $\omega Q_0^2$ along $z$ for the circular
motion $\mathbf{Q} = Q_0(\cos\omega t, \sin\omega t, 0)$ of two degenerate
components. As an axial vector odd under time reversal it has the symmetry of
a magnetization, which is the symmetry argument for the magnetization of
circularly polarized polar phonons,
$\mathbf{M} \propto \mathbf{P}\times\dot{\mathbf{P}}$ (dynamical
multiferroicity; D. M. Juraschek, M. Fechner, A. V. Balatsky and
N. A. Spaldin, *Phys. Rev. Materials* **1**, 014401 (2017)). Two different
static T1u distortions that are not parallel give
$\mathbf{P}_1\times\mathbf{P}_2$, an axial vector even under time reversal:
the symmetry of a static rotation (a ferroaxial moment).

**Overtones and combination levels.** Two quanta of one degenerate mode are
bosons, so the first overtone level of a T1u mode has the six states of the
symmetric square (A1g + Eg + T2g in m-3m, Ag + Hg in m-3-5); the combination
level of two different T1u modes has the nine states of the plain product,
T1g included.

**Raman tensors.** The polarizability is a symmetric second-rank tensor, that
is the symmetric square of the vector irrep: the Raman-active irreps printed
by `crystod-group --tensor raman --pg m-3m`
([02-21](crystod-group.md#02-21-property-tensors---tensor)) are A1g (tensor
proportional to $\delta_{ij}$), Eg (diagonal, traceless) and T2g
(off-diagonal, symmetric), the scalar product and the quadrupole of the
[square of a vector](#the-square-of-a-vector-scalar-product-quadrupole-and-vector-product).
The overtone of an infrared-active T1u mode is therefore Raman-active and
infrared-inactive. By the same rule the Raman-active irreps of m-3-5 are Ag
and Hg, which `crystod-group --tensor raman --pg m-3-5` prints
([02-24](crystod-group-noncrystallographic.md#02-24-tensors-and-cosets-of-the-point-groups-with-a-fivefold-axis---tensor---coset)).

### Orbital characters of the ligand-field splitting (`crystod-group --ligand-field`)

*Command:* `crystod-group --ligand-field` — [02-17. Ligand-field splitting](crystod-group.md#02-17-ligand-field-splitting---ligand-field)

Where the characters of an atomic shell in a point-group field come from.

The characters of the (2l+1)-dimensional orbital representation are generated
from the standard angular-momentum formulas
(chi(C(a)) = sin((l+1/2)a)/sin(a/2), chi(S(a)) = cos((l+1/2)a)/cos(a/2)) and
decomposed with the same reduction engine as `--decompose`. For the
pentagonal point groups the same characters are computed exactly, in
$\mathbb{Q}(\sqrt5)$, from the rotation part of each operation
([Pentagonal point groups](#pentagonal-point-groups), part "Direct products
and ligand-field levels"). A J multiplet in place of the shell is the subject
of [Crystal-field levels of a J multiplet](#crystal-field-levels-of-a-j-multiplet-crystod-group---ligand-field-j152-f9).

### Ligand-field levels in the double group (`crystod-group --ligand-field --spinor`)

*Command:* `crystod-group --ligand-field ORB --point-group PG --spinor` — [02-17. Ligand-field splitting](crystod-group.md#02-17-ligand-field-splitting---ligand-field)

What the block `* Double-group Result *` computes. A level of the shell with
the single-valued irrep $\Gamma$ of G holds $\dim\Gamma$ orbitals, and with the
spin $2\dim\Gamma$ states, which transform under the double group $G^*$ as the
product $\Gamma \otimes D^{(1/2)}$. With spin-orbit coupling the Hamiltonian
is invariant only under $G^*$, acting on orbit and spin together, so the level
can split into the double-valued irreps that this product contains. The columns, lifts and rows are those of
[Double-group character tables of the point groups](#double-group-character-tables-of-the-point-groups-crystod-group---table---spinor).

#### Characters of a level times the spin 1/2

On a column c of the double-group table, a lift $X$ or $-X$ of an operation
g of the class C, the product has the character

$$
\chi_{\Gamma \otimes D^{(1/2)}}(c) = \chi_\Gamma(g)\,\chi^{(1/2)}(c),
\qquad
\chi^{(1/2)}(\pm X) = \pm 2\cos\frac{\theta}{2},
$$

where $\theta$ ($0 \le \theta \le \pi$) is the rotation angle of the proper
part of g (the inversion acts on the spin as the identity), and
$\chi_\Gamma(g)$ is the same on $X$ and $-X$, since $\Gamma$ is
single-valued. $\chi^{(1/2)}$ is the row E1/2 (E1/2g with the inversion) of
the double-group table, except in 1 and -1, where it is twice the
one-dimensional row A1/2 (A1/2g); CrystOD takes it, as $\operatorname{tr} U$ on the
members of each column, from the same SU(2) matrices that fix the lifts X and
$-X$ of the table. On a column with $\theta = \pi$ the product is 0, as every
double-valued character.

#### Reduction onto the double-valued rows

With the column sizes $n_c$ ($\sum_c n_c = 2|G|$), the multiplicity of the
row a in $\Gamma \otimes D^{(1/2)}$ is

$$
N_a(\Gamma) = \frac{1}{m_a}\,\frac{1}{2|G|}\sum_c n_c\,\chi_a(c)\,
\chi_\Gamma(g_c)\,\chi^{(1/2)}(c),
\qquad m_a = \begin{cases} 1 & \text{a real character} \\ 2 & \text{a pair row} \end{cases}
$$

The characters are real, so no complex conjugate appears. A pair row is
$\chi_D + \chi_{D^*}$ of two complex-conjugate irreps; the product has a real
character, so it contains $D$ and $D^*$ equally often, and dividing by the norm
$m_a = 2$ counts the pair once: $N_a$ is the number printed in front of the
name. Every line must satisfy

$$
N_a(\Gamma) \in \{0, 1, 2, \ldots\}, \qquad
\sum_a N_a(\Gamma)\,\chi_a(E) = 2\dim\Gamma ,
$$

and a run in which a multiplicity is not a non-negative integer (within
$10^{-9}$ for the 32 groups, computed in floats; exactly, in
$\mathbb Q(\sqrt5)$, for 235 and m-3-5 and the pentagonal point groups, with
$\sqrt{2+\tau}$ adjoined for -10 and -10m2) or the dimensions do not add up
stops with an internal error; nothing is rounded.

#### The `total:` line and the free-ion check

The whole shell is $D^{(l)}$, with the parity $(-1)^l$ on the improper
columns. With $\chi^{(j)}(\theta) = \sin\bigl((j+\tfrac12)\theta\bigr)/\sin(\theta/2)$,

$$
\chi^{(l)}(\theta)\;2\cos\frac{\theta}{2}
= \frac{\sin\bigl((l+1)\theta\bigr) + \sin(l\theta)}{\sin(\theta/2)}
= \chi^{(l+1/2)}(\theta) + \chi^{(l-1/2)}(\theta),
$$

that is

$$
D^{(l)} \otimes D^{(1/2)} = D^{(l+1/2)} \oplus D^{(l-1/2)} \quad (l \ge 1),
\qquad D^{(0)} \otimes D^{(1/2)} = D^{(1/2)},
$$

both with the parity $(-1)^l$, of dimension $2(2l+1)$. The `total:` line is
the reduction of this representation restricted to $G^*$. By linearity it is
the sum of the lines weighted with the multiplicities $m_\Gamma$ of
`* Result *`,

$$
N_a^{\mathrm{total}} = \sum_\Gamma m_\Gamma\, N_a(\Gamma),
$$

which is how the command forms it; the restriction of
$D^{(l+1/2)} \oplus D^{(l-1/2)}$ is the independent check.

#### Worked example: the d shell in O_h

In m-3m the d shell is $e_g \oplus t_{2g}$. On the 16 columns (sizes in
parentheses; the improper columns i, S4, S6, sgh, sgd have the proper parts
E, C4, C3, C2, C2):

| column | E(1) | -E(1) | C3(8) | -C3(8) | C2(12) | C4(6) | -C4(6) | C4^2(6) | i(1) | -i(1) | S4(6) | -S4(6) | S6(8) | -S6(8) | sgh(6) | sgd(12) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| $\chi^{(1/2)}$ = E1/2g | 2 | -2 | 1 | -1 | 0 | $\sqrt2$ | $-\sqrt2$ | 0 | 2 | -2 | $\sqrt2$ | $-\sqrt2$ | 1 | -1 | 0 | 0 |
| $e_g$ | 2 | 2 | -1 | -1 | 0 | 0 | 0 | 2 | 2 | 2 | 0 | 0 | -1 | -1 | 2 | 0 |
| $e_g \otimes D^{(1/2)}$ | 4 | -4 | -1 | 1 | 0 | 0 | 0 | 0 | 4 | -4 | 0 | 0 | -1 | 1 | 0 | 0 |
| $t_{2g}$ | 3 | 3 | 0 | 0 | 1 | -1 | -1 | -1 | 3 | 3 | -1 | -1 | 0 | 0 | -1 | 1 |
| $t_{2g} \otimes D^{(1/2)}$ | 6 | -6 | 0 | 0 | 0 | $-\sqrt2$ | $\sqrt2$ | 0 | 6 | -6 | $-\sqrt2$ | $\sqrt2$ | 0 | 0 | 0 | 0 |

$e_g \otimes D^{(1/2)}$ is the row G3/2g itself
($\frac{1}{96}[16 + 16 + 8 + 8 + 16 + 16 + 8 + 8] = 1$), so

$$
e_g \otimes D^{(1/2)} = \mathrm{G3/2g} .
$$

For $t_{2g}$, the rows E5/2g $(2, -2, 1, -1, 0, -\sqrt2, \sqrt2, 0)$ and
G3/2g $(4, -4, -1, 1, 0, 0, 0, 0)$ on the proper columns (the same on the
improper ones) give

$$
N_{\mathrm{E5/2g}} = \frac{2}{96}\bigl[6\cdot2 + 6\cdot2 + 6\cdot2 + 6\cdot2\bigr] = 1,
\qquad
N_{\mathrm{G3/2g}} = \frac{2}{96}\bigl[6\cdot4 + 6\cdot4\bigr] = 1,
$$

and $N_{\mathrm{E1/2g}} = \frac{2}{96}[12 + 12 - 12 - 12] = 0$ (the C4 terms
cancel the E terms); the u rows give 0, because their improper half has the
opposite sign. So

$$
t_{2g} \otimes D^{(1/2)} = \mathrm{E5/2g} \oplus \mathrm{G3/2g}
\quad (6 = 2 + 4),
$$

the $j_\mathrm{eff} = 1/2$ doublet and $j_\mathrm{eff} = 3/2$ quartet of a
$t_{2g}$ level. The total, $\mathrm{E5/2g} \oplus 2\,\mathrm{G3/2g}$ (10
states), is the restriction of $D^{(5/2)} \oplus D^{(3/2)}$, since
$D^{(3/2)} = \mathrm{G3/2g}$ and
$D^{(5/2)} = \mathrm{E5/2g} \oplus \mathrm{G3/2g}$ in m-3m (names subsection
of the double-group tables). These are the lines of
`crystod-group --ligand-field d --pg m-3m --spinor`, and the relations
GM3+ -> -GM8+ and GM5+ -> -GM7+ + -GM8+ of
`crystod-group --correlate-double-group --sg Pm-3m --kpoint GM`.

#### What the block does not say

The block is a statement of symmetry. It does not give the energies of the
levels, their order, or the size of the spin-orbit splitting (no spin-orbit
parameter enters), and it does not say how strongly levels of the same
double-valued irrep that come from different lines mix (the G3/2g of $e_g$
and of $t_{2g}$ in O_h). The free-ion labels j are not attached to the
levels: only the `total:` line is compared with $D^{(l \pm 1/2)}$. Time
reversal is not applied (the Kramers degeneracy of each row is in the time
reversal subsection of the double-group tables), and the levels are those of
one electron in the shell, not the multi-electron terms of `--multiplet`.

Testsuite section 02-17 checks, for the 32 groups, 235 and m-3-5 and the
shells s to i, that every line adds up to $2\dim\Gamma$ and that the sum of
the lines weighted with `* Result *` is the `total:` line of dimension
$2(2l+1)$, and compares every single-valued row of m-3m, -43m, 4/mmm, 6/mmm,
3m and 4 with `--correlate-double-group --kpoint GM` of Pm-3m, P-43m,
P4/mmm, P6/mmm, P3m1 and P4, the names translated through the Bethe notation
of `--table --pg PG --spinor`. Section 02-23 checks the same for the seven
pentagonal point groups (subsection
[Pentagonal point groups](#pentagonal-point-groups), part "Direct products and
ligand-field levels").

### Crystal-field levels of a J multiplet (`crystod-group --ligand-field J=15/2`, `f9`)

*Command:* `crystod-group --ligand-field J=VALUE[g|u] --point-group PG` or `--ligand-field l^n` (`f9`, `f^9`) — [02-17. Ligand-field splitting](crystod-group.md#02-17-ligand-field-splitting---ligand-field)

What a multiplet run computes. A free ion with strong spin-orbit coupling, a
rare-earth ion in particular, has a ground multiplet ${}^{2S+1}L_J$ of $2J+1$
states that transform under rotations as the spin-J representation
$D^{(J)}$ of SU(2), with the parity $P = \pm 1$ of its configuration. A
crystal field of the point-group symmetry G lifts the degeneracy. To first
order, inside the multiplet, the levels are the irreps of the double group
$G^*$ that $D^{(J)}$ contains when J is half-integral, and the irreps of G
when J is integral. The columns, lifts and rows are those of
[Double-group character tables of the point groups](#double-group-character-tables-of-the-point-groups-crystod-group---table---spinor).

#### Characters of a J multiplet

On the lift X of an operation whose proper part is a rotation by $\theta$,

$$
\chi^{(J)}(X) = \sum_{m=-J}^{J} e^{i m \theta}
= \frac{\sin\bigl((2J+1)\theta/2\bigr)}{\sin(\theta/2)},
\qquad \chi^{(J)}(E) = 2J+1 .
$$

CrystOD does not evaluate the sines. It starts from the character of the
spin 1/2 on the column, $x = \chi^{(1/2)}(c) = \pm 2\cos(\theta/2)$, the
character of $D^{(1/2)}$ (the row E1/2 or E1/2g of the double-group table;
twice the row A1/2 in 1 and A1/2g in -1), and runs the recursion

$$
S_0 = 1, \qquad S_1 = x, \qquad S_{n+1} = x\,S_n - S_{n-1},
\qquad \chi^{(J)}(c) = S_{2J}(x) .
$$

$S_n(2\cos\varphi) = \sin\bigl((n+1)\varphi\bigr)/\sin\varphi$ (the Chebyshev
polynomials of the second kind, $S_n(x) = U_n(x/2)$), because
$\sin\bigl((n+2)\varphi\bigr) = 2\cos\varphi\,\sin\bigl((n+1)\varphi\bigr) - \sin(n\varphi)$;
with $\varphi = \theta/2$ this is the closed formula. Since
$S_n(-x) = (-1)^n S_n(x)$,

$$
\chi^{(J)}(-X) = (-1)^{2J}\,\chi^{(J)}(X):
$$

opposite on the two lifts for a half-integer J, equal for an integer J, whose
class lines are therefore those of the single-valued table. On an improper
column, $g = i\,p$, the parity multiplies the character of the proper part,

$$
\chi^{(J,P)}(i\,p) = P\,\chi^{(J)}(p),
$$

because the inversion acts on the spin as the identity (the Pauli gauge of
the double-group tables). The recursion keeps the values in the ring of the
table: integers and $\sqrt2$, $\sqrt3$ in the 32 groups, where
$x^2 = 2 + 2\cos\theta = 1 + \operatorname{tr} R_p$ with $R_p$ the proper part,
$\mathbb{Q}(\sqrt5)$ in 235, m-3-5 and the pentagonal point groups, and
$\mathbb{Q}(\sqrt5)$ with $\sqrt{2+\tau}$ adjoined in -10 and -10m2. The class
lines are printed exactly from these values.

#### Reduction onto the rows and the dimension check

For a half-integer J, with the column sizes $n_c$ ($\sum_c n_c = 2|G|$), the
multiplicity of the double-valued row a is

$$
N_a = \frac{1}{m_a}\,\frac{1}{2|G|}\sum_c n_c\,\chi_a(c)\,\chi^{(J,P)}(c),
$$

and for an integer J, with the classes C of G,

$$
N_\Gamma = \frac{1}{m_\Gamma}\,\frac{1}{|G|}\sum_C |C|\,\chi_\Gamma(C)\,\chi^{(J,P)}(C),
$$

with $m = 2$ for a row that is a pair of complex-conjugate irreps (counted
once per pair) and $m = 1$ otherwise, as in the reduction of
`--ligand-field --spinor`. The run stops with an internal error unless every
$N$ is a non-negative integer (within $10^{-9}$ in the floats of the 32
groups; exactly for the icosahedral and the pentagonal point groups) and

$$
\sum_a N_a\,\chi_a(E) = 2J + 1 .
$$

Two identities tie the mode to the orbital mode. $D^{(l)}$ with the parity
$(-1)^l$ is the orbital shell l, so `J=l` with that parity gives the
`* Result *` of `--ligand-field` with the letter of l; and
$D^{(l)} \otimes D^{(1/2)} = D^{(l+1/2)} \oplus D^{(l-1/2)}$ (previous
subsection), so the levels of `J=l+1/2` and `J=l-1/2` with the parity
$(-1)^l$ add up to the `total:` line of `--ligand-field <letter> --spinor`.

#### Worked example: J = 5/2 in O_h

On the proper columns of m-3m the spin 1/2 has $x = 2$ (E), $1$ (C3), $0$
(C2, C4^2) and $\sqrt2$ (C4). The recursion up to $S_5$ gives

$$
x = \sqrt2:\ 1, \sqrt2, 1, 0, -1, -\sqrt2; \qquad
x = 1:\ 1, 1, 0, -1, -1, 0; \qquad
x = 0:\ 1, 0, -1, 0, 1, 0,
$$

so $\chi^{(5/2)} = 6, 0, 0, -\sqrt2$ on E, C3, C2 and C4, and $-6, 0, \sqrt2$
on -E, -C3 and -C4 (the lines `E(1): 6`, `C3(8): 0`, `C4(6): -sqrt(2)`,
`-C4(6): sqrt(2)` of `--ligand-field J=5/2 --pg m-3m`); with $P = +1$ the
improper columns repeat them. With the rows E1/2g
$(2, -2, 1, -1, 0, \sqrt2, -\sqrt2, 0)$, E5/2g
$(2, -2, 1, -1, 0, -\sqrt2, \sqrt2, 0)$ and G3/2g $(4, -4, -1, 1, 0, 0, 0, 0)$
on E, -E, C3, -C3, C2, C4, -C4, C4^2, and the same on the improper columns,

$$
N_{\mathrm{E5/2g}} = \frac{2}{96}\bigl[12 + 12 + 6\cdot2 + 6\cdot2\bigr] = 1,
\qquad
N_{\mathrm{G3/2g}} = \frac{2}{96}\bigl[24 + 24\bigr] = 1,
\qquad
N_{\mathrm{E1/2g}} = \frac{2}{96}\bigl[12 + 12 - 12 - 12\bigr] = 0,
$$

and the u rows give 0. So $D^{(5/2)} = \mathrm{E5/2g} \oplus \mathrm{G3/2g}$
($6 = 2 + 4$), the $\Gamma_7 \oplus \Gamma_8$ of a $J = 5/2$ ion (Ce3+, Sm3+
with the odd parity, Mn2+ and Fe3+ with the even parity of $d^5$) in a cubic
field.

#### The ground multiplet of a configuration

For $n$ equivalent electrons of the shell l ($1 \le n \le 4l+2$) Hund's rules
give the ground multiplet:

- S maximal: the $n_\uparrow = \min(n, 2l+1)$ up spins are placed first,
  $S = (n_\uparrow - n_\downarrow)/2$;
- L maximal for that S: each spin fills $m_l = l, l-1, \ldots$ from the top,
  $L = \bigl|\sum m_l\bigr|$;
- $J = |L - S|$ for a shell less than half full and $J = L + S$ for a shell
  half full or more (at half filling L = 0 and both are S);
- the parity is the product of $(-1)^l$ over the electrons, $P = (-1)^{n l}$:
  odd for $f^n$ with an odd n, even for every $d^n$.

The term ${}^{2S+1}L_J$ is written with the letters S, P, D, F, G, H, I, K,
... of L = 0, 1, 2, ... For the f shell this gives ${}^2F_{5/2}$,
${}^3H_4$, ${}^4I_{9/2}$, ${}^5I_4$, ${}^6H_{5/2}$, ${}^7F_0$, ${}^8S_{7/2}$,
${}^7F_6$, ${}^6H_{15/2}$, ${}^5I_8$, ${}^4I_{15/2}$, ${}^3H_6$, ${}^2F_{7/2}$
and ${}^1S_0$ for $n = 1, \ldots, 14$, the ground multiplets of the trivalent
lanthanide ions Ce3+ to Lu3+ (their levels in O_h, I_h and C5v are a table of
section 02-17).

#### Number of crystal-field parameters

The crystal field acting on the electrons of the shell is expanded in
spherical tensors,

$$
H_\mathrm{CF} = \sum_{k} \sum_{q=-k}^{k} B_k^q \sum_{\text{electrons}} C_q^{(k)}(\hat{\mathbf r}),
$$

and is invariant under G. Its part of rank k is therefore a G-invariant
vector of the $2k+1$ harmonics of degree k, which carry $D^{(k)}$ with the
parity $(-1)^k$. The number of independent real parameters of rank k is the
dimension of that invariant space, the multiplicity of the totally symmetric
row,

$$
n_k(G) = \frac{1}{|G|}\sum_{g \in G} \chi^{(k,(-1)^k)}(g),
$$

that is the multiplicity of A1g (A1, A, Ag, ...) in the `* Result *` of the
shell l = k: d for k = 2, g for k = 4, i for k = 6. The harmonics carry a
real representation, so the invariants form a real space of that dimension;
a pair row is never the totally symmetric one. Only some ranks act on the
multiplet:

- $k \le 2J$: the reduced matrix element $\langle J \| T^{(k)} \| J \rangle$
  vanishes for $k > 2J$ (the triangle rule);
- $k \le 2l$ and k even inside one configuration $l^n$:
  $\langle l \| C^{(k)} \| l \rangle \propto
  \begin{pmatrix} l & k & l \\ 0 & 0 & 0 \end{pmatrix}$, which is 0 for
  $k > 2l$ and for odd k; the odd ranks of a field without the inversion
  connect configurations of opposite parity only;
- $k = 0$ shifts all levels equally and is not listed.

So the block lists $k = 2, 4, \ldots$ up to $\min(2J, 2l)$ for a
configuration and up to $\min(2J, 6)$ for a `J=` token, where the shell is
not known and the limit of an f shell is taken. The counts for the 60 point
groups, from `crystod-group --ligand-field J=6 --point-group PG` (the same
numbers as the totally symmetric rows of `--ligand-field d`, `g` and `i`):

| point groups | $n_2$ | $n_4$ | $n_6$ |
|---|---|---|---|
| 1, -1 | 5 | 9 | 13 |
| 2, m, 2/m | 3 | 5 | 7 |
| 222, mm2, mmm | 2 | 3 | 4 |
| 4, -4, 4/m | 1 | 3 | 3 |
| 422, 4mm, -42m, 4/mmm | 1 | 2 | 2 |
| 3, -3 | 1 | 3 | 5 |
| 32, 3m, -3m | 1 | 2 | 3 |
| 6, -6, 6/m, 5, -5 | 1 | 1 | 3 |
| 622, 6mm, -6m2, 6/mmm, 52, 5m, -5m | 1 | 1 | 2 |
| 23, m-3 | 0 | 1 | 2 |
| 432, -43m, m-3m | 0 | 1 | 1 |
| 235, m-3-5 | 0 | 0 | 1 |
| -10, -10m2, 10, 10/m, 1022, 10mm, 10/mmm | 1 | 1 | 1 |
| 8, -8, 8/m, 822, 8mm, -82m, 8/mmm, 12, -12, 12/m, 1222, 12mm, -122m, 12/mmm | 1 | 1 | 1 |

For even k an improper operation $i\,p$ acts on the harmonics as its proper
part p, so the counts depend only on the Laue class, as the table shows. For
the cyclic group $C_N$ about z the invariant harmonics are those with
$q \equiv 0 \pmod N$, so $n_k(C_N)$ is the number of q with $|q| \le k$
divisible by N (the real and imaginary parts of $B_k^{\pm q}$ count
separately): 3 for $k = 6$ in 4, 3 and 5 for $k = 4, 6$ in 3, 3 for $k = 6$
in 5, 1 for $k = 2, 4, 6$ in 10; in the same way $B_4^{4}$ of 4/m and $B_6^{6}$ of 6, -6 and 6/m count as
two real parameters each. The groups 432, -43m and m-3m have
$n_4 = n_6 = 1$ and no rank-2 parameter, the $B_4$ and $B_6$ of the cubic
crystal-field Hamiltonian of Lea, Leask and Wolf (J. Phys. Chem. Solids 23,
1381 (1962)); 23 and m-3 have $n_4 = 1$ and $n_6 = 2$.

I_h has $n_2 = n_4 = 0$ and $n_6 = 1$. A multiplet with $J \le 5/2$ feels
only ranks up to 5, so it does not split at all: $D^{(J)}$ is irreducible
under I* for $J = 0, \tfrac12, 1, \tfrac32, 2, \tfrac52$ (Ag, E1/2g, T1g,
G3/2g, Hg, I5/2g in m-3-5), and $J = 3$ is the first integer J that splits
(T2g + Gg). Inside an f shell ($k \le 6$) the single rank-6 parameter fixes
the pattern of the levels of a multiplet with $J \ge 3$ up to one common
factor; inside a d shell ($k \le 4$) no multiplet splits in first order.

**Which terms are allowed.** The lines under `rank k: n` give the invariant
space itself. With $D^{(k)}(g)$ the action of g on the harmonics of degree k
(parity $(-1)^k$), the projector

$$
P^{(k)} = \frac{1}{|G|}\sum_{g \in G} D^{(k)}(g), \qquad
\operatorname{tr} P^{(k)} = n_k(G),
$$

maps every harmonic onto its totally symmetric part, and its image is the
space of the allowed rank-k terms. The harmonics are taken as real
(tesseral) solid harmonics about the z axis of the setting of the table,

$$
Z_{k0} = \Pi_{k0}, \qquad
Z_{kq}^{c} = \Pi_{kq}\, \operatorname{Re}(x+iy)^q, \qquad
Z_{kq}^{s} = \Pi_{kq}\, \operatorname{Im}(x+iy)^q \quad (1 \le q \le k),
$$

$$
\Pi_{kq}(z, r^2) = \sum_{j=0}^{\lfloor (k-q)/2 \rfloor} (-1)^j \binom{k}{j}
\binom{2k-2j}{k} \frac{(k-2j)!}{(k-2j-q)!}\, r^{2j} z^{k-2j-q},
$$

so that $Z_{kq}^{c}$ and $Z_{kq}^{s}$ are $r^k P_k^q(\cos\theta)\cos q\phi$
and $r^k P_k^q(\cos\theta)\sin q\phi$ up to a positive factor (with
$P_k^q$ taken without the Condon-Shortley phase $(-1)^q$), with integer
coefficients. A term of the output is a row of the reduced echelon form of
the invariant space in the coordinates
$(Z_{k0}, Z_{k1}^{c}, Z_{k1}^{s}, Z_{k2}^{c}, Z_{k2}^{s}, \ldots)$ (pivots
from left to right), written out as a polynomial; its tag lists the
coordinates that are not zero: `0` for $Z_{k0}$, `qc` for $Z_{kq}^{c}$, `qs`
for $Z_{kq}^{s}$. In an axial group a rotation by $\theta$ about z with
$z \to s z$ ($s = \pm 1$) multiplies the pair $(Z_{kq}^{c}, Z_{kq}^{s})$ by a
rotation through $q\theta$ and by $s^{k-q}$, so it keeps the pair only when

$$
e^{iq\theta} s^{k-q} = 1
$$

and removes it otherwise; this is the rule $q \equiv 0 \pmod N$ of $C_N$
above, and the twofold axes and mirrors of the setting then choose between
the cos and the sin harmonic. In the cubic and icosahedral groups a term
mixes several q with fixed ratios ($Z_{40} + c\, Z_{44}^{c}$ in m-3m, tag
`0, 4c`). The computation is exact: the operations of the 32 groups and of
the pentagonal point groups are generated by signed permutation matrices and
rotations (or rotoinversions) about z, which act on the coordinates by
rational matrices and by the rule above; 235 and m-3-5 are treated over
$\mathbb{Q}(\sqrt 5)$. Every printed polynomial is checked again to be
harmonic and invariant, and the number of terms is $n_k(G)$. The printed
polynomial is a positive multiple of the row (coprime integer coefficients),
so the leading harmonic of a term, its pivot, has a positive coefficient:
the q = 0 terms are positive multiples of the conventional
$Z_{20} = 3z^2 - r^2$ ($Z_{20}/2 = -x^2 - y^2 + 2z^2$),
$Z_{40} = 35z^4 - 30z^2r^2 + 3r^4$ and
$Z_{60} = 231z^6 - 315z^4r^2 + 105z^2r^4 - 5r^6$, with the signs of
$O_2^0$, $O_4^0$ and $O_6^0$.

In Stevens' operator equivalents the harmonics $Z_{kq}^{c}$ and $Z_{kq}^{s}$
correspond, up to a factor, to the operators $O_k^{q}$ and $O_k^{-q}$ (the
latter also written $O_k^{q}(s)$), so the tag of a term names the operators
that occur in $\sum_q B_k^q O_k^q$ and the polynomial fixes their ratio. The
factors themselves (the normalization of $O_k^q$ and the Stevens factors
$\theta_k$ of the multiplet) are not part of the output.

#### What the levels and the counts do not say

- **No energies.** The levels are the symmetry types of first-order
  perturbation theory inside one multiplet. Their energies, their order and
  their wave functions need the values of the $B_k^q$ (and the Stevens
  factors of the multiplet); the mixing with excited multiplets (J mixing) is
  not considered.
- **S-state ions.** The crystal field acts on the orbital coordinates. In a
  multiplet with $L = 0$ (Gd3+ ${}^8S_{7/2}$, Eu2+, Mn2+ and Fe3+
  ${}^6S_{5/2}$) every reduced matrix element of rank $k > 0$ vanishes, so
  the first-order splitting is zero although the symmetry allows the printed
  levels and the counts of the group; the observed small splitting comes
  from higher orders.
- **Kramers degeneracy.** Time reversal $\Theta$ is not an element of $G^*$
  and is not applied. With it every level of a half-integer J is at least
  twofold: a pair row is already one Kramers doublet, and a one-dimensional
  row with real characters (A1/2, A3/2, A5/2) is doubled, so the
  `4(A5/2) + 3(E1/2) + 3(E3/2)` of J = 15/2 in point group 5 are
  2 + 3 + 3 doublets (time reversal subsection of the double-group tables).
  An integer J (a non-Kramers ion) can have singlet levels.
- **Numbers, not operators.** The block counts the parameters; it does not
  list which $B_k^q$ survive or give the operator equivalents.

#### Checks of the crystal-field levels of a J multiplet

Testsuite section 02-17 compares whole outputs byte for byte, the ground
multiplets of f^1 to f^14 above and of d^1, d^5, d^9, the cubic levels for J
up to 15/2 and J = 2, 4, 6, 8, the counts of 24 of the groups of the table
and the cut-off $\min(2J, 2l)$ of configurations; it runs the two identities
of the reduction subsection over the 60 point groups for l = 0 to 6, checks
the dimension $2J+1$ for the 60 groups, J = 0 to 8 and both parities, and
reduces the characters of the closed sine formula, in float64 on the angles
of the printed $D^{(1/2)}$ row, over the printed tables and compares the
levels. Sections 02-22, 02-23, 02-25 and 02-26 repeat whole outputs
and the values of the icosahedral, the pentagonal, the decagonal and the
octagonal and dodecagonal point groups.

### Polynomial basis functions in space groups (`crystod-group --basis, --generate-basis`)

*Command:* `crystod-group --basis`, `crystod-group --generate-basis` — [02-15. Basis functions](crystod-group.md#02-15-basis-functions---basis)

How a polynomial about the origin is acted on in space-group mode, why some
zone-boundary points of non-symmorphic groups are refused, and which
convention fixes the functions of a complex-type irrep.

#### Bloch phases of polynomial basis functions and non-symmorphic zone-boundary points

In space-group mode a polynomial f(x, y, z) about the origin stands for the
Bloch-modulated function exp(i k.r) f(r). A little-group operation {R|t}
acts on it as the rotation R times the Bloch phase exp(-2 pi i k.t), and the
`* Little-group characters *` block includes these phases, as the small-irrep
characters of `--table` do.

The phases follow the multiplication of the little group only if
(kR1 - k).t2 is an integer for every rotation R1 and every translation t2 of
the little group, where R1 and t2 may come from two different operations
{R1|t1} and {R2|t2}. The product of these operations is
{R1R2|R1t2 + t1}, whose phase exp(-2 pi i k.(R1t2 + t1)) equals the product
of the two phases exp(-2 pi i k.t1) exp(-2 pi i k.t2) only when
k.(R1t2) - k.t2 = (kR1 - k).t2 is an integer. The condition
holds at GM, at every k point of a symmorphic group and at k points inside
the Brillouin zone. It fails at many zone-boundary points of non-symmorphic
groups, where the small irreps correspond to projective representations of
the little co-group. There the phase-carrying action on the polynomials does
not follow the group multiplication, so the polynomials span no
representation of the little group and cannot be decomposed into its small
irreps. Such a k point is refused instead of being given an incomplete
decomposition.

#### Active convention for complex-type polynomial basis functions

For a one-dimensional irrep with complex characters, such as GM3 and GM4 of
P4, the function that `crystod-group --basis` lists under a label transforms
with the characters of that label in `--table`. Both use the active
convention O_R f(r) = f(R^-1 r), as the SALC analysis of `crystod` does.
`crystod-group --basis x y z --sg P4 --kpoint 0 0 0` lists `GM3(1): [-Ix + y]`,
where `-Ix + y` = -i(x + i y). The four-fold rotation 4^+_001 multiplies it by
-i, which is the character of GM3 in
`crystod-group --table --sg P4 --kpoint 0 0 0`. A p shell at the origin of P4
gives the same SALC, GM3 = (p_x + i p_y)/sqrt2.

### Basis functions centred on the Wyckoff positions (`crystod-group --basis -c POSCAR`)

*Command:* `crystod-group --basis FUNC ... -c POSCAR` — [02-41. Basis functions centred on the Wyckoff positions of a structure](crystod-group.md#02-41-basis-functions-centred-on-the-wyckoff-positions-of-a-structure---basis--c-poscar)

Which irreps functions placed on the sites of a structure carry, why the
answer depends on the site and not only on the functions, and how it is
compared with the atomic displacements.

#### The representation of the Bloch sums

Let $\mathbf q_1, \dots, \mathbf q_n$ be the sites of one Wyckoff orbit in the
primitive cell (a *centre*) and $f_1, \dots, f_m$ the closed space of the
input functions (the `basis functions` line). The Bloch sums

$$
\phi^{\mathbf k}_{a\mu}(\mathbf r) = \sum_{\mathbf T} e^{i\mathbf k\cdot\mathbf T}\,
f_\mu(\mathbf r - \mathbf q_a - \mathbf T)
$$

span a space of dimension $nm$. An operation $g = \{R|\mathbf t\}$ of the
little group of $\mathbf k$ maps the site $\mathbf q_a$ to another site of the
orbit up to a lattice vector,
$R\mathbf q_a + \mathbf t = \mathbf q_b + \mathbf L_a(g)$, and the function
transforms as $(O_g\phi)(\mathbf r) = \phi(g^{-1}\mathbf r)$. With $R\mathbf k
\equiv \mathbf k$ this gives

$$
O_g\,\phi^{\mathbf k}_{a\mu} = e^{-i\mathbf k\cdot\mathbf L_a(g)}
\sum_\nu D_V(R)_{\nu\mu}\,\phi^{\mathbf k}_{b\nu},
\qquad
M(g) = P^{\mathbf k}(g) \otimes D_V(R),
$$

where $P^{\mathbf k}(g)_{ba} = e^{-i\mathbf k\cdot\mathbf L_a(g)}$ for the
site $b$ that $g$ sends $a$ to (zero otherwise), and $D_V(R)$ is the matrix of
$(O_R f)(\mathbf r) = f(R^{-1}\mathbf r)$ on the closed functions, with the
factor $\det R$ for the axial components Rx, Ry, Rz. The character is

$$
\chi_M(g) = \chi_V(R) \sum_{a:\ g\mathbf q_a = \mathbf q_a + \mathbf L_a(g)}
e^{-i\mathbf k\cdot\mathbf L_a(g)},
$$

a sum over the sites that $g$ leaves in place up to a lattice vector: only the
site-symmetry operations count, which is why the result depends on the site.
The multiplicity of a small irrep $\Gamma$ and the projector are

$$
m_\Gamma = \frac{1}{|G_{\mathbf k}|}\sum_{g} \chi_M(g)\,\chi_\Gamma(g)^*,
\qquad
\mathcal P_\Gamma = \frac{d_\Gamma}{|G_{\mathbf k}|}\sum_g \chi_\Gamma(g)^*\,M(g),
$$

with the sum over the little-group operations modulo the lattice
translations and $\chi_\Gamma$ the characters of spgrep (the characters of
`--table --sg SG --kpoint K`, Bloch phase $e^{-i\mathbf k\cdot\mathbf t}$ of a
translation). The printed functions are the columns of
$\mathcal P_\Gamma$ applied to the site functions, kept when linearly
independent of those before them, so their number is $m_\Gamma d_\Gamma$.

$M(g)$ is the action of the space group on functions in space, so
$M(g_1)M(g_2) = M(g_1g_2)$ holds at every k point. A polynomial about the
origin in `--basis --sg` stands for $e^{i\mathbf k\cdot\mathbf r}f(\mathbf r)$,
whose phases fail to multiply at some zone-boundary points of non-symmorphic
groups (previous section); a function on a site has no such failure, and no
k point is skipped.

#### The gauge of the Bloch sums

The SALC analysis of `crystod` uses the Bloch sums
$\sum_{\mathbf T} e^{i\mathbf k\cdot(\mathbf T + \mathbf q_a)} f(\mathbf r -
\mathbf q_a - \mathbf T)$, which differ from those above by the factor
$e^{i\mathbf k\cdot\mathbf q_a}$ of each site. The two matrices $M(g)$ are
related by a diagonal similarity transformation and have the same
characters, hence the same decompositions. The entries of $P^{\mathbf k}$
above are $e^{-i\mathbf k\cdot\mathbf L}$ with $\mathbf L$ a lattice vector
and $\mathbf k$ rational, roots of unity, so the coefficients have closed
forms also for sites with a free parameter (24e of Fm-3m), where the
other gauge gives phases $e^{i\mathbf k\cdot(\mathbf q_b-\mathbf q_a)}$ that
are not roots of unity of low order (coefficients such as 0.144956 + 0.989438 i
at W of CaTiF6).

#### The frame of the functions

x, y, z are the Cartesian axes of the primitive cell in which the k points
and the sites are given: with $L$ the matrix whose columns are the lattice
vectors of that cell, an integer rotation $R$ acts on the functions as
$W = L R L^{-1}$. That cell keeps the orientation of the POSCAR, unless the
standardization of spglib turns it (216 GaP of `example/test_POSCARs`, for
example), and is aligned with the symmetry directions of its group, so every
entry of $W$ is $0$, $\pm 1$, $\pm\tfrac12$ or $\pm\tfrac{\sqrt 3}{2}$
(checked on the 229 readable POSCAR files of `example/test_POSCARs` and on
cells turned by general angles). The functions of a centre of one site are
projected in exact arithmetic. On several sites the projector is computed in
floating point, and each coefficient is written in the closed form (rational
numbers, square roots, $i$) that matches it to $10^{-10}$ where one is
recognised, otherwise with six decimals: the coefficient $e^{i\pi/7}$ of the
second Al site of 194 AlAgO2 at $k_z = 1/7$ has no closed form in that set and
is written as `(0.900969 + 0.433884 i)`, and the API sets `"exact": False` for
that k point.

When the standardization turns the cell ($Q \neq 1$ in
$\mathbf r_{\text{prim}} = Q\,\mathbf r_{\text{in}} + \mathbf c$), the
function printed as $x$ is $\mathbf Q_1\cdot\mathbf r$ in the Cartesian axes
of the input cell, $\mathbf Q_1$ the first row of $Q$; the block
`* Cartesian axes of the basis functions (in the axes of the input cell) *`
prints the three rows. The labels of the irreps are those that CrystOD gives
to the input cell (they equal those of `crystod -c POSCAR --orbital`), while
k, the sites and x, y, z refer to the standardized primitive cell, so the
irreps of a k point can exchange labels relative to `--basis --sg`.

The two irreps of a complex-conjugate pair are listed separately, each with
its complex functions, as the small irreps of spgrep are; `crystod --axial`
merges such a pair into one real line, this mode does not.

#### Why the labels depend on the origin

The ISO-IR labels of the small irreps refer to the origin of the cell.
Moving the origin by $\mathbf p$ turns the operation $\{R|\mathbf t\}$ into
$\{R|\mathbf t + R\mathbf p - \mathbf p\}$, and the characters of the small
irreps in their tables, $\chi_\Gamma(\{R|\mathbf t\}) =
\chi^0_\Gamma(R)\,e^{-i\mathbf k\cdot\mathbf t}$ in a symmorphic group, then
describe the same functions with the factor
$e^{i\mathbf k\cdot(R\mathbf p-\mathbf p)}$ on the rotation $R$: the labels
of a function on a site change, while the function and the site do not. In
Pm-3m with $\mathbf p = (\tfrac12, \tfrac12, \tfrac12)$ the factor at R is
$e^{i\pi(n_1+n_2+n_3)}$ with $R\mathbf p - \mathbf p = (n_1, n_2, n_3)$:
$-1$ on the inversion, the fourfold rotations and the twofold rotations
about [110], $+1$ on the threefold rotations and the twofold rotations about
[001]. This is the character of A2u of m-3m; R4+ and R5- have the
characters of T1g and T2u on the rotations, and T1g x A2u = T2u, so the shift
exchanges them. The labels of `crystod` and of this mode are those of the
input cell; a function on a site therefore gets, in every setting of the
structure, the label of the displacement pattern that transforms as it in
that setting.

| k | Rx Ry Rz on Ti, Ti at the origin (Ti 1a, Sr 1b, O 3d) | Rx Ry Rz on Ti, Sr at the origin (Sr 1a, Ti 1b, O 3c) |
|---|---|---|
| GM | GM4+ | GM4+ |
| R | R4+ | R5- |
| X | X3+ + X5+ | X1- + X5- |
| M | M3+ + M5+ | M2+ + M5+ |

#### The comparison with the displacements

The atomic displacements of an element are the polar vector (x, y, z) centred
on each of its sites, so their irreps are those of the centres of that
element with the functions x, y, z: the p-shell SALC decomposition of
`crystod -c POSCAR --element EL --orbital p` at the same k point and with the
same labels. More generally, for the functions of an atomic shell (x, y, z;
Rx, Ry, Rz; the five quadratic functions; x^2 + y^2 + z^2; the seven cubic
harmonics) the decompositions of the centres of one element add up to the
p, axial, d, s and f decompositions of `crystod`, once the two irreps of a
complex-conjugate pair are counted as the one real line into which
`crystod --axial` merges them (148 at T, 87 at M, 202 and 196 at L). With
`--displacement`, a
displacement irrep that also occurs under a centre is printed under the
element with the functions of that centre: the displacement pattern of that irrep transforms as those
functions, and a bilinear coupling of the two is allowed by symmetry.

### Property tensors and Neumann's principle (`crystod-group --tensor`)

*Command:* `crystod-group --tensor` — [02-21. Property tensors](crystod-group.md#02-21-property-tensors---tensor)

Why the allowed forms of `--tensor` are invariants of the tensor
representation, and how they were checked.

The group theory is Neumann's principle: a property tensor is invariant under
every operation of the point group, so the allowed tensors are the invariants
of the tensor representation.

#### Validation of the tensor forms against Nye's tables

The counts reproduce Nye's tables for all 32 point groups (testsuite section
16): dielectric 6, 4, 3, 2, 1 from triclinic to cubic; piezoelectric 18 (1),
10 (m), 8 (2), 6 (3), 5 (mm2), 4 (4, -4, 3m, 6), 3 (222, 4mm, 6mm), 2 (-42m,
32, -6), 1 (422, 622, -6m2, 23, -43m) and 0 for 432 and the eleven
centrosymmetric groups; elastic 21, 13, 9, 7 or 6 (tetragonal, trigonal), 5
(hexagonal) and 3 (cubic); pyroelectric only in the ten polar classes.

The two routes of `--tensor raman` (the Raman-active irreps of a point group
with `--pg`/`--sg`, the Raman-active Gamma phonon irreps of a structure with
`-c`) give the same tensors (checked for Si, BaTiO3 and ZnO).

#### Tensors of the point groups with a fivefold axis and the elasticity of quasicrystals

For the fourteen point groups with a fivefold or tenfold axis the allowed
tensors are found as
for the 32 groups, from the matrices of the setting of `--table`, and every
entry is then made exact: rational for the pentagonal and decagonal point groups,
$a + b\sqrt 5$
for 235 and m-3-5 (from the echelon basis of the Galois-conjugate group,
$\sqrt 5 \to -\sqrt 5$). The number of independent components is checked
against the character formula $n = |G|^{-1} \sum_g \chi(g)$ of the tensor
representation. Up to rank 4 a fivefold axis acts as an axis of infinite
order, so a pentagonal group is transversely isotropic (5 elastic constants,
as 6/mmm); a tenfold axis does so up to rank 9, and up to rank 5 the
decagonal point groups have the forms of the hexagonal ones (subsection
[Decagonal point groups](#decagonal-point-groups), part "Tensors below rank
6"); 235 and m-3-5 are isotropic up to rank 5 (the first icosahedral
invariant that is not isotropic has degree 6), so their elastic tensor has
two constants with $c_{44} = (c_{11} - c_{12})/2$.

An icosahedral quasicrystal has a second strain. Its density is the section
of a periodic density in six dimensions, $\mathbb{R}^6 = E^\parallel \oplus
E^\perp$, and the hypercubic lattice carries the representation
$T_1 \oplus T_2$ of I ($T_{1u} \oplus T_{2u}$ of I_h): physical space
$E^\parallel$ is $T_1$, perpendicular space $E^\perp$ is $T_2$, whose
matrices are the Galois conjugates ($\tau \to 1 - \tau$) of those of $T_1$.
Besides the phonon displacement $\mathbf{u}$ there is the phason
displacement $\mathbf{w} \in E^\perp$, with the phason strain
$w_{ij} = \partial w_i / \partial x_j$, which transforms as $T_2 \otimes
T_1$. The elastic energy density

$$
f = \tfrac{1}{2} C_{ijkl}\, u_{ij} u_{kl} + \tfrac{1}{2} K_{ijkl}\, w_{ij} w_{kl}
  + R_{ijkl}\, u_{ij} w_{kl}
$$

has as many independent constants in each term as the identity row occurs in
the representation of that term. From the characters, $[T_1 \otimes T_1] = A
\oplus H$ and $T_2 \otimes T_1 = G \oplus H$, so $C$ has
$[\mathrm{Sym}^2(A \oplus H)]_A = 2$ constants, $K$ has
$[\mathrm{Sym}^2(G \oplus H)]_A = 2$ (usually called $K_1$ and $K_2$) and $R$
has $[(A \oplus H) \otimes (G \oplus H)]_A = 1$ (usually called $R$ or
$K_3$), 2 + 2 + 1 in all; the parities of I_h change nothing, both strains
being g. `crystod-group --tensor phason-elastic` and `--tensor phonon-phason`
([02-24](crystod-group-noncrystallographic.md#02-24-tensors-and-cosets-of-the-point-groups-with-a-fivefold-axis---tensor---coset))
print the invariant forms in the axes of the table and the conjugate axes of
perpendicular space; in other axes of $E^\perp$ the forms change by that
change of axes, the numbers of constants do not.

A pentagonal, decagonal, octagonal or dodecagonal quasicrystal has a
quasiperiodic plane and a periodic axis z: its perpendicular space is
two-dimensional, and the phason strain $w_{ij}$ has $i = 1, 2$ and
$j = 1, 2, 3$. The N-fold rotation acts on a lattice of rank four in the
plane, and perpendicular space carries the Galois conjugate of its
rotation: a rotation by $\theta$ about z acts on $(w_1, w_2)$ as the
rotation by $m\theta$, with $m = 3$ for N = 5, 8 and 10 and $m = 5$ for
N = 12, and every element acts there through its in-plane block alone (a
reflection $R(\theta) M_0$ as $R(m\theta) M_0$, the horizontal mirror as
$+1$, the inversion as $-1$). The same character count gives 5 + n_K + n_R
constants (5 + 5 + 6 in the Laue class $\bar 5$, 5 + 3 + 1 in 10/mmm,
5 + 4 + 0 in 12/mmm); the
rule, the counts of the eight Laue classes and the printed forms are in
[02-36](crystod-group-noncrystallographic.md#02-36-generalized-elasticity-of-the-quasicrystals-with-a-quasiperiodic-plane---tensor-phason-elastic-phonon-phason).

### Subduction: correlation tables and compatibility relations (`crystod-group --correlate, --correlate-kpath`)

*Command:* `crystod-group --correlate`, `crystod-group --correlate-kpath` — [02-09. Correlation and compatibility](crystod-group.md#02-09-correlation-and-compatibility---correlate---correlate-kpath)

How the correlation tables, the correlation of a group-subgroup pair of
structures and the compatibility relations are built, how their labels are
fixed, and how they compare with CORREL, DCORREL and COMPATIBILITY RELATIONS
of the Bilbao Crystallographic Server.

The group theory of all three forms is the subduction of a representation:
restricted to a subgroup H, an irrep of G is reduced into the irreps of H.

#### Conjugacy classes of subgroups in the point-group correlation table

For `--correlate --pg G --subgroup H`, all subgroups of G are generated (98
for m-3m), and those of type H are grouped into conjugacy classes under G.
Each class is one column: an orientation of H that no operation of G turns
into another. Every row is checked: the multiplicities are integers and the
dimensions add up to that of the irrep of G.

#### Wave-vector sectors in the group-subgroup correlation

In `--correlate --supergroup-poscar P --subgroup-poscar C`, a parent arm k
carries the wave vector k' = B k of H, with B the sublattice basis
(k'_j = k . b_j). The arms with the same k' (modulo the reciprocal lattice of
H) form a *sector*; the sectors that an operation of H maps onto each other
form one star of H, printed as one block.

Checks applied to every row: the character at the identity is the dimension
of the sector, the dimensions add up per sector and over all stars of H to
the dimension of the parent irrep, every label carries the k name of its
sector, and every arm of one star of H gives the same decomposition (the
gauge of the translation phases at the non-symmorphic points of H).

#### Labels of the subgroup in the group-subgroup correlation

The labels of H are ISO-IR labels in the ISO-IR frame of the subgroup
structure file (the frame in which every other command names the irreps of
that structure), printed under `* Subgroup *` as a basis and an origin in
parent conventional units. The origin is reduced modulo the lattice of H, so
it can differ by a parent lattice vector from the origin p of the
transformation block, which is reduced modulo the parent lattice. Labels at
zone-boundary points depend on that origin: with the parent POSCAR of AlF3
set up with Al at (1/2, 1/2, 1/2), R1+ becomes GM1- [A1u] of R-3c instead of
GM2+ [A2g], as DCORREL gives for the origin shift p = (1/2, 1/2, 1/2). The
Mulliken symbols in brackets (at GM, on both sides) come from the
point-group tables (computed with spgrep, names in phonopy's convention; for H
in the axes of spglib's conventional cell of H: in
the SrTiO3 example the a axis of I4/mcm is a face diagonal of the cubic cell,
so the Eg strain GM3+ becomes A1g + B2g, not A1g + B1g).

#### Group-subgroup correlation compared with DCORREL

For the SrTiO3 pair Pm-3m -> I4/mcm (`POSCAR_SrTiO3_Pm-3m`,
`POSCAR_SrTiO3_I4mcm` of `example/02-09_correlate`) every row is that of DCORREL
(Bilbao) for the same pair.

ISO-IR (Miller-Love, ISOTROPY) and CDML (Bilbao) labels coincide at the
special points of these examples: the SrTiO3, BaTiO3 and AlF3 pairs reproduce
DCORREL row for row (the one-dimensional irreps X1 to X4 of P4mm included).
They can differ on some lines and planes (CDML V of I4/mmm is ISO-IR LD, DT3
and DT4 of Fm-3m are exchanged, see `crystod/dirpro_line_names.py`); compare
characters (`crystod-group --table --sg SG --kpoint kx ky kz`), not numbers,
there.

DCORREL groups the parent k vectors by the conventional reciprocal lattice of
the subgroup and lists one representative per group; this command lists every
parent star. For I4/mcm, DCORREL has no rows for the two M arms
(1/2, 0, 1/2) and (0, 1/2, 1/2) that fall onto the X arms of I4/mcm
(M1+ -> X2+, M5+ -> X1+ + X4+, ...); without them the three arms of M would
not add up.

The ferroelectric phase of BaTiO3 (`POSCAR_BaTiO3_Pm-3m`,
`POSCAR_BaTiO3_P4mm`, the same cell with an origin shift along the polar
axis) keeps the cell, so every star of Pm-3m maps onto special points of P4mm:
GM4- (T1u) -> GM1 [A1] + GM5 [E] (the polar mode), R -> A, X -> X (two arms)
and Z (one arm), M -> M (one arm) and R (two arms), e.g. `X1-(1) -> Z4(1)`,
`X5-(2) -> X1(1) + X4(1)`, `M5+(2) -> R2(1) + R4(1)`. The a-a-a- tilts of AlF3
(`POSCAR_AlF3_Pm-3m`, `POSCAR_AlF3_R-3c`) give R4+ -> GM1+ [A1g] + GM3+ [Eg],
X and M -> F (`X1+(1) -> F2+(1)`, `M3+(1) -> F2+(1)`), and L and T of R-3c from
LD of Pm-3m (6 and 2 of its 8 arms: `2 x LD2(1) -> L1(2)`,
`2 x LD3(2) -> T1T2(4)`).

#### Double-valued irreps in the group-subgroup correlation

With `--spinor`, the characters of G on every arm are those of its
double-valued small irreps at the tabulated arm, conjugated with the SU(2)
sign of each operation; H is built in the same Cartesian frame, so that every
operation of H has the SU(2) matrix it has in G (checked operation by
operation). Besides the checks of the single-valued rows, every run checks
that restriction commutes with the spin-1/2 product,
Res_H(Gamma x D(1/2)) = Res_H(Gamma) x D(1/2), for every single-valued irrep
Gamma of G on every arm of H.

The numbers differ from those of DCORREL, which follows the Bilbao tables:
for Pm-3m Γ6, Γ7, Γ8, Γ9, Γ10, Γ11 of Bilbao are `-GM6+`, `-GM7+`, `-GM6-`,
`-GM7-`, `-GM8+`, `-GM8-` (the same at R; M6..M9 are `-M7+`, `-M6+`,
`-M7-`, `-M6-`), for I4/mcm Γ6..Γ9 are `-GM7+`, `-GM6+`, `-GM7-`, `-GM6-`,
P6/P7 are `-P7`/`-P6` and X5/X6 are `-X5+`/`-X5-`, for P4mm Γ6/Γ7 are
`-GM7`/`-GM6` (likewise at M, A and Z), for R-3c Γ4Γ5, Γ6Γ7, Γ8, Γ9 are
`-GM4+/-GM5+`, `-GM4-/-GM5-`, `-GM6+`, `-GM6-` and F3F4, F5F6 are
`-F3+/-F4+`, `-F3-/-F4-` (by the characters of the Bilbao tables of the
`irrep` package, by the D x D(1/2) fingerprints for R-3c). Through this
correspondence every double-valued row of DCORREL_Pm-3m_I4mcm, _P4mm and
_R-3c is reproduced (I4/mcm again with the four M -> X rows that DCORREL
omits). The NOTE lines say where the names differ from Bradley & Cracknell
(1972), as in `--correlate-double-group`.

#### Compatibility relations along a symmetry line: construction and labels

In `--correlate-kpath` the small irreps of both end points are restricted to
the little group of the point `kdelta` of the line, with the translation
phases corrected for the difference of the wave vectors, and decomposed into
the ISO-IR irreps of the line at `kdelta`. Their dimensions always add up to
the dimension of the end-point irrep.

ISO-IR numbering of the Delta line of Pm-3m (little co-group 4mm, with the
characters of `crystod-group --table --sg Pm-3m --kpoint 0 1/4 0`; m_100,
m_001 are the axial mirrors, m_101, m_-101 the diagonal ones): DT1 = A1
(Delta1 of Bouckaert, Smoluchowski and Wigner), DT2 = B1 (Delta2, +1 on the
axial mirrors), DT3 = B2 (Delta2', +1 on the diagonal mirrors), DT4 = A2
(Delta1'), DT5 = E (Delta5). So GM4- (T1u) -> Delta1 + Delta5 and GM5+ (T2g)
-> Delta2' + Delta5. The CDML numbering of the Bilbao tables can differ from
ISO-IR for the one-dimensional line irreps (DT3 and DT4 are exchanged in
Fm-3m); compare characters, not numbers, across the two conventions.

#### Subduction of double-valued irreps

*Command:* `crystod-group --correlate --pg m-3m --subgroup 4/mmm --spinor`, `crystod-group --correlate-kpath --sg Pm-3m --kpoint GM X --spinor` — [02-33. Compatibility relations of double-valued irreps](crystod-group.md#02-33-compatibility-relations-of-double-valued-irreps---correlate---correlate-kpath---spinor)

A double-valued irrep Γ of G is a representation of the double group: each
operation g appears twice, as (U, g) and (−U, g) with the two SU(2) matrices
of its rotation, and χ_Γ(−U, g) = −χ_Γ(U, g). Restricting Γ to a subgroup H
means evaluating it on the elements of the double group of H. These are the
same pairs (±U, h), because an element of H is an element of G. The
reduction

$$
m_\Delta = \frac{1}{|H|}\sum_{h\in H}\chi_\Delta(U_h, h)^{*}\,\chi_\Gamma(U_h, h)
$$

therefore needs one SU(2) matrix U_h for every h, the same in both
characters. Summing over the |H| elements with one lift each is enough,
because the barred element contributes the same product
(−χ_Δ)*(−χ_Γ). If Γ were read with U_h and Δ with −U_h on some h, those
terms would change sign and the multiplicities would be wrong, typically not
integers. The two tables must therefore agree on which column is which lift:

* For point groups, the lift of non-negative trace, 2 cos(θ/2) ≥ 0, is the
  unbarred column in both tables. A twofold rotation or a mirror has
  U² = −1, so every real (or pair) row vanishes on it. For the groups with a
  fivefold or tenfold axis (235, m-3-5, the pentagonal and decagonal groups)
  the column of an element is the one with its determinant and its
  w = cos(θ/2) = tr U/2; in these tables, and in the tables of their
  crystallographic subgroups, two columns with one determinant and one w
  carry the same real and pair rows (checked when the tables are read), so
  the restricted characters need no class names.
* For the little groups of a space group, the lift is read off the Seitz
  symbol of the operation (section 02-32), the same at the end point and on
  the line. The character at k0 is carried to kdelta = k0 + δ with the
  Bloch factor exp(−2πi δ·t) of each operation {R|t}, exactly as for the
  single-valued compatibility relations.

**Relation to D(1/2).** Every double-valued irrep Δ of a little group lies
in some Γ × D(1/2), with Γ single-valued. Restriction commutes with the
product by D(1/2), whose characters tr U do not depend on k:

$$
(\Gamma\times D^{1/2})\!\downarrow\! H = (\Gamma\!\downarrow\! H)\times D^{1/2}.
$$

Hence, for every single-valued irrep A at an end point, A × D(1/2) of
`--correlate-double-group` at the point, carried through the double-valued
rows, must equal the single-valued row of A followed by × D(1/2) on the line.
The gated sweep of testsuite section 02-33 (`CRYSTOD_SPINOR_COMPAT_SWEEP=1`)
checks this identity for every special point and line of the 230 space
groups; the default run checks 11 of them. For point groups the same role is played by D(J): D(J)
restricted from O(3) to G and then to H must equal D(J) restricted to H
directly, for every half-integer J.

Time reversal is not applied. A complex irrep of the unitary group on the
line is a row of its own, and the degeneracy that time reversal adds is
Herring's test of the little group at a point of the line
([Double-group character tables of the little group of k](#double-group-character-tables-of-the-little-group-of-k)).

### Landau free-energy invariants and the Landau and Lifshitz conditions (`crystod-group --invariants`)

*Command:* `crystod-group --parent SG --irrep IR --invariants` — [02-04. Invariant polynomials](crystod-group.md#02-04-invariant-polynomials---invariants)

What the invariant polynomials of `--invariants` are, how they are found and
counted, and how the Landau and Lifshitz conditions and the fixed spaces of
the secondary order parameters follow from characters.

The group theory: the free energy is a polynomial in the order-parameter
components that every operation of the parent group leaves unchanged, and the
command lists a basis of these **invariant polynomials** degree by degree.

#### How the invariant polynomials are found and checked

The invariants are found numerically, as the polynomials unchanged by the
generators of the group, and their number at every degree is checked against
the **Molien series**, computed independently from the traces of the
representation matrices. A mismatch stops the command with an error.

#### Invariant bases compared with ISOTROPY INVARIANTS

ISOTROPY's INVARIANTS uses its own real basis of the irrep, related to the
CrystOD basis by an orthogonal transformation: the polynomials can look
different (permuted or rotated components), while the numbers of invariants
agree.

#### Counting the cubic and Lifshitz invariants

The Landau condition counts the cubic invariants. The Lifshitz condition
counts the independent Lifshitz invariants Q_i dQ_j/dx - Q_j dQ_i/dx, i.e.
the multiplicity of the identity in the antisymmetric square of the irrep
times the polar vector.

Both counts are computed from the characters, for the physically irreducible
representation (the doubled real form of a complex pair). The cubic counts
are those of the Molien-checked invariants; the Lifshitz counts have not been
compared with ISOTROPY's `SHOW LIFSHITZ` over all irreps.

#### Fixed spaces of the secondary order parameters

In the `--secondary` table, `n_free`, the number of free parameters of an
irrep fixed by the isotropy subgroup H (the dimension of its fixed space), is
computed as the average of the character over H.

### Multi-electron terms: symmetrized products and the Pauli principle

*Command:* `crystod-group --multiplet` — [02-18. Multi-electron terms](crystod-group.md#02-18-multi-electron-terms---multiplet)

#### Coulomb multiplet energies: Gaunt coefficients, Racah parameters and configuration interaction

The two-electron integrals behind the multiplet energies of
`crystod-group --multiplet --orbital` (section 02-18 of the `crystod-group`
page) are built from exact Gaunt coefficients (F^0 = A + 7C/5,
F^2 = 49B + 7C, F^4 = 63C/5), the Coulomb Hamiltonian over the Slater
determinants of the configuration, and each term is isolated by S^2 and
point-group projectors; doubly-occurring terms mix (configuration
interaction) and their two energies are printed in closed form
(e.g. 3A - 3B + 3C +- 3sqrt(2)B in (t2g)^2(eg)^1). Every run is closed by
the trace identity sum (2S+1) dim E = tr(H_ee); the free-ion limit is
reproduced exactly ((T1u)^2 with --orbital p gives ^3P = F0 - 5F2,
^1D = F0 + F2, ^1S = F0 + 10F2).

#### The Pauli principle in multi-electron terms: antisymmetrized squares and CI matrices

Of the plain direct product T2g x T2g = A1g + Eg + T1g + T2g (as printed by
`crystod-group --product`, section 02-01 of the `crystod-group` page), the Pauli
principle pairs only the antisymmetric square (T1g) with the spin
triplet — `crystod-group --multiplet` performs this antisymmetrization
exactly, for any filling of any shell (hole equivalence and closed shells come out
automatically: (t2g)^4 gives the (t2g)^2 terms, (t2g)^6 gives ^1A1g).
Validated against the standard crystal-field term tables (t2g^n, eg^n,
t2g^2 eg^1 in Oh; e^2 in Td and C3v).

For two-shell configurations, the doubly-occurring terms (the CI pairs) are additionally printed as their **CI matrix in the coupled-parent basis** |shell1(S1 Gamma1) shell2(S2 Gamma2)> — the representation used by the Tanabe-Sugano/Griffith strong-field tables — e.g. for (t2g)^2(eg)^1: the ^2Eg block is <t2g^2(^1A1g)eg|H|...> = 3A + 8B + 6C, <t2g^2(^1Eg)eg|H|...> = 3A - B + 3C, off-diagonal ±10B, whose eigenvalues are exactly the printed 3A + (7/2)B + (9/2)C ± (1/2)√(481B² + 54BC + 9C²) (the off-diagonal sign is a basis convention; books may differ).

### POSCAR-CIF conversion and space-group settings (`crystod-group --poscar2cif, --cif2poscar, --cif-axis`)

*Command:* `crystod-group --poscar2cif`, `--cif2poscar`, `--cif-axis` — [02-08. POSCAR <-> CIF](crystod-group.md#02-08-poscar---cif---poscar2cif----cif2poscar) and [Axis settings](crystod-group.md#axis-settings---cif-axis---spacegroup-set)

How the Bilbao-style CIF writer was validated, and how the settings listed by
`--cif-axis` are derived.

#### Validation of the Bilbao-style CIF writer

The CIF of `--poscar2cif` was validated against a Bilbao reference file
(identical operator set), the ITA Pnma general positions, and pymatgen
round-trip re-reading. `--cif2poscar` round trips reproduce the original
primitive structure exactly (SrTiO3, ScF3, F-centred NaCl: 2-atom primitive by
default, 8-atom conventional with `--conventional`).

#### How the axis settings of `crystod-group --cif-axis` are derived

Fractional coordinates transform as `x_setting = P x_input + p` (column
form), and the lattice vectors of the setting are the rows of
`inv(P).T L_input`. The first setting is spglib's standardization of the
input (the input itself when it is the conventional cell of one of the
settings); the other settings of a monoclinic or orthorhombic group follow
from it with the matrices of the International Tables, so the lengths always
follow the axes text: the axis permutation (`(-c, b, a)`: a' = -c, b' = b,
c' = a) and, for the monoclinic cell choices, a2 = -a1 - c1, c2 = a1 and
a3 = c1, c3 = -a1 - c1 (unique axis b; the other unique axes permute these).
The settings of the other groups (origin choices, hexagonal or rhombohedral
axes) are spglib's standardization into each Hall setting.

`<- input` marks the setting the file is in: the input cell has exactly the
symmetry operations of that Hall symbol, origin included, and its row then
has `P` = 1 and `p` = 0.

### Spin-orbit compatibility relations of single-valued irreps (`crystod-group --correlate-double-group`)

*Command:* `crystod-group --correlate-double-group` — [02-10. Spin-orbit compatibility](crystod-group.md#02-10-spin-orbit-compatibility---correlate-double-group)

What the relations printed by `--correlate-double-group` are, how they are
computed and checked, and how they read in Koster's notation. The names of
the double-valued irreps are explained with `crystod --spinor`
([Double-valued irreps](#double-valued-irreps-and-their-names-crystod---spinor)).

For every single-valued (spinless) small irrep Γ at a k point the command
gives the double-valued (spinor) small irreps of

    Γ x D(1/2) = Σ_j m_j Δ_j,

where D(1/2) is the spin-1/2 representation: a level of a scalar-relativistic
band structure with irrep Γ splits into the levels Δ_j, and every band of a
calculation with spin-orbit coupling carries one of them.

#### Spin-orbit compatibility relations in Koster's notation

At R of Pm-3m (little co-group m-3m) the relations are Γ1 -> Γ6, Γ2 -> Γ7,
Γ3 -> Γ8, Γ4 -> Γ6 + Γ8 and Γ5 -> Γ7 + Γ8 for each parity
(`R4-(3) -> -R6-(2) + -R8-(4)`, ...). On the line DT of Pm-3m (`--kpoint
0 1/4 0`, little co-group 4mm), DT1, DT4 -> -DT6, DT2, DT3 -> -DT7 and
DT5 -> -DT6 + -DT7 are, in Koster's C4v notation, A1, A2 -> Γ6, B1, B2 -> Γ7,
E -> Γ6 + Γ7.

A tied pair (the E(3/2) pair `-GM4+`, `-GM5+` of R-3m at GM, or `-GM3`,
`-GM4` of 2, m and 2/m) always occurs together in the same relations, so the
relations do not depend on how such a pair is ordered.

#### How the spin-orbit compatibility relations are computed and checked

The space group is realised by a generic structure with exactly its symmetry,
in the primitive basis and ISO-IR frame of the tables, and the characters
chi_Γ(g) tr U_g on the coset representatives of the little group (the SU(2)
matrices U_g of spgrep's spinor irreps) are reduced into the double-valued
small irreps (`crystod.wavecar_irreps.spin_orbit_compatibility`, the scalar
bridge of the spin-orbit crystal-orbital diagrams). Every run checks that the
single-valued labels are those of the ISO-IR table at a special point (off
the special points, that they all carry one k name), that each row adds up
to 2 dim Γ, and, D(1/2) being self-conjugate, that every double-valued irrep
Δ_j is reached with Σ_i m_ij dim Γ_i = 2 dim Δ_j. All 230 space groups were
run at every tabulated special point (1381 k points, 5408 relations) without
a failed check or a generic name; the single-valued characters of the generic
structure agree with the tabulated ISO-IR small characters at every one of
them, and the relations summed over an atomic shell give the irreps
`crystod --spinor` prints for real structures (Ti 3d of SrTiO3, Bi 6p of Bi,
Si 3p, Zn 3d of ZnO, Mn 3d of P2/m MnO2, Ti 3d of rutile TiO2).

### Character tables of the 32 crystallographic point groups in Bethe notation

*Command:* `crystod-group --table --pg PG`, and every `--pg` mode of sections 02-01, 02-02, 02-09 and 02-15 to 02-21; the input in Bethe notation of `--product`, `--jahn-teller` and `--multiplet` — [02-13. Bethe notation for point-group irreps](crystod-group.md#02-13-bethe-notation-for-point-group-irreps---pg)

Where the character tables of the 32 crystallographic point groups come from,
how their irreps get their names, and what the Bethe notation of a point-group
irrep means. The same tables give the Mulliken symbols at Gamma of `crystod-phonon`,
`crystod-mag`, `crystod --extract-irrep` and `--correlate --supergroup-poscar`.

#### Characters computed with spgrep, conventions of phonopy

The characters are computed at run time with spgrep (K. Shinohara, A. Togo and
I. Tanaka, *J. Open Source Softw.* **8**, 5269 (2023)). For each point group
CrystOD stores only what spgrep does not have, in `crystod/point_group_tables.py`:
the class names in column order, the integer matrices of every class (lattice
basis, hexagonal axes for the trigonal and hexagonal groups) in a fixed order,
the irrep names in row order, and for every name a short identification key.
These conventions are those of the point-group character tables of phonopy
(`phonopy/phonon/character_table.py`, A. Togo, BSD-3-Clause), so the class
names (`C4^2`, `sgh`, `C2'`), the order of the classes, of the irreps and of
the matrices inside a class, and the Mulliken names (B1/B2 of 622 and 6/mmm
included) are the ones CrystOD printed before. The module holds 36 records: the
32 groups and the second settings of -42m, 3m, -3m and -6m2 (`-4m2`, `31m`,
`-31m`, `-62m`), which `--correlate` uses for the orientations of a subgroup.
It is written by `script/gen_point_group_tables.py`; the complete table is not
stored.

For a record, spgrep computes the physically irreducible representations
$D_i$ of the stored matrices (`real=True`), and the character of irrep $i$ on
class $c$ is the trace $\chi_i(c) = \operatorname{tr} D_i(g)$, $g \in c$. It
must be the same for every $g$ of the class and an integer within $10^{-8}$.
With the class sizes $n_c$ and the order $|G|$ the rows must then form a
complete set:

$$
\sum_c n_c\,\chi_i(c)\,\chi_j(c) = 0 \quad (i \ne j), \qquad
\sum_c n_c\,\chi_i(c)^2 = m_i\,|G|, \qquad
\sum_i \frac{\chi_i(E)^2}{m_i} = |G|,
$$

with $m_i = 1$ for a real irrep and $m_i = 2$ for a complex-conjugate pair
(below). A failure of any of these checks is an internal error that names the
point group; no table is guessed.

The names are attached through the keys, never through the position of an
irrep in spgrep's list (which depends on spgrep's internal choices). The key
of a name is its characters on the smallest set of classes that separates all
rows. For m-3m the classes C2 and i suffice: A1g (1, 1), A2g (-1, 1),
Eg (0, 2), T1g (-1, 3), T2g (1, 3), and the u irreps with the opposite sign
at i. Over the 36 records one record needs no class (point group 1), 14 need
one, 18 two and 3 three. Every irrep of spgrep must match the key of exactly
one name and every name must be matched once. The result has the shape of an
entry of phonopy's table (the class names, the characters as tuples of
integers, the matrices of each class), so every mode reads it as before.

Testsuite section 02-13 compares the 36 records field by field with phonopy's
own table (names, order, types, the order of the matrices in each class),
checks that the stored matrices are a setting of spgrep's point-group data,
and that `script/gen_point_group_tables.py --check` finds the module up to
date. phonopy is not imported by any `--pg` mode.

#### Bethe notation of a point group: the reference space group

At the Gamma point every translation acts as the identity,
$e^{-i\mathbf{k}\cdot\mathbf{t}} = 1$, so a Gamma irrep of a space group G is an
irrep of the factor group G/T, which is isomorphic to the point group P of G:

$$
D^{\Gamma}(\{R\,|\,\mathbf{t}\}) = D(R).
$$

The Gamma irreps of every space group of a point group are therefore the
irreps of that point group, and the ISO-IR tables give each of them a label
GMn (with `+`/`-` for g/u). The numbers are a convention of each space group,
so a point group gets its labels from one fixed group, its **reference space
group**: the symmorphic group with a primitive lattice whose point group is in
the setting of the table of `--pg` (entry 0 of the record): Pm-3m (221) for
m-3m, P4 (75) for 4, Pmm2 (25) for mm2, P-42m (111) for -42m, P321 (150) for
32, P3m1 (156) for 3m, P-3m1 (164) for -3m, P-6m2 (187) for -6m2. The
dictionary of [section 02-13](crystod-group.md#02-13-bethe-notation-for-point-group-irreps---pg)
was generated with the ISO-IR labeller of CrystOD on these groups, by matching
the Gamma characters on the stored matrices to the named rows, and is stored
in `crystod/point_group_tables.py`.

The numbering does not follow the Mulliken names (GM4 = B2 and GM3 = B3 in
222; GM4 = T2 in -43m but T1 in 432), and for mm2, -42m and -6m2 it depends on
the space group. A comparison over the 230 space groups (the ISO-IR labeller of
CrystOD, conventional standard setting, characters matched on the rotations of
the table) finds the assignment of the reference space group in 215 of them,
and in P312, P3_112 and P3_212 (149, 151, 153), whose twofold axes are not
those of the table of 32, the characters on the classes E, C3 and `C2'` give
the labels of P321 as well: 218 of 230. The 12 exceptions are Amm2, Aem2, Ama2
and Aea2 (38 to 41), which swap GM3 and GM4 of Pmm2, the groups with -42m in
the other orientation (115 to 120), which assign GM2, GM3 and GM4 to other
irreps, and P-62m and P-62c (189, 190), with -6m2 in the other orientation,
which swap GM2 and GM4 (`A2'` and `A1''`; GM3 is `A2''` in both).

#### Complex-conjugate pairs

The groups 3, 4, 6, -3, -4, -6, 4/m, 6/m, 23 and m-3 have one-dimensional
irreps with complex characters, which come in complex-conjugate pairs. With
`real=True` spgrep returns each pair $D \oplus D^*$ as one real irrep of
dimension 2, with the characters $\chi_D + \chi_D^* = 2\,\mathrm{Re}\,\chi_D$
and $m = 2$ in the relations above. In point group 4 the members GM3 and GM4
have the characters $(1, \mp i, -1, \pm i)$ on the operations E, C4, C2,
C4^3 (the upper sign for GM3, as `--table --sg 75 --kpoint 0 0 0` prints it);
the pair has $(2, 0, -2, 0)$, which is the row E of `--table --pg 4`
(2, 0, -2 on the classes E, C4, C2), and
$\sum_c n_c \chi^2 = 4 + 0 + 4 = 8 = 2|G|$. This is the "physically
irreducible" E that the tables have always listed, and its Bethe notation is
the pair label in natural order (`GM3GM4`), as `--parent` prints it. A product
reduces as

$$
n_\Gamma = \frac{1}{m_\Gamma\,|G|} \sum_{g \in G} \chi_\Gamma(g)\,\chi(g),
$$

so E x E = 2A + 2B in point group 4: the four products of the members,
GM3 x GM3 = GM2, GM3 x GM4 = GM1 and their conjugates, which `--sg 75` gives
one by one. A single member (`GM3`) has no row in the table and is refused
with the pair label to type instead.

The icosahedral groups 235 and m-3-5, which neither phonopy nor spgrep
tabulates, keep their own exact engine and their own labels in Bethe notation
(next subsection), and so do the seven pentagonal point groups 5, -5, 52, 5m, -5m,
-10 and -10m2 (the subsection after it) and the five decagonal point groups 10,
10/m, 1022, 10mm and 10/mmm (the subsection after that).

### Icosahedral point groups I and I_h

*Command:* `crystod-group --table --point-group 235`, `crystod-group --generate-basis --point-group m-3-5` (or any mode of section 02-22 with `--pg 235` / `--pg m-3-5`) — [02-22. Icosahedral point groups](crystod-group-noncrystallographic.md#02-22-icosahedral-point-groups---point-group-235-m-3-5)

The two icosahedral point groups are not crystallographic, so they are not in
the tables of phonopy or spgrep, and every number of their representation theory lies in the
field $\mathbb{Q}(\sqrt5)$. This subsection gives the conventions CrystOD uses
for them and the formulas behind the output of section 02-22. First the names:
**`532` = `235` is the rotation group I** (order 60, irreps A, T1, T2, G, H,
no inversion and no g/u labels); **`m-3-5` = `-5-3m` is I_h = I x {E, i}**
(order 120), the group with the g/u labels of molecular spectroscopy
(s Ag, p T1u, d Hg, f T2u + Gu). The s orbital is Ag, not A1g: I_h has only one
one-dimensional irrep of each parity, so its name carries no numeral.

#### The golden ratio

$$
\tau = \frac{1+\sqrt5}{2} = 2\cos\frac{\pi}{5} = 1.6180339887\ldots ,
$$

$$
\tau^2 = \tau + 1, \qquad \tau^{-1} = \tau - 1, \qquad \tau^{-2} = 2 - \tau, \qquad
\tau^{3} = 2\tau + 1, \qquad \sqrt5 = 2\tau - 1 .
$$

The rotation angles $2\pi/5$ and $4\pi/5$ give $2\cos(2\pi/5) = \tau - 1$ and
$2\cos(4\pi/5) = -\tau$. Every character, matrix entry and coefficient below is
$p + q\tau$ with rational $p$, $q$, and the engine (`crystod/icosahedral.py`)
computes with these numbers exactly, as pairs of integers over a common
denominator; nothing is rounded. The Galois conjugation
$\sigma: \sqrt5 \mapsto -\sqrt5$ maps $\tau \mapsto 1 - \tau = -\tau^{-1}$ and
is a field automorphism, so it maps a representation onto a representation.

#### Setting, generators and classes

The orientation is a convention of CrystOD (**setting A**): the twofold axes
along x, y, z, and the generators

$$
C_{2z} = \begin{pmatrix} -1 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 1 \end{pmatrix}, \qquad
C_{3[111]} = \begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix},
$$

$$
C_5 = \frac12 \begin{pmatrix} \tau - 1 & -\tau & 1 \\ \tau & 1 & \tau - 1 \\ -1 & \tau - 1 & \tau \end{pmatrix},
$$

with $C_{3[111]}$ the rotation $x \to y \to z \to x$ and $C_5$ the rotation by
+72 deg about $(0, 1, \tau)$; I_h adds the inversion $-1$. The 60 rotations
have

- 15 twofold axes: x, y, z and the cyclic permutations of $(\tau^2, \pm\tau, \pm1)$;
- 10 threefold axes: $\langle 111 \rangle$ and the cyclic permutations of $(\tau^2, \pm1, 0)$;
- 6 fivefold axes: the cyclic permutations of $(0, \pm1, \pm\tau)$, the axes through the
  twelve vertices of an icosahedron.

The 24 signed permutation matrices of I_h form m-3 (T_h) in its standard
cubic orientation, so the cubic subgroups 23 and m-3 keep their usual axes.
The other orientation with the twofold axes along x, y, z (**setting B**) is
the image of setting A under $\sigma$, or under the rotation by 90 deg about
z, and it contains the same 23. The Galois conjugate ($\tau \to -\tau^{-1}$)
of every set of setting A is a set of setting B with the conjugated D(g); a
set obtained by the 90 deg rotation can differ from it by a change of the
partner basis. CrystOD offers setting A only; settings with a fivefold axis along z
(common in the physics literature) are not available either.

The class of a rotation follows from its angle,
$\operatorname{tr} R = 1 + 2\cos\theta$ (the trace in parentheses): E (3), C5 = $\pm72$ deg ($\tau$),
C5^2 = $\pm144$ deg ($1 - \tau$), C3 ($0$), C2 ($-1$), of sizes 1, 12, 12, 20,
15. In I_h the class of an element $i g$ is fixed by the class of its proper
part g: i, S10 = i C5^2 (rotoreflection by 36 deg), S10^3 = i C5 (108 deg),
S6 = i C3, sg = i C2 (the 15 mirror planes), with the same sizes. $C_n^p$ is
the rotation by $2\pi p/n$ and $S_n^p$ the rotoreflection by $2\pi p/n$, so the
name is fixed by the matrix (its determinant and trace), not by a product of
names.

#### Character tables of I, I_h and the double group

| I | E (1) | C5 (12) | C5^2 (12) | C3 (20) | C2 (15) |
|---|---|---|---|---|---|
| A (GM1) | 1 | 1 | 1 | 1 | 1 |
| T1 (GM2) | 3 | $\tau$ | $1-\tau$ | 0 | -1 |
| T2 (GM3) | 3 | $1-\tau$ | $\tau$ | 0 | -1 |
| G (GM4) | 4 | -1 | -1 | 1 | 0 |
| H (GM5) | 5 | 0 | 0 | -1 | 1 |

I_h has the g irreps with $\chi(i g) = \chi(g)$ and the u irreps with
$\chi(i g) = -\chi(g)$. On the proper classes E, C5, C5^2, C3, C2 an irrep
of I_h has the characters of its irrep of I (Ag and Au those of A, and so on);
since S10 = i C5^2 and S10^3 = i C5, the improper classes carry the columns
E, C5^2, C5, C3, C2, times $\pm1$:

| I_h | i (1) | S10 (12) | S10^3 (12) | S6 (20) | sg (15) |
|---|---|---|---|---|---|
| Ag (GM1+) | 1 | 1 | 1 | 1 | 1 |
| T1g (GM2+) | 3 | $1-\tau$ | $\tau$ | 0 | -1 |
| T2g (GM3+) | 3 | $\tau$ | $1-\tau$ | 0 | -1 |
| Gg (GM4+) | 4 | -1 | -1 | 1 | 0 |
| Hg (GM5+) | 5 | 0 | 0 | -1 | 1 |
| Au (GM1-) | -1 | -1 | -1 | -1 | -1 |
| T1u (GM2-) | -3 | $\tau-1$ | $-\tau$ | 0 | 1 |
| T2u (GM3-) | -3 | $-\tau$ | $\tau-1$ | 0 | 1 |
| Gu (GM4-) | -4 | 1 | 1 | -1 | 0 |
| Hu (GM5-) | -5 | 0 | 0 | 1 | -1 |

All
ten single-valued irreps are real, so no pair of complex-conjugate irreps has
to be merged, unlike the E of 23 and m-3.

The double group I* (order 120, nine classes; $-X$ is the same rotation by
$2\pi$ more, and C2 and $-$C2 form one class of 30) has four double-valued
irreps, with $\chi_j(\omega) = \sin((j+\tfrac12)\omega)/\sin(\omega/2)$ for the
rotation angle $\omega \in [0, 4\pi)$ of the SU(2) lift:

| I* | E (1) | -E (1) | C5 (12) | -C5 (12) | C5^2 (12) | -C5^2 (12) | C3 (20) | -C3 (20) | C2 (30) |
|---|---|---|---|---|---|---|---|---|---|
| E1/2 (-GM6) | 2 | -2 | $\tau$ | $-\tau$ | $\tau-1$ | $1-\tau$ | 1 | -1 | 0 |
| E7/2 (-GM7) | 2 | -2 | $1-\tau$ | $\tau-1$ | $-\tau$ | $\tau$ | 1 | -1 | 0 |
| G3/2 (-GM8) | 4 | -4 | 1 | -1 | -1 | 1 | -1 | 1 | 0 |
| I5/2 (-GM9) | 6 | -6 | -1 | 1 | 1 | -1 | 0 | 0 | 0 |

E1/2, G3/2 and I5/2 are $D^{(1/2)}$, $D^{(3/2)}$ and $D^{(5/2)}$ restricted
to I*, and E7/2, the character of $D^{(7/2)}$ minus that of I5/2, is the
Galois conjugate of E1/2; all four
are pseudoreal (Frobenius-Schur indicator -1). I_h* = I* x {E, i} has their g
and u copies. `--table --spinor` prints these tables; there are no spinor
basis functions.

#### Construction of the irreps

The representation matrices are fixed once, real and orthogonal; every partner
set transforms with them:

- **T1**: $D(g) = R(g)$, the rotation matrix itself (the vector x, y, z).
- **T2**: $D(g) = \sigma(R(g))$, the Galois conjugate of every entry. It is a
  representation because $\sigma$ is a field automorphism, and its character
  exchanges $\tau$ and $1-\tau$.
- **G**: the 15 twofold axes form five frames of three mutually orthogonal axes
  (the five inscribed cubes). The group permutes the frames, with the
  characters 5, 0, 0, 2, 1 on E, C5, C5^2, C3, C2; this permutation
  representation is A + G, so G has 4, -1, -1, 1, 0. The basis is the one of
  the engine: partner 1 invariant under 23, partners 2 to 4 like x, y, z.
  This rule leaves the sign of partner 1 open; the sign is the one of the Gu
  set $10xyz$, $\sqrt5\,x(x^2 - \tau^{-2}y^2 - \tau^2 z^2)$, ... below.
- **H**: the real harmonics of l = 2 in CrystOD's order dxy, dyz, dz2, dxz,
  dx2-y2, so that $D^H(g)$ is `crystod.operations.wigner_D_real(2, R)`. Its
  character is that of the symmetric square of T1 minus the trace,
  $\chi_H(g) = \tfrac12[\chi_{T1}(g)^2 + \chi_{T1}(g^2)] - 1$.
- **A**: 1. For I_h, $D(i g) = +D(g)$ for the g irreps and $-D(g)$ for the u
  irreps.

The operators act as in the rest of CrystOD: $(P_g f)(\mathbf r) =
f(g^{-1}\mathbf r)$, and the partners $f_1, \ldots, f_d$ of a set satisfy
$P_g f_j = \sum_i f_i\, D_{ij}(g)$.

#### Characters of the l shell and its decomposition up to l = 15

A rotation by $\theta$ has on the $2l+1$ harmonics of degree l the character

$$
\chi_l(\theta) = \frac{\sin\bigl((l+\tfrac12)\theta\bigr)}{\sin(\theta/2)}, \qquad
\chi_l(i g) = (-1)^l \chi_l(g),
$$

so in I_h the harmonics of degree l are g for even l and u for odd l. The
reduction formula gives:

| l | dim | I | I_h |
|---|---|---|---|
| 0 | 1 | A | Ag |
| 1 | 3 | T1 | T1u |
| 2 | 5 | H | Hg |
| 3 | 7 | T2 + G | T2u + Gu |
| 4 | 9 | G + H | Gg + Hg |
| 5 | 11 | T1 + T2 + H | T1u + T2u + Hu |
| 6 | 13 | A + T1 + G + H | Ag + T1g + Gg + Hg |
| 7 | 15 | T1 + T2 + G + H | T1u + T2u + Gu + Hu |
| 8 | 17 | T2 + G + 2H | T2g + Gg + 2Hg |
| 9 | 19 | T1 + T2 + 2G + H | T1u + T2u + 2Gu + Hu |
| 10 | 21 | A + T1 + T2 + G + 2H | Ag + T1g + T2g + Gg + 2Hg |
| 11 | 23 | 2T1 + T2 + G + 2H | 2T1u + T2u + Gu + 2Hu |
| 12 | 25 | A + T1 + T2 + 2G + 2H | Ag + T1g + T2g + 2Gg + 2Hg |
| 13 | 27 | T1 + 2T2 + 2G + 2H | T1u + 2T2u + 2Gu + 2Hu |
| 14 | 29 | T1 + T2 + 2G + 3H | T1g + T2g + 2Gg + 3Hg |
| 15 | 31 | A + 2T1 + 2T2 + 2G + 2H | Au + 2T1u + 2T2u + 2Gu + 2Hu |

The polynomials of degree n are the sum over $l = n, n-2, \ldots$ of
$r^{n-l}$ times the harmonics of degree l ($r^2 = x^2 + y^2 + z^2$), so the
`* Decomposition *` of order n of `--generate-basis` is the sum of the rows
l = n, n-2, ... of this table. The 4th order of I_h, for example, is
Gg + Hg (l = 4) + Hg (l = 2, times $r^2$) + Ag (l = 0, times $r^4$), printed
`1.0 [Ag] + 1.0 [Gg] + 2.0 [Hg]`. The terminal does not print l: the list of
an irrep holds the sets of all its l, highest l first, each set of degree l
multiplied by $r^{n-l}$ and expanded (`icosahedral_degree_decomposition` gives
the l content as data). The lowest degree of each irrep of I_h is therefore
Ag 0, T1u 1, Hg 2, T2u 3, Gu 3, Gg 4, Hu 5, T1g 6, T2g 8, Au 15, and of I
A 0, T1 1, H 2, T2 3, G 3. The polar vector (x, y, z) is T1u and the axial
vector (Rx, Ry, Rz) is T1g (both T1 in I), but no polynomial below degree 6
carries T1g.

#### Invariants and the Molien series

The number of invariant polynomials of each degree is counted by the Molien
series $M(t) = |G|^{-1} \sum_g \det(1 - t\,g)^{-1}$:

$$
M_{I_h}(t) = \frac{1}{(1-t^2)(1-t^6)(1-t^{10})}, \qquad
M_{I}(t) = \frac{1 + t^{15}}{(1-t^2)(1-t^6)(1-t^{10})} .
$$

I_h is the reflection group $H_3$: its invariants are the polynomials in three
basic invariants of degrees 2, 6 and 10 ($2 \cdot 6 \cdot 10 = 120 = |I_h|$),
and I has one more, of degree 15, odd under the inversion. In setting A they
can be taken as $r^2$,

$$
f_6 = (\tau^2 y^2 - x^2)(\tau^2 z^2 - y^2)(\tau^2 x^2 - z^2),
$$

which is a constant times the product of the six linear forms
$\mathbf a \cdot \mathbf r$ with $\mathbf a$ along the fivefold axes, $f_{10}$, the
product of the ten linear forms along the threefold axes, and $f_{15}$, the
product of the fifteen linear forms along the twofold axes ($xyz$ times
twelve factors). $\Delta f_6 = -2\tau^3 r^4$, so the harmonic invariant of
degree 6 is

$$
r^6 + 21\,\tau^{-3} f_6 = r^6 + 21(2\tau - 3)\, f_6 ,
$$

which is exactly the first function of the `Ag` list of the 6th order
(`x^6 + (-18 + 21tau) x^4 y^2 + ...`; the second one is $r^6$). $f_{15}$ is
the Au function of I_h: the `Au` list of the 15th order holds one function,
a constant times $f_{15}$.

#### Partner sets of the lowest degrees in closed form

Each three-dimensional set is (x-like, y-like, z-like) under the subgroup 23,
and its partners follow from the first by the cyclic permutation
$x \to y \to z \to x$ (the operation $C_{3[111]}$). In closed form the
partner sets, normalised as in the next subsection (the `partners` of
`crystod.group.icosahedral_partner_sets`), are

- T1u (l = 1): $x,\ y,\ z$;
- Hg (l = 2): $2xy,\ 2yz,\ \tfrac{1}{\sqrt3}(2z^2 - x^2 - y^2),\ 2xz,\ x^2 - y^2$,
  the real d orbitals times one common factor;
- T2u (l = 3): $x(x^2 - 3\tau y^2 + 3\tau^{-1} z^2)$ and its two cyclic
  images;
- Gu (l = 3): $10\,xyz$ and $\sqrt5\, x(x^2 - \tau^{-2} y^2 - \tau^2 z^2)$ with
  its two cyclic images;
- Gg (l = 4): $x^4 + y^4 + z^4 - 3(x^2y^2 + y^2z^2 + z^2x^2)$ and
  $-\sqrt5\, yz(3x^2 - \tau y^2 + \tau^{-1} z^2)$ with its two cyclic images;
- Ag (l = 6): $r^6 + 21\tau^{-3} f_6$.

With $3\tau^{-1} = -3 + 3\tau$, $\sqrt5 = -1 + 2\tau$ and
$\sqrt5\,\tau^{-2} = -4 + 3\tau$ these are polynomials with coefficients
P + Q tau (for example `x^3 - 3tau xy^2 + (-3 + 3tau) xz^2` and
`(-1 + 2tau) x^3 + (4 - 3tau) xy^2 + (-1 - 3tau) xz^2`). The terminal prints
each of them divided by its positive common factor, as the 32 groups do:
`xyz` for $10\,xyz$, `xy` for $2xy$, `-x^2 - y^2 + 2 z^2` for the dz2-type
partner of H without $1/\sqrt3$; the T1u, T2u and Gg sets and the last three
partners of Gu have the factor 1 and are printed as they stand. Under 23 the first
partner of G is invariant; under m-3 it spans Au for Gu and Ag for Gg, and the
other three partners span the triplet. The Galois conjugates
($\tau \to -\tau^{-1}$) of these sets are sets of setting B.

#### Canonical choice of the sets and of the copies

A set that transforms with the fixed D(g) is unique up to one common factor
when its irrep occurs once in the harmonics of degree l. CrystOD fixes the
factor by a rule, which is a convention: the space of first partners is put in
reduced row echelon form in lex-descending monomial order (leading
coefficient 1), and the set is multiplied by the smallest positive rational
that makes every coefficient $P + Q\tau$ with integers P and Q; the dz2-type
partner of H carries an explicit $1/\sqrt3$. The partners of a set are then
orthogonal with equal norms on the unit sphere, because D(g) is orthogonal.
These normalised sets are the data of `crystod.group.icosahedral_partner_sets`
(`partners`, `coefficients`, `factors`). The terminal output of
`--generate-basis` and `--basis` lists the same functions, but each divided by
its positive common factor, so that its coefficients are coprime integers
P + Q tau as for the 32 groups: the printed lists are a basis of each irrep
space with the order and the signs of the partners kept, without this
normalisation (where the common factors of the partners of a set differ, as
for the G and H sets of degrees 2 and 3, the printed functions do not
transform with an orthogonal matrix).

Up to l = 7 every irrep occurs at most once in each l. From l = 8 on some
occur more than once (Hg at l = 8, G at l = 9, H at l = 10, T1 and H at l = 11, G and
H at l = 12, T2, G and H at l = 13, G twice and H three times at l = 14, and
T1, T2, G and H at l = 15). Each row of the reduced row echelon form is then
one copy. The split into copies is a convention: any linear combination of
the copies, the same for every partner, is an equally valid set, and the
copies are not orthogonal to each other. In the terminal the copies stand one
after the other in the list of their irrep.

#### Labels

ISO-IR (and the Bilbao tables) cover only the crystallographic groups, so the
labels GMn are a convention of CrystOD in the ISO-IR style: GM1 = A, GM2 = T1,
GM3 = T2, GM4 = G, GM5 = H, with `+` for g and `-` for u (GM2- = T1u, GM5+ =
Hg), and -GM6 ... -GM9 for E1/2, E7/2, G3/2, I5/2 (leading `-` as the overbar
of the double-valued irreps). Papers on the elasticity of icosahedral
quasicrystals (for example Bachteler and Trebin) label the irreps by their
dimension: Gamma1 = A, Gamma3 = T1 (the phonon
vector), Gamma3' = T2 (the phason), Gamma4 = G, Gamma5 = H, and
Gamma6 = Gamma3 + Gamma3', the reducible six-dimensional representation of the
hyperspace. The two systems clash: Gamma3 there is GM2 here, GM3 here is
Gamma3' there, and -GM6 here is a spinor irrep, not that Gamma6. The
terminal output names the irreps with their Mulliken symbols; only the
character tables add the Bethe notation in brackets (` T1g [GM2+]`). The
labels in Bethe notation are accepted as irrep input and returned by the
Python API, and the dictionary is the table of
[section 02-22-F](crystod-group-noncrystallographic.md#02-22-f-irrep-labels-and-what-is-not-available)
of crystod-group. No established numbering
Gamma1 ... Gamma5 = A ... H was found in the literature (not checked against a
book).

#### Subduction to m-3

The ten operation types E, C5, C5^2, C3, C2, i, S10, S10^3, S6, sg of I_h are
its ten classes, so an operation of a subgroup H lies in the class that its
trace and determinant name, independent of how H is oriented: one column of
`--correlate` covers all conjugate subgroups of a type. For the largest cubic
subgroup, m-3 (five conjugates, one in each frame of twofold axes):

| I_h | Ag | T1g | T2g | Gg | Hg | Au | T1u | T2u | Gu | Hu |
|---|---|---|---|---|---|---|---|---|---|---|
| m-3 | Ag | Tg | Tg | Ag + Tg | Eg + Tg | Au | Tu | Tu | Au + Tu | Eu + Tu |

(Eg and Eu of m-3 are the real pairs of the table of m-3). T1 and T2 become the
same triplet of m-3: under the cubic subgroup alone they cannot be told
apart. 235 -> 23 gives the same rows without g and u.

#### How these statements were checked, and the references

Every table and formula of this subsection was checked twice: in exact
arithmetic against the engine (the generators, the class sizes, the three
character tables and their orthogonality, the decompositions for l = 0 to 15,
the lowest degrees, the Molien coefficients up to degree 15, the closed forms
against the partner sets and the subduction to m-3), and independently in
floating point from the generators above (the group closed to 60 and 120
elements, the axes, the characters from the constructions T1 = R, T2 = sigma(R),
the five frames and the symmetric square, the shell formula, the Molien series
from the matrices up to degree 30, the double-group characters from
$\chi_j$, the transformation of each closed-form set under all 120 operations
with trace equal to the character, and the invariance and parity of $f_6$,
$f_{10}$ and $f_{15}$). Testsuite section 02-22 checks the output of the
commands.

What was taken from the literature:

- International Tables for Crystallography, Vol. A (5th ed. 2005, Table
  10.1.4.3; 6th ed. 2016, Table 3.2.3.3): the symbols 235 and m-3-5 and the
  cubic reference frame (twofold axes along the coordinate axes, threefold
  axes along the body diagonals). Only the contents pages and search excerpts
  could be read; which of the settings A and B the table uses, its generators
  and the full symbol of m-3-5 were not checked against the book.
- M. S. Dresselhaus, G. Dresselhaus and A. Jorio, *Group Theory: Application
  to the Physics of Condensed Matter* (Springer, 2008), Appendix A, Tables A.27
  and A.28: the character tables (with the names F1, F2 for T1, T2, and the
  improper classes in another order).
- G. Katzer's character tables of I and I_h (web pages): the characters and
  the values of l up to 10 at which each irrep occurs, in agreement with the
  table above.
- S.-H. Dong, X.-W. Hou and Z.-Q. Ma, arXiv:math-ph/9811030 and
  arXiv:math-ph/9811025: the nine classes of the double group, its
  double-valued irreps at j = 1/2, 3/2, 5/2, and l = 3 = T2 + G.
- J. Bachteler and H.-R. Trebin, arXiv:cond-mat/9802201: the quasicrystal
  labels Gamma1 ... Gamma6 of the dictionary above.
- G. Alkauskas, *The simplest icosahedral flow on the sphere* (preprint): the
  invariant ring (basic invariants of degrees 2, 6, 10 and 15) and explicit
  forms in setting B. The constant of its harmonic sextic, as the text could
  be extracted, does not give a harmonic polynomial; the constant above was
  computed and checked.

The partner sets of degree 3 and higher, the decompositions beyond l = 10 and
the subduction table were computed here and not compared with a printed
table; N. V. Cohan, Proc. Camb. Phil. Soc. 54, 28 (1958), and A. G. McLellan,
J. Chem. Phys. 34, 1350 (1961), who tabulate icosahedral harmonics, could not
be read.

### Pentagonal point groups

*Command:* `crystod-group --table --point-group PG [--spinor]`, `crystod-group --basis FUNC ... --point-group PG`, `crystod-group --generate-basis --point-group PG [--order N ...]`, `crystod-group --product IRREP ... --point-group PG`, `crystod-group --ligand-field ORB --point-group PG [--spinor]`, `crystod-group --jahn-teller IRREP [IRREP] --point-group PG`, `crystod-group --decompose --point-group PG [--characters V ...]`, `crystod-group --multiplet SHELL ... --point-group PG [--orbital s|p|d|f]` and `crystod-group --correlate --point-group PG --subgroup H` for PG = `5`, `-5`, `52`, `5m`, `-5m`, `-10`, `-10m2` (and `--correlate --point-group 235|m-3-5 --subgroup H` for a pentagonal H): [02-23. Pentagonal point groups](crystod-group-noncrystallographic.md#02-23-pentagonal-point-groups---point-group-5-5m-52--5m--10m2)

The finite point groups with exactly one fivefold axis and no rotation of
higher order about it are seven: C5, S10 =
C5i, D5, C5v, D5d, C5h and D5h (the groups with a tenfold rotation axis are
the decagonal point groups of the next subsection), written `5`, `-5`, `52`, `5m`, `-5m`, `-10`
and `-10m2` in Hermann-Mauguin notation (the general rule for a rotation axis
of odd order n, n, -n, n2, nm, -nm, and for the rotoinversion axis -10 = 5/m,
-10 and -10m2). They are not crystallographic, and CrystOD builds them in
exact arithmetic (`crystod/pentagonal.py`, standard library only): the
elements from the generators, the classes by conjugation, and the characters
from the irreducible representations, without a stored table; the basis
functions of `--basis` and `--generate-basis` are computed in exact arithmetic
as well (`crystod/pentagonal_basis.py`), and so are the products of
`--product`, the shells of `--ligand-field`, the Jahn-Teller modes, the
decompositions, the terms of `--multiplet` and the correlation tables
(`crystod/pentagonal_modes.py`).
This subsection gives the formulas
behind section 02-23 and the conventions of the output.

#### Generators, orders and classes

The fivefold axis is along z (a convention of CrystOD), with

$$
C_5 = \begin{pmatrix} \cos 72^\circ & -\sin 72^\circ & 0 \\ \sin 72^\circ & \cos 72^\circ & 0 \\ 0 & 0 & 1 \end{pmatrix}, \qquad
C_{2x} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & -1 \end{pmatrix}, \qquad
\sigma_h = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -1 \end{pmatrix},
$$

the inversion $i = -1$ and the mirror plane $\sigma_y = \operatorname{diag}(1, -1, 1)$
that contains x and z:

| group | Schoenflies | generators | order |
|---|---|---|---|
| `5` | $C_5$ | $C_5$ | 5 |
| `-5` | $S_{10} = C_{5i} = C_5 \times \{E, i\}$ | $C_5$, $i$ | 10 |
| `52` | $D_5$ | $C_5$, $C_{2x}$ | 10 |
| `5m` | $C_{5v}$ | $C_5$, $\sigma_y$ | 10 |
| `-5m` | $D_{5d} = D_5 \times \{E, i\}$ | $C_5$, $C_{2x}$, $i$ | 20 |
| `-10` | $C_{5h} = C_5 \times \{E, \sigma_h\}$ | $C_5$, $\sigma_h$ | 10 |
| `-10m2` | $D_{5h} = D_5 \times \{E, \sigma_h\}$ | $C_5$, $C_{2x}$, $\sigma_h$ | 20 |

-5 and -10 are cyclic: -5 is generated by the rotoinversion $i C_5$ and -10
by $\sigma_h C_5^3$, both of order 10. The proper classes are E, C5 =
$\{C_5, C_5^{-1}\}$ ($\pm72^\circ$), C5^2 = $\{C_5^2, C_5^{-2}\}$ ($\pm144^\circ$)
and C2' (the five twofold axes perpendicular to z, $36^\circ$ apart). In 5, -5
and -10, which are abelian, $C_5$ and $C_5^{-1}$ are not conjugate; a column
of these tables is then the class of g together with that of $g^{-1}$, and the
characters of the two are complex conjugates. With
$S_n^p = \sigma_h C_n^p$ ($p$ odd), the rotoreflection by $2\pi p/n$, and
$i = \sigma_h C_2$, the improper operations are

$$
i C_5^{\pm1} = S_{10}^{\mp3}, \qquad i C_5^{\pm2} = S_{10}^{\mp1}, \qquad
\sigma_h C_5^{\pm1} = S_5^{\pm1}, \qquad \sigma_h C_5^{\pm2} = S_5^{\mp3},
$$

so the classes are S10 = $\{i C_5^2, i C_5^{-2}\}$ (rotoreflections by
$\pm36^\circ$), S10^3 = $\{i C_5, i C_5^{-1}\}$ ($\pm108^\circ$), S5
($\pm72^\circ$), S5^3 ($\pm144^\circ$), and the mirror planes sgd = $i C_2'$
of -5m, sgv of 5m and -10m2 (containing z) and sgh of -10 and -10m2. As for
I_h (previous subsection), the name of a class is fixed by the operation
itself, not by a product of names: $i C_5$ is in S10^3.

#### Single-valued characters

The rotations about z act on $x \pm i y$ with the phases
$\varepsilon^{\pm m}$, $\varepsilon = e^{2\pi i/5}$, and the irreps E1 (k = 1)
and E2 (k = 2) have

$$
\chi_{E_k}(C_5^m) = \varepsilon^{km} + \varepsilon^{-km} = 2\cos\frac{2\pi k m}{5},
\qquad
2\cos 72^\circ = \tau - 1 = \tau^{-1}, \qquad 2\cos 144^\circ = -\tau ,
$$

with $\tau = (1+\sqrt5)/2$, so every single-valued character lies in
$\mathbb{Q}(\sqrt5)$ (printed `tau-1`, `-tau`, `tau`, `1-tau`). E1 is the
irrep of (x, y): the trace of $C_5$ on the xy plane is $2\cos 72^\circ$. In
52, 5m, -5m and -10m2 the twofold axes C2' (or the planes sgv) exchange
$x + iy$ and $x - iy$, and the two phases form one real two-dimensional irrep;
in 5, -5 and -10 they stay two complex-conjugate one-dimensional irreps,
printed as one row with the sum of their characters, as E of point group 4.
The one-dimensional irreps are A (A1, A2 by the sign on C2' or sgv). The
improper operations give the parity, $\chi(i g) = \pm\chi(g)$ for g and u,
$\chi(\sigma_h g) = \pm\chi(g)$ for ' and ''. For example in -5m,
$\chi_{E1g}(S_{10}) = \chi_{E1}(C_5^2) = -\tau$ and
$\chi_{E1u}(S_{10}^3) = -\chi_{E1}(C_5) = 1 - \tau$. The row orthogonality is
exact in $\mathbb{Q}(\sqrt5)$: for E1 of 52,
$\sum_g |\chi(g)|^2 = 4 + 2(\tau-1)^2 + 2\tau^2 = 4 + 2(2-\tau) + 2(\tau+1) = 10 = |D_5|$.

#### Double groups

On the SU(2) lift of a rotation by $\theta$ the spin-j representation has the
character

$$
\chi_j(\theta) = \frac{\sin\bigl((j+\tfrac12)\theta\bigr)}{\sin(\theta/2)} ,
$$

and an improper operation acts on the spin through its proper part (the Pauli
gauge of the next subsection). On C5 and C5^2 this gives
$\chi_{1/2}(72^\circ) = 2\cos 36^\circ = \tau$ and
$\chi_{1/2}(144^\circ) = 2\cos 72^\circ = \tau - 1$, and
the components $m = \pm\tfrac52$ of $D^{(5/2)}$ have
$e^{\pm i\,\frac52\cdot 72^\circ} = -1$ on C5 (the row A5/2 of 5 and -5). In -5 and -5m the
proper part of an improper operation $i g$ is g itself, so the double-valued
characters stay in $\mathbb{Q}(\sqrt5)$. In -10 and -10m2,
$\sigma_h = i C_{2z}$, and the proper part of $\sigma_h C_5^{\pm1}$ (S5) is the
rotation by $\mp108^\circ$, that of $\sigma_h C_5^{\pm2}$ (S5^3) the rotation by
$\mp36^\circ$. The spin 1/2 has there

$$
2\cos 54^\circ = \sqrt{3-\tau} = (\tau - 1)\sqrt{2+\tau} = 1.17557\ldots, \qquad
2\cos 18^\circ = \sqrt{2+\tau} = \sqrt{\tfrac{5+\sqrt5}{2}} = 1.90211\ldots ,
$$

because $(2\cos 18^\circ)^2 = 2 + 2\cos 36^\circ = 2 + \tau$,
$(2\cos 54^\circ)^2 = 2 + 2\cos 108^\circ = 3 - \tau$ and
$(\tau-1)^2(2+\tau) = (2-\tau)(2+\tau) = 4 - \tau^2 = 3 - \tau$. These numbers
are not in $\mathbb{Q}(\sqrt5)$: $2\cos 18^\circ = \zeta + \zeta^{-1}$ with
$\zeta = e^{i\pi/10}$ a primitive 20th root of unity, and both
$2\cos 18^\circ$ and $2\cos 54^\circ$ are roots of $x^4 - 5x^2 + 5$, which is
irreducible over $\mathbb{Q}$, so they have degree 4, not 2. CrystOD stores
them exactly as $a + b\sqrt{2+\tau}$ with $a, b \in \mathbb{Q}(\sqrt5)$ and
prints `sqrt(2+tau)`, `sqrt(3-tau)` and their negatives. The improper columns
also tell rows apart whose proper characters are equal: E3/2 and E7/2 of -10m2
agree on E, C5, C5^2 and C2' and differ in sign on S5 and S5^3, and so do E1/2
and E9/2. The names follow the rule of the 32 groups (next subsection): the
letter by the dimension, j the smallest spin whose $D^{(j)}$ contains the row.

#### Basis functions (`--basis`, `--generate-basis`)

The functions of a row $\Gamma$ are obtained with the projection operator of
its character, in the active convention of the other point groups
([Active convention for complex-type polynomial basis functions](#active-convention-for-complex-type-polynomial-basis-functions)):

$$
P^{(\Gamma)} = \frac{d_\Gamma}{|G|} \sum_{g \in G} \chi^{(\Gamma)}(g)^*\, O(g),
\qquad (O(g) f)(\mathbf r) = f(g^{-1} \mathbf r) .
$$

A row of 5, -5 or -10 that is a pair of complex-conjugate irreps $\Gamma$,
$\Gamma^*$ (each with $d = 1$) has the projector
$P^{(\Gamma)} + P^{(\Gamma^*)} = \frac{1}{|G|} \sum_g \chi_{\mathrm{row}}(g)\, O(g)$,
with the real character $\chi_{\mathrm{row}} = \chi^{(\Gamma)} + \chi^{(\Gamma^*)}$
that the table prints.

In the coordinates $u = x + iy$, $\bar u = x - iy$ and $z$ every operation of
the seven groups maps a monomial to a multiple of a monomial. $C_5^m$, the
rotation by $\theta_m = 2\pi m/5$ about z, multiplies $u$ by $e^{-i\theta_m}$
under $g^{-1}$, so that

$$
O(C_5^m)\, u^a \bar u^b z^c = e^{-2\pi i m (a-b)/5}\, u^a \bar u^b z^c ,
$$

and with $n = a + b + c$ the other generators act as

$$
O(C_{2x})\, u^a \bar u^b z^c = (-1)^c\, u^b \bar u^a z^c, \qquad
O(\sigma_y)\, u^a \bar u^b z^c = u^b \bar u^a z^c, \qquad
O(i)\, u^a \bar u^b z^c = (-1)^n\, u^a \bar u^b z^c, \qquad
O(\sigma_h)\, u^a \bar u^b z^c = (-1)^c\, u^a \bar u^b z^c .
$$

The difference $k = a - b \bmod 5$ decides the rotational part of the row:
A for $k \equiv 0$, E1 for $k \equiv \pm1$, E2 for $k \equiv \pm2$. The
parities under $C_2'$, $\sigma_v$, $\sigma_h$ and $i$ decide the rest. For
$k = a - b \ge 0$, $u^a \bar u^b z^c = (x^2+y^2)^b z^c (x+iy)^k$, and its real
and imaginary parts

$$
\varphi^{C}_{k,c} = (x^2+y^2)^b z^c\, \mathrm{Re}\,(x+iy)^k, \qquad
\varphi^{S}_{k,c} = (x^2+y^2)^b z^c\, \mathrm{Im}\,(x+iy)^k \quad (k \ge 1), \qquad
b = \tfrac{n-k-c}{2},
$$

have integer coefficients (the binomial expansion of $(x+iy)^k$). They
transform as

$$
O(C_{2x})\, \varphi^{C} = (-1)^c\, \varphi^{C}, \quad
O(C_{2x})\, \varphi^{S} = -(-1)^c\, \varphi^{S}, \quad
O(\sigma_y)\, \varphi^{C} = \varphi^{C}, \quad
O(\sigma_y)\, \varphi^{S} = -\varphi^{S}, \quad
O(i)\, \varphi = (-1)^n \varphi, \quad
O(\sigma_h)\, \varphi = (-1)^c \varphi ,
$$

and $C_5$ turns the plane of $\varphi^{C}_{k,c}$ and $\varphi^{S}_{k,c}$ in
itself, $O(C_5)\,(\varphi^{C} + i \varphi^{S}) = e^{-2\pi i k/5}\,(\varphi^{C} + i \varphi^{S})$.
So for $k \not\equiv 0 \pmod 5$ this
plane carries one copy of E1 or E2, with g/u from $(-1)^n$ and '/'' from
$(-1)^c$. For $k \equiv 0$ ($k = 0, 5, 10, 15$) each function is invariant
under $C_5$ and is a one-dimensional row by its signs: A in 5, A1 or A2 by the
sign under $C_{2x}$ in 52, -5m and -10m2, A1 for $\varphi^{C}$ and A2 for
$\varphi^{S}$ in 5m, with g/u or '/'' as before. In 5, -5 and -10 the plane
of a copy holds both members of a pair: $(x^2+y^2)^b z^c (x \pm iy)^k$ belong
to $\Gamma$ and $\Gamma^*$, and the row lists the two real functions. The
$(n+1)(n+2)/2$ functions $\varphi$ of degree n are a basis of the homogeneous
polynomials of that degree, and each is reproduced by the projector of its
row and annihilated by the others; hence the $\varphi$ of a row are a basis of
its isotypic subspace, with integer coefficients. This is why no $\tau$ and
no square root appears in a function, although the characters lie in
$\mathbb{Q}(\sqrt5)$: $\tau$ enters only as the trace
$2\cos(2\pi k/5)$ of $C_5$ on the plane of a copy.

`--generate-basis` prints the $\varphi$ of each row, the copies in the order
k ascending, then c ascending ($\varphi^{C}$ before $\varphi^{S}$ in a copy),
each divided by the greatest common divisor of its coefficients and with its
first printed term positive (for the $\varphi$ these are $x^{k+2b} z^c$ and
$k\, x^{k+2b-1} y\, z^c$). A two-dimensional row thus lists the pairs
$[\varphi^{C}_{k,c}, \varphi^{S}_{k,c}]$, the function even under
$y \to -y$ first. For example, at the 3rd order of 5m the E2 copies are
$k = 2, c = 1$, $[(x^2 - y^2) z, 2xyz]$, printed `x^2 z - y^2 z, xyz`, and
$k = 3, c = 0$, $[x^3 - 3xy^2, 3x^2 y - y^3]$. `--basis` writes the typed
functions in the $\varphi$ (coefficients in $\mathbb{Q}(\sqrt5)$, exact),
takes as closed space the span of their images under the group and projects
it row by row; the functions of a two-dimensional row are chosen copy by copy
in the complex coordinates $\varphi^{C} \pm i \varphi^{S}$ in which $C_5$
acts by one phase, so that each copy is again an invariant plane
(`crystod/pentagonal_basis.py`, module docstring). With all monomials of one
order as input, `--basis` gives the functions of `--generate-basis`.

A one-dimensional row with $k \equiv 0$ and $k > 0$ needs
$\mathrm{Re}\,(x+iy)^5$ or $\mathrm{Im}\,(x+iy)^5$ at least, which is why A2
of 5m first appears at the 5th order,
$\mathrm{Im}\,(x+iy)^5 = 5x^4 y - 10x^2 y^3 + y^5$, and A2g of -5m
($z\, \mathrm{Re}\,(x+iy)^5$) at the 6th. The order at which each row first
appears, read from the output of `--generate-basis --order 1 2 ... 15`:

| group | rows (first order) |
|---|---|
| `5` | A (1), E1 (1), E2 (2) |
| `-5` | Au (1), E1u (1), Ag (2), E1g (2), E2g (2), E2u (3) |
| `52` | A2 (1), E1 (1), A1 (2), E2 (2) |
| `5m` | A1 (1), E1 (1), E2 (2), A2 (5) |
| `-5m` | A2u (1), E1u (1), A1g (2), E1g (2), E2g (2), E2u (3), A1u (5), A2g (6) |
| `-10` | E1' (1), A'' (1), A' (2), E2' (2), E1'' (2), E2'' (3) |
| `-10m2` | E1' (1), A2'' (1), A1' (2), E2' (2), E1'' (2), E2'' (3), A2' (5), A1'' (6) |

Rotating the C2' axes and the mirror planes about z turns each plane of
$\varphi^{C}_{k,c}$, $\varphi^{S}_{k,c}$ in itself. Up to the 4th order
($k \le 4$, so $k \equiv 0$ only for $k = 0$) the polynomials of each row do
not depend on that orientation; from the 5th order on the split of
$\mathrm{Re}$ and $\mathrm{Im}\,(x+iy)^5$ into A1 and A2 does, and the output
holds for the setting of section 02-23 only.

`crystod.group.icosahedral_degree_decomposition` resolves an order n by the
degree l of the harmonics, the polynomials of degree n being
$\bigoplus_{l = n, n-2, \ldots} r^{n-l} \mathcal{H}_l$. $\mathcal{H}_l$ has
one harmonic for each $m = -l, \ldots, l$, $(x \pm iy)^{|m|}$ times a
polynomial in $z$ and $x^2 + y^2$, so its rows follow from $m \bmod 5$ and the
parities as above. For 5m and $n = 2$ it gives
`[(2, 'A1', 1), (2, 'E1', 1), (2, 'E2', 1), (0, 'A1', 1)]`: $m = 0, \pm1, \pm2$
of $l = 2$ and the invariant $r^2$.

#### Direct products and ligand-field levels (`--product`, `--ligand-field`)

Both modes work with class functions, one exact value per column of the
character table (`crystod/pentagonal_modes.py`): values in $\mathbb{Q}(\sqrt5)$,
and for the double groups of -10 and -10m2 in
$\mathbb{Q}(\sqrt5)(\sqrt{2+\tau})$ (previous parts). No float decides
anything. A row of the table has a real character; a pair row of 5, -5 or -10
is $\chi_{\mathrm{row}} = \chi_D + \chi_{D^*}$ with the norm
$\frac{1}{|G|}\sum_g \chi_{\mathrm{row}}(g)^2 = 2$. A real character $\chi$
contains $D$ and $D^*$ equally often, so the multiplicity printed in front of
a row is

$$
N_\Gamma(\chi) = \frac{1}{w_\Gamma\,|G|} \sum_{C} |C|\, \chi(C)\, \chi_\Gamma(C),
\qquad
w_\Gamma = \begin{cases} 1 & \text{a real irrep} \\ 2 & \text{a pair row} \end{cases}
$$

and it must be a non-negative integer (exactly; otherwise the run stops with
an internal error). For E1 x E1 of 5, with $\chi_{E1} = (2, \tau-1, -\tau)$ on
E, C5, C5^2 (sizes 1, 2, 2) and $\tau^2 = \tau + 1$,
$\chi_{E1}^2 = (4, 2-\tau, 1+\tau)$ and

$$
N_A = \tfrac15\bigl[4 + 2(2-\tau) + 2(1+\tau)\bigr] = 2, \qquad
N_{E2} = \tfrac{1}{10}\bigl[8 + 2(2-\tau)(-\tau) + 2(1+\tau)(\tau-1)\bigr]
= \tfrac{1}{10}\bigl[8 + 2(1-\tau) + 2\tau\bigr] = 1,
$$

and $N_{E1} = 0$: the output ` 2(A) + 1(E2)`, as $E \times E = 2A + E$ in
point group 3. A product of several factors is the product of their class
functions, reduced once. The squares use the power map $C \mapsto C^2$ of the
classes ($C_5 \mapsto C_5^2$, $C_5^2 \mapsto C_5$, $S_{10} \mapsto C_5$,
$S_{10}^3 \mapsto C_5^2$, $S_5 \mapsto C_5^2$, $S_5^3 \mapsto C_5$, every
twofold axis and mirror plane $\mapsto E$):

$$
\chi_{[\Gamma \times \Gamma]}(g) = \tfrac12\bigl[\chi_\Gamma(g)^2 + \chi_\Gamma(g^2)\bigr],
\qquad
\chi_{\{\Gamma \times \Gamma\}}(g) = \tfrac12\bigl[\chi_\Gamma(g)^2 - \chi_\Gamma(g^2)\bigr],
$$

of the dimensions $n(n+1)/2$ and $n(n-1)/2$. For E1 of 5,
$[E1 \times E1] = (3, 1-\tau, \tau) = A + E2$ and
$\{E1 \times E1\} = (1, 1, 1) = A$; in 5m the mirror planes add
$\chi(\sigma_v) = 0$, $\chi(\sigma_v^2) = 2$, so $\{E1 \times E1\}$ has $-1$
there and is A2.

**The l shell.** On the 2l+1 orbitals $Y_l^m$ a rotation by $\omega$ has the
character

$$
\chi^{(l)}(\omega) = \sum_{m=-l}^{l} e^{-im\omega} = \sum_{m=-l}^{l} \cos m\omega
= \frac{\sin\bigl((l+\tfrac12)\omega\bigr)}{\sin(\omega/2)},
\qquad
\chi^{(l)}(i R) = (-1)^l\, \chi^{(l)}(R),
$$

and every value lies in $\mathbb{Q}(\sqrt5)$, because
$\cos 36^\circ = \tau/2$, $\cos 72^\circ = (\tau-1)/2$ and the cosines of the
other multiples of $36^\circ$ are their negatives or 1, -1. An improper
operation is written as the inversion times a rotation R, taken from the
operation itself: $S_{10} = i C_5^{\pm2}$ and $S_{10}^3 = i C_5^{\pm1}$ have
$\omega = 144^\circ$ and $72^\circ$; a mirror plane is $i C_2$ ($\omega = 180^\circ$),
$\sigma_h = i C_{2z}$; and $S_5 = \sigma_h C_5^{\pm1}$ and
$S_5^3 = \sigma_h C_5^{\pm2}$ are $i$ times the rotations by
$180^\circ \pm 72^\circ$ and $180^\circ \pm 144^\circ$, that is $\mp108^\circ$
and $\mp36^\circ$. So the p shell has on S5 of -10 and -10m2
$-\chi^{(1)}(108^\circ) = -(1 + 2\cos 108^\circ) = -(2-\tau) = \tau - 2$, and on
S5^3 $-(1 + 2\cos 36^\circ) = -1-\tau$: values that the character table does
not contain, printed `tau-2` and `-1-tau`. Since
$\chi^{(l)}(180^\circ) = (-1)^l$, every mirror plane has the character
$(-1)^l (-1)^l = 1$ and every twofold axis $(-1)^l$.

The reduction follows a rule. Under $C_5$ the orbital $Y_l^m$ takes the phase
$e^{-2\pi i m/5}$, so

$$
m \equiv 0 \pmod 5:\ \text{A}, \qquad
m \equiv \pm1 \pmod 5:\ \text{E1}, \qquad
m \equiv \pm2 \pmod 5:\ \text{E2},
$$

one two-dimensional row (or one pair row) for each pair $\pm m$ with
$m \not\equiv 0$. $Y_l^0$ is invariant under the vertical mirror planes and
has the sign $(-1)^l$ under C2'; the pair $m = \pm5$ gives two
one-dimensional rows, A1 + A2 in 52, 5m, -5m and -10m2 (A twice in 5, -5 and
-10). The inversion gives $(-1)^l$ (g or u), and $\sigma_h$, which maps
$z \to -z$, gives $(-1)^{l+m}$ (' or ''). For d in -10m2, for example,
$m = 0$ is A1', $m = \pm1$ is E1'' ($(-1)^{2+1} = -1$) and $m = \pm2$ is
E2'. The shells s to i of the seven groups, as `--ligand-field ORB --pg PG`
prints them (the coefficients 1 left out):

| l | dim | `5` | `52` | `5m` |
|---|---|---|---|---|
| 0 (s) | 1 | A | A1 | A1 |
| 1 (p) | 3 | A + E1 | A2 + E1 | A1 + E1 |
| 2 (d) | 5 | A + E1 + E2 | A1 + E1 + E2 | A1 + E1 + E2 |
| 3 (f) | 7 | A + E1 + 2E2 | A2 + E1 + 2E2 | A1 + E1 + 2E2 |
| 4 (g) | 9 | A + 2E1 + 2E2 | A1 + 2E1 + 2E2 | A1 + 2E1 + 2E2 |
| 5 (h) | 11 | 3A + 2E1 + 2E2 | A1 + 2A2 + 2E1 + 2E2 | 2A1 + A2 + 2E1 + 2E2 |
| 6 (i) | 13 | 3A + 3E1 + 2E2 | 2A1 + A2 + 3E1 + 2E2 | 2A1 + A2 + 3E1 + 2E2 |

| l | dim | `-5` | `-5m` |
|---|---|---|---|
| 0 (s) | 1 | Ag | A1g |
| 1 (p) | 3 | Au + E1u | A2u + E1u |
| 2 (d) | 5 | Ag + E1g + E2g | A1g + E1g + E2g |
| 3 (f) | 7 | Au + E1u + 2E2u | A2u + E1u + 2E2u |
| 4 (g) | 9 | Ag + 2E1g + 2E2g | A1g + 2E1g + 2E2g |
| 5 (h) | 11 | 3Au + 2E1u + 2E2u | A1u + 2A2u + 2E1u + 2E2u |
| 6 (i) | 13 | 3Ag + 3E1g + 2E2g | 2A1g + A2g + 3E1g + 2E2g |

| l | dim | `-10` | `-10m2` |
|---|---|---|---|
| 0 (s) | 1 | A' | A1' |
| 1 (p) | 3 | E1' + A'' | E1' + A2'' |
| 2 (d) | 5 | A' + E2' + E1'' | A1' + E2' + E1'' |
| 3 (f) | 7 | E1' + E2' + A'' + E2'' | E1' + E2' + A2'' + E2'' |
| 4 (g) | 9 | A' + E1' + E2' + E1'' + E2'' | A1' + E1' + E2' + E1'' + E2'' |
| 5 (h) | 11 | 2A' + E1' + E2' + A'' + E1'' + E2'' | A1' + A2' + E1' + E2' + A2'' + E1'' + E2'' |
| 6 (i) | 13 | A' + 2E1' + E2' + 2A'' + E1'' + E2'' | A1' + 2E1' + E2' + A1'' + A2'' + E1'' + E2'' |

Each entry also equals the rows of degree l of
`crystod.group.icosahedral_degree_decomposition(PG, l)` (part "Basis
functions"), an independent route through the polynomials. -5 and -5m are 5
and 52 with g for even l and u for odd l, and -10 and -10m2 are 5 and 52 with
the sign under $\sigma_h$.

**With the spin (`--spinor`).** The lines of `* Double-group Result *` and the
`total:` line follow the reduction of the subsection
[Ligand-field levels in the double group](#ligand-field-levels-in-the-double-group-crystod-group---ligand-field---spinor),
with the exact characters of the pentagonal double groups: on a column with
the proper part a rotation by $\theta$, $\chi^{(1/2)} = \pm 2\cos(\theta/2)$
($\tau$ on C5, $\tau - 1$ on C5^2, $\sqrt{3-\tau}$ on S5 and $\sqrt{2+\tau}$
on S5^3 of -10 and -10m2), and a multiplicity outside $\{0, 1, 2, \ldots\}$
stops the run. The s shell gives $D^{(1/2)}$ itself, which is one row of each
double-group table, the row of the spin 1/2: E1/2 in 5, 52, 5m, -10 and
-10m2, E1/2g in -5 and -5m (in 5, -5 and -10 a pair row). This takes the
inversion to act on the spin as $+1$, the convention of the double-group tables
(see "The SU(2) lift and the double group" below); with $-1$ the s shell of -10
would give E9/2. The `total:` line is
$D^{(l)} \otimes D^{(1/2)} = D^{(l+1/2)} \oplus D^{(l-1/2)}$ restricted to the
double group; its rows follow from the components $m_j$ of $D^{(j)}$, as the
single-valued rows follow from m. The lift of $C_5$ multiplies
$|j, m_j\rangle$ by $e^{-2\pi i m_j/5}$, so in 5, 52 and 5m

$$
m_j \equiv \pm\tfrac12 \pmod 5:\ \text{E1/2}, \qquad
m_j \equiv \pm\tfrac32 \pmod 5:\ \text{E3/2}, \qquad
m_j \equiv \tfrac52 \pmod 5:\ \text{A5/2 (5) or E5/2 (52, 5m)},
$$

where $m_j = \pm\tfrac52$ both have the phase $-1$: in 5 each of them is one
A5/2, in 52 and 5m the two form one E5/2. -5 and -5m add g for even l and u
for odd l. In -10 and -10m2 the improper lifts tell $m_j$ apart modulo 10,
and the parity of the shell enters through $\sigma_h = i C_{2z}$, which acts on
$|j, m_j\rangle$ with the factor $(-1)^l e^{-i\pi m_j}$ (for one of its two lifts). With the
representative $r \equiv m_j \pmod{10}$, $-5 < r < 5$, and $|r| = k/2$, the
pair $\pm m_j$ lies in

$$
\text{E}k/2 \ \ (l \text{ even}), \qquad \text{E}(10-k)/2 \ \ (l \text{ odd}),
$$

because E9/2 is E1/2 and E7/2 is E3/2 with the opposite sign on the improper
columns, and E5/2 is 0 there (part "Double groups"). For the p shell of -10m2,
$D^{(3/2)} \oplus D^{(1/2)}$ has $|m_j| = \tfrac12$ twice (E9/2) and
$|m_j| = \tfrac32$ once (E7/2): `total: 1(E7/2) + 2(E9/2)`. The `total:` lines
of the seven groups:

| l | dim | `5` | `52` | `5m` |
|---|---|---|---|---|
| 0 (s) | 2 | E1/2 | E1/2 | E1/2 |
| 1 (p) | 6 | 2E1/2 + E3/2 | 2E1/2 + E3/2 | 2E1/2 + E3/2 |
| 2 (d) | 10 | 2A5/2 + 2E1/2 + 2E3/2 | 2E1/2 + 2E3/2 + E5/2 | 2E1/2 + 2E3/2 + E5/2 |
| 3 (f) | 14 | 4A5/2 + 2E1/2 + 3E3/2 | 2E1/2 + 3E3/2 + 2E5/2 | 2E1/2 + 3E3/2 + 2E5/2 |
| 4 (g) | 18 | 4A5/2 + 3E1/2 + 4E3/2 | 3E1/2 + 4E3/2 + 2E5/2 | 3E1/2 + 4E3/2 + 2E5/2 |
| 5 (h) | 22 | 4A5/2 + 5E1/2 + 4E3/2 | 5E1/2 + 4E3/2 + 2E5/2 | 5E1/2 + 4E3/2 + 2E5/2 |
| 6 (i) | 26 | 4A5/2 + 6E1/2 + 5E3/2 | 6E1/2 + 5E3/2 + 2E5/2 | 6E1/2 + 5E3/2 + 2E5/2 |

| l | dim | `-5` | `-5m` |
|---|---|---|---|
| 0 (s) | 2 | E1/2g | E1/2g |
| 1 (p) | 6 | 2E1/2u + E3/2u | 2E1/2u + E3/2u |
| 2 (d) | 10 | 2A5/2g + 2E1/2g + 2E3/2g | 2E1/2g + 2E3/2g + E5/2g |
| 3 (f) | 14 | 4A5/2u + 2E1/2u + 3E3/2u | 2E1/2u + 3E3/2u + 2E5/2u |
| 4 (g) | 18 | 4A5/2g + 3E1/2g + 4E3/2g | 3E1/2g + 4E3/2g + 2E5/2g |
| 5 (h) | 22 | 4A5/2u + 5E1/2u + 4E3/2u | 5E1/2u + 4E3/2u + 2E5/2u |
| 6 (i) | 26 | 4A5/2g + 6E1/2g + 5E3/2g | 6E1/2g + 5E3/2g + 2E5/2g |

| l | dim | `-10` | `-10m2` |
|---|---|---|---|
| 0 (s) | 2 | E1/2 | E1/2 |
| 1 (p) | 6 | E7/2 + 2E9/2 | E7/2 + 2E9/2 |
| 2 (d) | 10 | 2E1/2 + 2E3/2 + E5/2 | 2E1/2 + 2E3/2 + E5/2 |
| 3 (f) | 14 | E3/2 + 2E5/2 + 2E7/2 + 2E9/2 | E3/2 + 2E5/2 + 2E7/2 + 2E9/2 |
| 4 (g) | 18 | 2E1/2 + 2E3/2 + 2E5/2 + 2E7/2 + E9/2 | 2E1/2 + 2E3/2 + 2E5/2 + 2E7/2 + E9/2 |
| 5 (h) | 22 | 3E1/2 + 2E3/2 + 2E5/2 + 2E7/2 + 2E9/2 | 3E1/2 + 2E3/2 + 2E5/2 + 2E7/2 + 2E9/2 |
| 6 (i) | 26 | 2E1/2 + 2E3/2 + 2E5/2 + 3E7/2 + 4E9/2 | 2E1/2 + 2E3/2 + 2E5/2 + 3E7/2 + 4E9/2 |

Every entry agrees with the rule for $m_j$ above, and with the weighted sum of
the lines of `* Double-group Result *`. Testsuite section 02-23 checks, for
the seven groups, every product of two rows (its dimension, $a \times b = b
\times a$, the totally symmetric row as the identity), $[x \times x] + \{x
\times x\} = x \times x$ for every row, every shell from s to i against the
degree-l rows of `crystod.pentagonal_basis.degree_decomposition` (the function
behind `icosahedral_degree_decomposition`) and, with `--spinor`, the dimensions and the
`total:` line; an independent float64 computation (the operations built from
`math.cos` and `math.sin`, the characters read from the printed tables, the
spin from SU(2) matrices built in the test) agrees with every product, square,
shell and spin-orbit line within $10^{-9}$, and the s shell gives the row
named above in every group.

#### Jahn-Teller modes, decomposition, multiplets and correlation (`--jahn-teller`, `--decompose`, `--multiplet`, `--correlate`)

The four modes use the class functions and the reduction $N_\Gamma$ of the
previous part, exactly in $\mathbb{Q}(\sqrt5)$, and print what they print for
the 32 groups and for 235 and m-3-5. A pair row of 5, -5 and -10 enters as
the real two-dimensional representation $D \oplus D^*$ with the character
$\chi_{\mathrm{row}}$: one twofold degenerate level, as E of point group 3,
counted once per pair ($w_\Gamma = 2$).

**Jahn-Teller modes.** A level $\Gamma$ couples linearly to the modes $Q$
whose irrep occurs in the symmetric square, the totally symmetric row
$\Gamma_1$ (A, A1, Ag, A1g, A', A1') taken out once:

$$
\chi_{[\Gamma \times \Gamma]}(g) = \tfrac12\bigl[\chi_\Gamma(g)^2 + \chi_\Gamma(g^2)\bigr],
\qquad
\text{JT-active} = [\Gamma \times \Gamma] - \Gamma_1 .
$$

For a one-dimensional row $\chi_\Gamma(g)^2 = \chi_\Gamma(g^2)$, so
$[\Gamma \times \Gamma] = \Gamma_1$ and nothing is active. For E1 of 5m,
$\chi = (2, \tau-1, -\tau, 0)$ on E, C5, C5^2, sgv, and with the power map of
the previous part, $\chi(g^2) = (2, -\tau, \tau-1, 2)$,

$$
\chi_{[E1 \times E1]} = \tfrac12\bigl(4 + 2,\ (2-\tau) - \tau,\ (1+\tau) + (\tau-1),\ 0 + 2\bigr)
= (3,\ 1-\tau,\ \tau,\ 1) = \chi_{A1} + \chi_{E2},
$$

so `JT-active: E2`: an E1 level is distorted by E2 modes, an E2 level
($[E2 \times E2] = A1 + E1$) by E1 modes, the rule of a fivefold axis
($E_k \times E_k \ni E_{2k}$, with $E_4 = E_1$ because $4 \equiv -1 \pmod 5$).
Two levels $\Gamma_a$, $\Gamma_b$ give the symmetry-allowed
pseudo-Jahn-Teller coupling modes, the non-totally-symmetric rows of
$\Gamma_a \times \Gamma_b$ (the product without $\Gamma_1$; for $\Gamma_a = \Gamma_b$ also $[\Gamma_a \times \Gamma_a] - \Gamma_1$, the
first-order line), as in the subsection
[Symmetrized squares and vibronic selection rules](#symmetrized-squares-and-vibronic-selection-rules-crystod-group---symmetric---antisymmetric---jahn-teller).

**Decomposition.** `--decompose` reads one value per column, parses it into
$P + Q\tau$ with rational P and Q (the grammar of 235 and m-3-5,
[02-22-D](crystod-group-noncrystallographic.md#02-22-d-ligand-field-products-jahn-teller-modes-decomposition-and-multiplets)
of crystod-group) and applies
$N_\Gamma(\chi)$. A class function is a character of a representation exactly
when every $N_\Gamma$ is a non-negative integer; otherwise the run names the
exact multiplicities and the nearest integer combination. The p shell of
D5h, $\chi = (3, \tau, 1-\tau, -1, 1, \tau-2, -1-\tau, 1)$, gives
`1(E1') + 1(A2'')`: (x, y) and z.

**Multiplets.** For $N$ electrons in a shell $R$ of dimension $d$ (a row of the
table, a pair row being a shell of two orbitals) the states with $N_\uparrow$
spin-up and $N_\downarrow$ spin-down electrons transform as
$\Lambda^{N_\uparrow} R \otimes \Lambda^{N_\downarrow} R$. The characters
$e_k(g) = \chi_{\Lambda^k R}(g)$ of the exterior powers follow from the power
sums $p_i(g) = \chi_R(g^i)$, read from the power maps $g \mapsto g^i$ of the
elements, by the Newton identities

$$
e_0 = 1, \qquad
k\, e_k = \sum_{i=1}^{k} (-1)^{i-1} e_{k-i}\, p_i \quad (k = 1, 2, \ldots),
$$

and $e_{d+1} = 0$ is checked. The sector with $M_S = (N_\uparrow - N_\downarrow)/2$
contains every term of spin $S \ge |M_S|$ once, so the terms of spin $S$ are
the difference of two sectors,

$$
n_{S}(\Gamma) = N_\Gamma\bigl(e_{N/2+S}\, e_{N/2-S}\bigr) - N_\Gamma\bigl(e_{N/2+S+1}\, e_{N/2-S-1}\bigr),
$$

each a non-negative integer (exactly; otherwise an internal error), with
$\sum_{S,\Gamma} n_S(\Gamma)\,(2S+1)\,d_\Gamma = \binom{2d}{N}$, the `check:`
line. Several shells are coupled by the exact products of their terms and
the addition of the spins, as for the other groups. For two electrons
$e_2 = \tfrac12(\chi^2 - \chi(g^2))$ is the antisymmetric square: the triplets
are $\{R \times R\}$ and the singlets $[R \times R]$.

*Worked example: $(e_1'')^2$ in D5h.* The pi system of a planar regular
pentagon, the cyclopentadienyl ring, has the levels $a_2''$, $e_1''$ and
$e_2''$ (the five $p_z$ orbitals, `--decompose` of their characters
$(5, 0, 0, -1, -5, 0, 0, 1)$ in -10m2), and the cation C5H5+ has two
electrons in $e_1''$. With $\chi_{E1''} = (2, \tau-1, -\tau, 0, -2, 1-\tau, \tau, 0)$
on E, C5, C5^2, C2', sgh, S5, S5^3, sgv and the power map
$C_5 \mapsto C_5^2$, $C_5^2 \mapsto C_5$, $S_5 \mapsto C_5^2$,
$S_5^3 \mapsto C_5$, and every twofold axis and mirror plane $\mapsto E$,

$$
\chi(g^2) = (2, -\tau, \tau-1, 2, 2, -\tau, \tau-1, 2), \qquad
\chi(g)^2 = (4, 2-\tau, 1+\tau, 0, 4, 2-\tau, 1+\tau, 0),
$$

$$
e_2 = \tfrac12\bigl(\chi^2 - \chi(g^2)\bigr) = (1, 1, 1, -1, 1, 1, 1, -1) = \chi_{A2'},
\qquad
e_1 e_1 = \chi^2 = \chi_{A1'} + \chi_{A2'} + \chi_{E2'} .
$$

The sector $M_S = 1$ ($e_2 e_0$) is A2', so the triplet is $^3A_2'$; the
sector $M_S = 0$ ($e_1 e_1$) minus A2' leaves the singlets $^1A_1'$ and
$^1E_2'$:

$$
(E1'')^2 = {}^3A_2' + {}^1A_1' + {}^1E_2', \qquad 3 \cdot 1 + 1 + 2 = 6 = \binom{4}{2},
$$

the output of `--multiplet "E1''^2" --pg -10m2`, with the Hund term
$^3A_2'$. In C5v the same rule gives $(E1)^2 = {}^3A_2 + {}^1A_1 + {}^1E_2$:
for E1 = (dxz, dyz) of a d shell these are the $^3\Sigma^-$, $^1\Sigma^+$ and
$^1\Delta$ of $\pi^2$ in an axial field, and `--orbital d` gives their
Coulomb energies $A - 5B$, $A + 7B + 4C$ and $A + B + 2C$ (the energies come
from `crystod.multiplet_energy` with the float table, as for every group).

**Correlation.** The restriction of an irrep $\Gamma$ of G to a subgroup H
is reduced over the table of H,

$$
N_\gamma(\Gamma \downarrow H) = \frac{1}{w_\gamma\,|H|} \sum_{h \in H} \chi_\Gamma(h)\, \chi_\gamma(h),
\qquad \sum_\gamma N_\gamma\, d_\gamma = d_\Gamma ,
$$

with $w_\gamma = 2$ for a pair row of a pentagonal H; every $N_\gamma$ must be
a non-negative integer and the dimensions must add up (otherwise an internal
error). For a pentagonal G the subgroups are found from the elements: every
subgroup is generated by cyclic subgroups, its type follows from its order
and its operations, and the conjugate subgroups $g S g^{-1}$ form one
orientation, one column of the table. A crystallographic H (1, -1, 2, m,
2/m, mm2) is represented by a conjugate whose matrices are integers in the
setting of G and goes through the engine of the 32 groups (phonopy's table
of H, its orientation label and class list); a pentagonal H keeps the axis
of G, and its classes follow from the names of the operations. In 235 and
m-3-5 every operation type is one class, so a pentagonal H has one column,
the same for its six conjugates (one per fivefold axis).

The tables, as `--correlate` prints them (the orientation of the subgroups
of D5h: 5m, 52 and -10 along the fivefold axis z, mm2 with its twofold axis
along x, `sgvxz = m_z; sgvyz = m_y`):

| `m-3-5` | `-5m` | `5m` |
|---|---|---|
| Ag | A1g | A1 |
| T1g | A2g + E1g | A2 + E1 |
| T2g | A2g + E2g | A2 + E2 |
| Gg | E1g + E2g | E1 + E2 |
| Hg | A1g + E1g + E2g | A1 + E1 + E2 |
| Au | A1u | A2 |
| T1u | A2u + E1u | A1 + E1 |
| T2u | A2u + E2u | A1 + E2 |
| Gu | E1u + E2u | E1 + E2 |
| Hu | A1u + E1u + E2u | A2 + E1 + E2 |

| `-5m` | `5m` |
|---|---|
| A1g | A1 |
| A2g | A2 |
| E1g | E1 |
| E2g | E2 |
| A1u | A2 |
| A2u | A1 |
| E1u | E1 |
| E2u | E2 |

| `-10m2` | `5m` | `52` | `-10` | `mm2` |
|---|---|---|---|---|
| A1' | A1 | A1 | A' | A1 |
| A2' | A2 | A2 | A' | B1 |
| E1' | E1 | E1 | E1' | A1 + B1 |
| E2' | E2 | E2 | E2' | A1 + B1 |
| A1'' | A2 | A1 | A'' | A2 |
| A2'' | A1 | A2 | A'' | B2 |
| E1'' | E1 | E1 | E1'' | A2 + B2 |
| E2'' | E2 | E2 | E2'' | A2 + B2 |

The chain m-3-5 > -5m > 5m composes: the column 5m of the first table is the
column -5m followed by the second table (T1u -> A2u + E1u -> A1 + E1). In
-5m the u rows exchange A1 and A2 on the way to 5m, because the mirror planes
sgd = $i C_2'$ have the character $-\chi(C_2')$ on a u row; in -10m2 the
same happens for the '' rows, sgv = $\sigma_h C_2'$. For example, Hg of
m-3-5 has the characters $(5, 0, 0, 1, 5, 0, 0, 1)$ on the classes of -5m
(E, C5, C5^2, C2', i, S10, S10^3, sgd), and

$$
N_{A1g} = \tfrac1{20}(5 + 5 \cdot 1 + 5 + 5 \cdot 1) = 1, \qquad
N_{E1g} = \tfrac1{20}(5 \cdot 2 + 5 \cdot 2) = 1 ,
$$

and in the same way $N_{E2g} = 1$: Hg = A1g + E1g + E2g, the m = 0, ±1, ±2
components of the d shell about the fivefold axis.

#### Relation to I_h

The stabiliser in I_h of one of its six fivefold axes has order
$120/6 = 20$; it is D5d (-5m), and 5, -5, 52 and 5m are its subgroups that
keep the axis. Each of these five types occurs in m-3-5 as six conjugate
subgroups (one for each fivefold axis), and 5 and 52 also in 235. Inside m-3-5
the classes of -5m lie in C5, C5^2, C2, i, S10, S10^3 and sg, which is why
the classes of -5m carry the names S10 and S10^3 of the table of m-3-5. The
restrictions follow from the characters: in -5m, T1u = A2u + E1u (z and
(x, y)) and Hg = A1g + E1g + E2g; in 5m, T1u = A1 + E1 and Hg = A1 + E1 + E2
(`--correlate --pg m-3-5 --subgroup -5m`, previous part).
The 15 mirror planes of I_h are perpendicular to its twofold axes, none to a
fivefold axis, so $\sigma_h$ of -10 and -10m2 is not an operation of I_h, and
these two groups are not subgroups of it. The setting with the fivefold axis
along z is not the orientation of these subgroups in the setting of 235 and
m-3-5, whose fivefold axes lie along $(0, \pm1, \pm\tau)$ and its cyclic
images; the characters do not depend on it.

#### Bethe notation

ISO-IR and the Bilbao tables cover the crystallographic groups only, so the
labels in brackets are a convention of CrystOD, in the style of the ISO-IR
Gamma labels: the rows are numbered GM1, GM2, ... in printed order; a pair of
complex-conjugate irreps takes two consecutive numbers in one label (`GM2GM3`,
and `-GM7/-GM8` for a double-valued pair, as in section 02-14); the
double-valued rows continue the numbers after the single-valued ones, with the
leading `-`; `+` and `-` appear only in -5 and -5m, the groups with the
inversion, where a g row and its u row share the number (E1g = GM3+, E1u =
GM3- in -5m). The labels are printed and returned by the Python API, and
`--product` reads the single-valued ones as irrep input, a pair label only as
a whole (`GM2GM3` of 5 is E1; `GM2` alone is not an irrep).

#### How these statements were checked

For the basis functions, `crystod.pentagonal_basis.self_check()`, which the
tests of section 02-23 run (not every command), checks for the seven groups
and the orders 1 to 6 with the exact Cartesian matrices of
`crystod.pentagonal.element_matrix`: the projector of every row on every
printed function (the function reproduced by its row, annihilated by the
others), the linear independence and the number of the functions
(multiplicity times dimension), the multiplicities against the reduction of
the character of the polynomials of that degree, and `--basis` with all
monomials of an order against `--generate-basis`. The test adds whole outputs,
the counts and the 100-column rule for the orders 1 to 15, and an independent
float64 check of the projectors for the orders 1 to 6. The polynomial basis
functions of Tables A.22 to A.26 of Dresselhaus, Dresselhaus and Jorio lie in
the rows of `--generate-basis` (section 02-23, dropdown "Comparison with
Dresselhaus, Tables A.22-A.26").

`crystod.pentagonal.self_check()`, which testsuite section 02-23 runs, proves
in exact arithmetic the multiplication rule of the elements against the
quaternion and the 3x3 matrix products, the closure and the orders of the
seven groups and their double groups, the class sizes, that every irrep is a
homomorphism, the row and column orthogonality of the fourteen printed tables,
the power maps, and the rule that E1 is the irrep of (x, y). The test adds an
independent exact orthogonality check, the restriction of every irrep of 235
and m-3-5 to the subgroups 5, -5, 52, 5m and -5m (non-negative integer
multiplicities, with the examples above), and the values $\sqrt{2+\tau}$ and
$\sqrt{3-\tau}$ against $2\cos 18^\circ$ and $2\cos 54^\circ$. The characters of
C5, C5v, D5, D5d and D5h agree with Tables A.22 to A.26 of Dresselhaus,
Dresselhaus and Jorio (the comparison is in section 02-23); -5 and -10 and the
double groups are not in those tables. The Hermann-Mauguin symbols follow the
general rule and were not checked against a table of International Tables for
Crystallography.

For `--jahn-teller`, `--decompose`, `--multiplet` and `--correlate` the tests
of section 02-23 compare whole outputs byte for byte, every
`--jahn-teller` of one and of two rows, `--decompose` fed with the class lines
of `--ligand-field ORB --pg PG` against that run's `* Result *` (the seven
groups, s to i), and every `--multiplet` of one row with 1 to 2d electrons
(the count $\binom{2d}{N}$, and the same terms for $N$ and $2d - N$). For
`--correlate` they check every subgroup type of the nine groups, the
compositions G -> H -> K along every chain, and the l shells: the shell of G
restricted through every column is the shell of H. An independent float64
computation inside the test (operations from `math.cos` and `math.sin`, the
subgroups found by its own search, characters read from the printed tables)
agrees with the symmetric squares, the products, the terms from the exterior
powers and the restricted characters of every column. The chain
m-3-5 > -5m > 5m and the worked example $(e_1'')^2$ above were also checked by
hand and with sympy against the printed outputs.

### Decagonal point groups

*Command:* `crystod-group --table --point-group PG [--spinor]`, `--basis`, `--generate-basis`, `--product`, `--ligand-field ORB [--spinor]`, `--jahn-teller`, `--decompose`, `--multiplet`, `--correlate --point-group PG --subgroup H`, `--isotropy`, `--tensor` and `--coset` for PG = `10`, `10/m`, `1022`, `10mm`, `10/mmm`: [02-25. Decagonal point groups](crystod-group-noncrystallographic.md#02-25-decagonal-point-groups---point-group-10-10m-1022-10mm-10mmm)

The finite point groups whose rotations about the principal axis are the
rotations $C_{10}^m$ by multiples of $36^\circ$ are five: C10, C10h, D10, C10v
and D10h, written `10`, `10/m`, `1022`, `10mm` and `10/mmm` in
Hermann-Mauguin notation (the general rule for a rotation axis of even order
n: n, n/m, n22, nmm, n/mmm; the full symbol of the last is 10/m 2/m 2/m).
CrystOD builds them in the exact engine of the pentagonal point groups
(`crystod/pentagonal.py`, previous subsection): an element is a rotation about
z by a multiple of $36^\circ$, possibly followed by the twofold rotation
$C_{2x}$ and by the inversion, and its lift to SU(2) is taken modulo
$720^\circ$; these elements form the double group of 10/mmm, of order 80,
which contains the double groups of all twelve pentagonal and decagonal point
groups. Classes, irreps, characters, basis functions and the modes of section
02-25 are computed from them in exact arithmetic, without a stored table. This
subsection gives the formulas behind section 02-25.

#### Generators, setting and classes

The tenfold axis is along z (a convention of CrystOD), with

$$
C_{10} = \begin{pmatrix} \cos 36^\circ & -\sin 36^\circ & 0 \\ \sin 36^\circ & \cos 36^\circ & 0 \\ 0 & 0 & 1 \end{pmatrix}, \qquad
C_{2x} = \operatorname{diag}(1, -1, -1), \qquad
\sigma_y = \operatorname{diag}(1, -1, 1), \qquad i = -1 :
$$

| group | Schoenflies | generators | order |
|---|---|---|---|
| `10` | $C_{10}$ | $C_{10}$ | 10 |
| `10/m` | $C_{10h} = C_{10} \times \{E, i\}$ | $C_{10}$, $i$ | 20 |
| `1022` | $D_{10}$ | $C_{10}$, $C_{2x}$ | 20 |
| `10mm` | $C_{10v}$ | $C_{10}$, $\sigma_y$ | 20 |
| `10/mmm` | $D_{10h} = D_{10} \times \{E, i\}$ | $C_{10}$, $C_{2x}$, $i$ | 40 |

The rotation $C_{10}^m C_{2x}$ is the twofold rotation about the axis in the
xy plane at the azimuth $\varphi = m \cdot 18^\circ$. Conjugation by $C_{10}$
turns that axis by $36^\circ$, so the ten in-plane axes of D10 fall into two
classes of five: C2' ($m$ even, $\varphi = 0^\circ, 36^\circ, \ldots,
144^\circ$, one along x) and C2'' ($m$ odd, $\varphi = 18^\circ, 54^\circ,
\ldots, 162^\circ$, one along y). The same holds for the vertical mirror
planes: sgv contains a C2' direction (one is the xz plane, $\sigma_y$) and
sgd a C2'' direction (one is the yz plane). Since the mirror $i\,C_2(\varphi)$
is normal to the axis $\varphi$, it contains the direction $\varphi + 90^\circ =
\varphi + 5 \cdot 18^\circ$, so

$$
i\, C_2' = \sigma_d, \qquad i\, C_2'' = \sigma_v .
$$

With $i = \sigma_h C_2$ every product of the inversion with a rotation about z
is a rotoreflection,

$$
i\, C(\varphi) = \sigma_h\, C(\varphi + \pi), \qquad
S(\theta) = \sigma_h C(\theta) ,
$$

and the improper class of $i g$ is named by the rotation angle of the
rotoreflection, as in the pentagonal tables: S10 ($\pm 36^\circ$), S5
($\pm 72^\circ$), S10^3 ($\pm 108^\circ$) and S5^3 ($\pm 144^\circ$). Hence

$$
i\, C_{10}^{\pm1} \in S_5^3, \qquad i\, C_5^{\pm1} \in S_{10}^3, \qquad
i\, C_{10}^{\pm3} \in S_5, \qquad i\, C_5^{\pm2} \in S_{10}, \qquad
i\, C_2 = \sigma_h ,
$$

for example $i C_{10} = \sigma_h C(216^\circ) = \sigma_h C(-144^\circ)$. The
classes of D10h are E, C10, C5, C10^3, C5^2 (two elements each, the rotations
by $\pm 36^\circ$, $\pm 72^\circ$, $\pm 108^\circ$, $\pm 144^\circ$), C2 (one),
C2' and C2'' (five each), and their products with $i$: i, S10, S5, S10^3,
S5^3, sgh, sgd, sgv. In 10 and 10/m, which are abelian, a column holds the
class of g together with that of $g^{-1}$, as in 5, -5 and -10.

In this setting the pentagonal point groups of the previous subsection, each in
its own setting, are subgroups of 10/mmm: 52 and -5m contain the C2' axes
($C_{2x}$), 5m and -10m2 the planes sgv ($\sigma_y$; -10m2 contains
$\sigma_h C_{2x} = \sigma_y$), and their classes keep the names C2', sgv and
sgd ($-5m$ contains $i C_2' = \sigma_d$).

#### Single-valued characters and the B rows

The rotations about z act on $x \pm iy$ with the phases
$\varepsilon^{\pm m}$, $\varepsilon = e^{2\pi i/10}$. The two-dimensional rows
E1 to E4 have

$$
\chi_{E_k}(C_{10}^m) = 2\cos\frac{2\pi k m}{10}, \qquad
2\cos 36^\circ = \tau, \quad 2\cos 72^\circ = \tau - 1, \quad
2\cos 108^\circ = 1 - \tau, \quad 2\cos 144^\circ = -\tau ,
$$

so every single-valued character lies in $\mathbb{Q}(\sqrt5)$, and E1 is the
irrep of (x, y). For $k = 5$ the phase is $\varepsilon^{\pm 5m} = (-1)^m$,
real: $(x + iy)^5$ and $(x - iy)^5$ give one-dimensional rows with
$\chi(C_{10}) = -1$, the B rows. Since $C_{10}\, C_2(\varphi) =
C_2(\varphi + 18^\circ)$ takes a C2' axis to a C2'' axis,

$$
\chi_B(C_2'') = \chi_B(C_{10})\, \chi_B(C_2') = -\chi_B(C_2') ,
\qquad \chi_A(C_2'') = \chi_A(C_2') ,
$$

so B1 (+1 on C2') is -1 on C2'' and B2 the reverse, while A1 and A2 have the
same sign on both; in 10mm the same holds for sgv and sgd. C10 has the ten
one-dimensional irreps A, B and the pairs $\varepsilon^{\pm km}$ ($k = 1, \ldots,
4$), printed as the four pair rows E1 to E4; D10 has A1, A2, B1, B2 and E1 to
E4 ($4 \cdot 1 + 4 \cdot 4 = 20$). The row orthogonality is exact: for E1 of
1022, $\sum_g |\chi(g)|^2 = 4 + 2\tau^2 + 2(\tau-1)^2 + 2(1-\tau)^2 + 2\tau^2 + 4
= 8 + 4(\tau + 1) + 4(2 - \tau) = 20$. The g and u rows of 10/m and 10/mmm
follow from $\chi(i g) = \pm\chi(g)$.

#### Double groups

On the lift of the rotation by $\theta$ the spin-j representation has the
character $\sin((j + \tfrac12)\theta) / \sin(\theta/2)$, and the double-valued
rows $E_j$ ($j = \tfrac12, \tfrac32, \tfrac52, \tfrac72, \tfrac92$) of D10 have

$$
\chi_{E_j}(\bar C_{10}^m) = 2\cos(36^\circ\, j\, m) :
\qquad
\chi(C_{10}) = \sqrt{2+\tau},\ \sqrt{3-\tau},\ 0,\ -\sqrt{3-\tau},\ -\sqrt{2+\tau}
$$

for $j = \tfrac12, \ldots, \tfrac92$, because $2\cos 18^\circ = \sqrt{2+\tau}$,
$2\cos 54^\circ = \sqrt{3-\tau}$, $2\cos 90^\circ = 0$ (previous subsection
for these numbers); on C5 they are $\tau$, $1-\tau$, $-2$, $1-\tau$, $\tau$,
and they vanish on C2, C2', C2'' and the mirror planes, whose lifts have
order 4. The double group of D10 has order 40, and the five rows of dimension
2 account for its 20 new elements ($5 \cdot 2^2 = 20$). In C10 the phases
$e^{\pm i\, 36^\circ j m}$ are complex for every half-integer j, also for
$j = \tfrac52$ ($\pm i$ on C10), so all five rows are pairs of
complex-conjugate one-dimensional irreps; there is no real row A5/2 as in C5.
An improper operation acts on the spin through its proper part, the inversion
as the identity, so 10/m and 10/mmm have the rows $E_{j\,g}$ and $E_{j\,u}$.
The proper part of $S(\theta) = i\, C(\theta + \pi)$ is the rotation by
$\theta + \pi$: for S10 the rotation by $216^\circ = -144^\circ$, on whose two
lifts E1/2g has $\pm 2\cos 72^\circ = \pm(\tau - 1)$, printed `tau-1` under
S10 and `1-tau` under -S10.

#### Basis functions, shells and J multiplets: k mod 10 and m mod 10

In the coordinates $u = x + iy$, $\bar u = x - iy$, z the rotation $C_{10}^m$
acts as

$$
O(C_{10}^m)\, u^a \bar u^b z^c = e^{-2\pi i m (a-b)/10}\, u^a \bar u^b z^c ,
$$

and $C_{2x}$, $\sigma_y$, $i$, $\sigma_h$ act as in the pentagonal point
groups. So $k = a - b \bmod 10$ decides the rotational part of the row: A for
$k \equiv 0$, $E_n$ for $k \equiv \pm n$ ($n = 1, \ldots, 4$), B for
$k \equiv 5$; the functions
$\varphi^C = (x^2+y^2)^b z^c\, \mathrm{Re}\,(x+iy)^k$ and
$\varphi^S = (x^2+y^2)^b z^c\, \mathrm{Im}\,(x+iy)^k$ (as for the pentagonal
point groups) are a basis of every row with integer coefficients. For $k = 5$,
$O(C_{2x})\,\varphi^C = (-1)^c \varphi^C$ and $O(\sigma_y)\, \varphi^C = \varphi^C$:
$\mathrm{Re}\,(x+iy)^5 = x^5 - 10x^3y^2 + 5xy^4$ is B1 (B1u in 10/mmm) and
$\mathrm{Im}\,(x+iy)^5$ is B2, while $z\,\mathrm{Re}\,(x+iy)^5$ is B2g and
$z\,\mathrm{Im}\,(x+iy)^5$ B1g; this is why B first appears at the 5th order,
E3 at the 3rd and E4 at the 4th. A2 of 10mm needs
$\mathrm{Im}\,(x+iy)^{10}$ and first appears at the 10th order.

The harmonics of degree l are $(x \pm iy)^{|m|}$ times a polynomial in z and
$x^2 + y^2$, so the component m of the l shell goes to the row with
$k = |m| \bmod 10$ folded to $0, \ldots, 5$, with the parity $(-1)^l$: the h
shell ($m = 0, \pm1, \ldots, \pm5$) of D10h is
$A_{2u} + E_{1u} + E_{2u} + E_{3u} + E_{4u} + B_{1u} + B_{2u}$, and the i shell
has $E_{4g}$ twice ($m = \pm4$ and $m = \pm6$). The products follow from the
same phases, $\varepsilon^{\pm a}\varepsilon^{\pm b}$:

$$
E_a \otimes E_b = E_{|a-b|} \oplus E_{a+b}, \qquad
E_0 \to A_1 \oplus A_2, \quad E_5 \to B_1 \oplus B_2, \quad
E_k \to E_{10-k}\ (k > 5) .
$$

A J multiplet splits by $m_J \bmod 10$ into the rows $E_j$ with
$j \equiv \pm m_J$ folded to $\tfrac12, \ldots, \tfrac92$: for $J = 15/2$,
$m_J = \pm\tfrac{11}{2} \equiv \mp\tfrac92$, $\pm\tfrac{13}{2} \equiv
\mp\tfrac72$, $\pm\tfrac{15}{2} \equiv \mp\tfrac52$, so
$J = 15/2 \to E_{1/2} + E_{3/2} + 2E_{5/2} + 2E_{7/2} + 2E_{9/2}$. A
crystal-field harmonic $B_k^q$ is invariant under $C_{10}$ only for
$q \equiv 0 \pmod{10}$, so up to rank 6 only $q = 0$ is allowed and every
decagonal point group has one parameter of rank 2, 4 and 6 each, as -10 and
-10m2 (subsection [Crystal-field levels of a J multiplet](#crystal-field-levels-of-a-j-multiplet-crystod-group---ligand-field-j152-f9)).

#### Pentagonal subgroups in two orientations

A subgroup D5 of D10 contains $C_5$ and five twofold axes $72^\circ$ apart,
that is $36^\circ$ apart modulo $180^\circ$: either the five C2' axes or the
five C2'' axes. Both are normal subgroups (index 2), and they are not
conjugate in 10/mmm, whose conjugation keeps the classes C2' and C2''. So
`--correlate --pg 10/mmm --subgroup 52` has two columns with one conjugate
each, named `52 (5 || z, 2_x)` and `52 (5 || z, 2_y)` by one axis of the set.
In the same way 5m takes the planes sgv or sgd (`m_y`, `m_x`), -5m the axes
C2' with the planes $i C_2' = $ sgd or the axes C2'' with the planes sgv, and
-10m2 the axes C2' with $\sigma_h C_2' = $ sgv or C2'' with sgd. Restricted to
the two orientations, A1 and A2 go to the same rows, while B1 and B2
exchange their images: B1 is +1 on C2' and -1 on C2''. For example, from D10
to D5,

$$
B_1 \to A_1\ (2_x), \quad B_1 \to A_2\ (2_y), \qquad
E_3 \to E_2, \quad E_4 \to E_1 \ (\text{both}),
$$

since $\chi_{E_3}(C_5) = 2\cos 216^\circ = -\tau = \chi_{E_2}(C_5)$ in D5. A
crystallographic subgroup with a twofold axis in the plane has three
orientations (along z, along a C2' axis, along a C2'' axis); 222 takes C2 with
one C2' axis and the C2'' axis perpendicular to it ($\varphi + 90^\circ$ is
an odd multiple of $18^\circ$ away), which gives five conjugate subgroups. All
76 subgroups of 10/mmm fall into 32 conjugacy classes, which the program finds
by enumeration.

#### Tensors below rank 6

A polar tensor of rank $r$ decomposes into harmonics of degree $l \le r$,
whose components about z carry the phases $e^{i m \phi}$ with $|m| \le r$. A
component is invariant under $C_N$ only if $m \equiv 0 \pmod N$. For $N = 6$
and $N = 10$ and $r \le 5$ this leaves $m = 0$ alone, which is also what the
group of all rotations about z leaves; on the $m = 0$ components the twofold
axes in the plane, the vertical and the horizontal mirror planes and the
inversion act by signs that do not depend on the azimuth of the axis or plane.
Hence up to rank 5 the invariant tensors of 10, 10/m, 1022, 10mm and 10/mmm
are those of the axial groups $C_\infty$, $C_{\infty h}$, $D_\infty$,
$C_{\infty v}$ and $D_{\infty h}$, and therefore those of 6, 6/m, 622, 6mm and
6/mmm (axial tensors in the same way). At rank 6 the hexagonal groups gain
the components $m = \pm 6$ ([V6]: 6, 6, 5, 5, 5 against 4 for all five
decagonal point groups), while a tenfold axis acts as an axis of infinite
order up to rank 9. A fivefold axis does so up to rank 4 only, so the
pentagonal point groups differ from the hexagonal ones at rank 5 ([V5]).

#### Families and names

In the Hermann-Mauguin classification a point group belongs to the system of
the axis that its symbol names: -10 (= 5/m, C5h) and -10m2 (D5h) have the
tenfold rotoinversion axis $\bar{10}$, so they belong to the decagonal system,
with the Laue classes 10/m and 10/mmm, together with 10, 10/m, 1022, 10mm and
10/mmm; the header of `--tensor` shows this system (`-10m2 (D5h), order 20,
decagonal, Laue class 10/mmm`). CrystOD names these two families by the order
of the principal rotation axis, the rotations $C_5^m$ or $C_{10}^m$ about it: the
pentagonal point groups 5, -5, 52, 5m, -5m, -10 and -10m2, and the decagonal
point groups 10, 10/m, 1022, 10mm and 10/mmm. The classes of -10 and -10m2,
whose proper rotations are those of C5, follow the pentagonal tables
(S5 and S5^3 for $\sigma_h C_5^{\pm1}$, $\sigma_h C_5^{\pm2}$).
M. Hecker, A. Rastogi, D. F. Agterberg and R. M. Fernandes
(arXiv:2402.17657) list the same seven groups, D10h, D10, D5h, C10v, C10h,
C5h and C10, as the non-crystallographic point groups with tenfold symmetry,
under decagonal quasicrystals.

#### How these statements were checked

`crystod.pentagonal.self_check()` and `crystod.pentagonal_basis.self_check()`
cover the twelve pentagonal and decagonal point groups with the checks listed
in the previous subsection (and, since section 02-26, the octagonal and
dodecagonal point groups of the next subsection: about 2 s and 8 s for the 26
groups and the orders 1 to 6 on an Apple M3 Ultra). Testsuite section 02-25 compares whole outputs of every mode
byte for byte, checks every value quoted in section 02-25, and repeats the
characters, the restrictions of `--correlate`, the subgroup census and the
invariance of the printed tensor forms with its own float64 matrices built
from `math.cos` and `math.sin`. The character tables of C10, C10h, D10, C10v
and D10h in Gernot Katzer's online collection agree with the output in the
class order, the axes of C2', C2'', sgv and sgd, the row names, B1 and B2, all
564 characters and the 240 polynomial basis functions (section 02-25,
dropdown "Comparison with the published tables"); the collection labels the
class of $i C_{10}$ S5^2, which is S5^3 here, as in its own D5h table. The
symmetrized squares $[E_{2g}^2] = A_{1g} + E_{4g}$ and
$[E_{1g}^2] = A_{1g} + E_{2g}$ of D10h agree with arXiv:2402.17657.
International Tables for Crystallography, Volume A, could not be read, so the
Hermann-Mauguin symbols follow the general rule; no printed double-group table
and no printed correlation table of these groups was found.

### Octagonal and dodecagonal point groups

*Command:* `crystod-group --table --point-group PG [--spinor]`, `--basis`, `--generate-basis`, `--product`, `--ligand-field ORB [--spinor]`, `--jahn-teller`, `--decompose`, `--multiplet`, `--tensor`, `--isotropy`, `--correlate --point-group PG --subgroup H [--spinor]` and `--coset` for PG = `8`, `-8`, `8/m`, `822`, `8mm`, `-82m`, `8/mmm`, `12`, `-12`, `12/m`, `1222`, `12mm`, `-122m`, `12/mmm`: [02-26. Octagonal and dodecagonal point groups](crystod-group-noncrystallographic.md#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm); `--isotropy`: [02-29. Isotropy subgroups of the axial point groups with a principal axis of order 7 to 18](crystod-group-noncrystallographic.md#02-29-isotropy-subgroups-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---isotropy); `--correlate` and `--coset`: [02-35. Correlations and cosets of the octagonal and dodecagonal point groups](crystod-group-noncrystallographic.md#02-35-correlations-and-cosets-of-the-octagonal-and-dodecagonal-point-groups---correlate---coset)

For a principal axis of order $n = 8$ or $n = 12$ there are seven finite
point groups each: $C_n$, $S_n$, $C_{nh}$, $D_n$, $C_{nv}$, $D_{(n/2)d}$ and
$D_{nh}$, written `8`, `-8`, `8/m`, `822`, `8mm`, `-82m`, `8/mmm` (C8, S8,
C8h, D8, C8v, D4d, D8h) and `12`, `-12`, `12/m`, `1222`, `12mm`, `-122m`,
`12/mmm` (C12, S12, C12h, D12, C12v, D6d, D12h) in Hermann-Mauguin notation
(the general rule for an axis of even order n: n, -n, n/m, n22, nmm, -n2m,
n/mmm). CrystOD builds them in the exact engine of the two previous
subsections with the axis order n as a parameter: an element is a rotation
about z by a multiple of $360^\circ/n$, possibly followed by $C_{2x}$ and by
the inversion, and its lift to SU(2) is taken modulo $720^\circ$; these
elements form the double group of n/mmm (order 64 for n = 8, 96 for n = 12),
which contains the double groups of the seven groups of the family. The
arithmetic is exact in $\mathbb{Q}(\sqrt 2)$ and $\mathbb{Q}(\sqrt 3)$ for the
single-valued characters and in $a + b\sqrt{2 + c}$ over these fields,
$c = 2\cos(2\pi/n)$, for the double groups (`crystod/axial_fields.py`). This
subsection gives the formulas behind section 02-26; where a statement is that
of the decagonal point groups with 10 replaced by n, it is only named.

#### Setting, generators and classes of the n-fold groups

The n-fold axis is along z (a convention of CrystOD), with

$$
C_n = \begin{pmatrix} \cos\frac{2\pi}{n} & -\sin\frac{2\pi}{n} & 0 \\ \sin\frac{2\pi}{n} & \cos\frac{2\pi}{n} & 0 \\ 0 & 0 & 1 \end{pmatrix}, \qquad
C_{2x} = \operatorname{diag}(1, -1, -1), \qquad
\sigma_y = \operatorname{diag}(1, -1, 1), \qquad i = -1 :
$$

| group (n = 8) | group (n = 12) | Schoenflies | generators | order |
|---|---|---|---|---|
| `8` | `12` | $C_n$ | $C_n$ | n |
| `-8` | `-12` | $S_n$ | $i\,C_n$ | n |
| `8/m` | `12/m` | $C_{nh} = C_n \times \{E, i\}$ | $C_n$, $i$ | 2n |
| `822` | `1222` | $D_n$ | $C_n$, $C_{2x}$ | 2n |
| `8mm` | `12mm` | $C_{nv}$ | $C_n$, $\sigma_y$ | 2n |
| `-82m` | `-122m` | $D_{(n/2)d}$ | $i\,C_n$, $C_{2x}$ | 2n |
| `8/mmm` | `12/mmm` | $D_{nh} = D_n \times \{E, i\}$ | $C_n$, $C_{2x}$, $i$ | 4n |

The rotation $C_n^m C_{2x}$ is the twofold rotation about the axis in the xy
plane at the azimuth $\varphi = m \cdot 180^\circ/n$, and conjugation by
$C_n$ turns it by $360^\circ/n$, so the n in-plane axes of $D_n$ fall into
the classes C2' ($m$ even: $\varphi = 0^\circ, 45^\circ, 90^\circ, 135^\circ$
for n = 8, $0^\circ, 30^\circ, \ldots, 150^\circ$ for n = 12) and C2'' ($m$
odd). Both x ($m = 0$) and y ($m = n/2$, even) are C2' axes. The mirror
$i\,C_2(\varphi)$ contains the direction $\varphi + 90^\circ = \varphi +
(n/2) \cdot 180^\circ/n$, and $n/2$ is even, so a mirror keeps the class of
its axis:

$$
i\, C_2' = \sigma_v, \qquad i\, C_2'' = \sigma_d \qquad (n = 8, 12),
$$

the reverse of n = 10, where $n/2 = 5$ is odd. With $i = \sigma_h C_2$,

$$
i\, C(\varphi) = \sigma_h\, C(\varphi + \pi), \qquad S(\theta) = \sigma_h C(\theta) ,
$$

and an improper class is named by the angle of its rotoreflection: S8, S4,
S8^3 ($\pm 45^\circ$, $\pm 90^\circ$, $\pm 135^\circ$) and S12, S6, S4, S3,
S12^5 ($\pm 30^\circ$, ..., $\pm 150^\circ$). Hence

$$
i\, C_8^{\pm1} \in S_8^3, \quad i\, C_4^{\pm1} \in S_4, \quad i\, C_8^{\pm3} \in S_8 ; \qquad
i\, C_{12}^{\pm1} \in S_{12}^5, \quad i\, C_6^{\pm1} \in S_3, \quad i\, C_4^{\pm1} \in S_4, \quad
i\, C_3^{\pm1} \in S_6, \quad i\, C_{12}^{\pm5} \in S_{12}, \qquad i\, C_2 = \sigma_h .
$$

The classes of D8h are E, C8, C4, C8^3 (two elements each, the rotations by
$\pm 45^\circ$, $\pm 90^\circ$, $\pm 135^\circ$), C2 (one), C2' and C2'' (four
each), and their products with $i$: i, S8^3, S4, S8, sgh, sgv, sgd; those of
D12h are E, C12, C6, C4, C3, C12^5 (two elements each), C2 (one), C2' and C2''
(six each) and their products with $i$. In the cyclic groups a column holds the class of g together
with that of $g^{-1}$.

#### The groups -8, -82m, -12 and -122m

Let $S = \sigma_h C_n$. Since $i\,C_n = \sigma_h C_n^{1+n/2} = S^{1+n/2}$
and $1 + n/2$ (5 or 7) is prime to n, $i\,C_n$ and S generate the same cyclic
group of order n, and

$$
S^m = \begin{cases} C_n^m & m \text{ even} \\ \sigma_h C_n^m & m \text{ odd} . \end{cases}
$$

The inversion $\sigma_h C_n^{n/2}$ and $\sigma_h$ itself would need an odd
power $n/2$ or the power 0; $n/2$ is even, so neither belongs to the group.
-8 and -12 therefore contain no inversion and no horizontal mirror plane, a
type that no pentagonal or decagonal point group has (-5 contains the
inversion, -10 the plane $\sigma_h$). The classes of -8 are the powers S8
($S^{\pm1}$), C4 ($S^{\pm2}$), S8^3 ($S^{\pm3}$) and C2 ($S^4$); those of -12
are S12, C6, S4, C3, S12^5 and C2. -82m and -122m add $C_{2x}$: the n/2
twofold axes C2' and the n/2 mirror planes $S^m C_{2x}$ ($m$ odd), which are
$i\,C_2''$, the planes sgd. As abstract groups -8 is the cyclic group of
order 8 and -82m the dihedral group of order 16, with the rows named by the
powers of S:

$$
\chi_{A}(S^m) = 1, \qquad \chi_{B}(S^m) = (-1)^m, \qquad
\chi_{E_k}(S^m) = 2\cos\frac{2\pi k m}{n} .
$$

S acts on $u = x + iy$ and z as $C_n$ followed by $z \to -z$, so a function
$u^a \bar u^b z^c$ carries the index

$$
k_S = (a - b) + \tfrac{n}{2}\, c \pmod n :
$$

z ($k_S = n/2$) is B (B2 in -82m and -122m), (x, y) is E1, (xz, yz)
($k_S = 1 + n/2$) is E3 in -8 and -82m and E5 in -12 and -122m, and
$(x^2 - y^2, xy)$ is E2. These are the names of the published tables of S8,
D4d, S12 and D6d.

#### Single-valued characters of the n-fold groups

As for the decagonal point groups, the rotations about z act on $x \pm iy$
with the phases $\varepsilon^{\pm m}$, $\varepsilon = e^{2\pi i/n}$, and

$$
\chi_{E_k}(C_n^m) = 2\cos\frac{2\pi k m}{n} : \qquad
2\cos 45^\circ = \sqrt 2,\quad 2\cos 90^\circ = 0,\quad 2\cos 135^\circ = -\sqrt 2 ;
\qquad
2\cos 30^\circ = \sqrt 3,\quad 2\cos 60^\circ = 1,\quad 2\cos 120^\circ = -1,\quad 2\cos 150^\circ = -\sqrt 3 ,
$$

so every single-valued character lies in $\mathbb{Q}(\sqrt 2)$ (n = 8) or
$\mathbb{Q}(\sqrt 3)$ (n = 12). $k = n/2$ gives the B rows,
$\chi_B(C_n^m) = (-1)^m$, with $\chi_B(C_2'') = -\chi_B(C_2')$ as for
n = 10. Unlike n = 10, $C_2 = C_n^{n/2}$ has $\chi_B(C_2) = (-1)^{n/2} = +1$,
so $\chi_{B_{1g}}(\sigma_h) = \chi_{B_{1g}}(i\, C_2) = +1$ in 8/mmm and 12/mmm.
The row orthogonality is exact: for E1 of 822, $\sum_g |\chi(g)|^2 = 4 +
2 \cdot 2 + 0 + 2 \cdot 2 + 4 = 16$.

#### Double groups and the nested square roots

On the lift of $C_n^m$ the double-valued row $E_j$ ($j = \tfrac12, \ldots,
\tfrac{n-1}{2}$) has

$$
\chi_{E_j}(\bar C_n^m) = 2\cos\frac{2\pi j m}{n}, \qquad
2\cos\frac{\pi}{8} = \sqrt{2+\sqrt2}, \quad 2\cos\frac{3\pi}{8} = \sqrt{2-\sqrt2}, \qquad
2\cos\frac{\pi}{12} = \sqrt{2+\sqrt3}, \quad 2\cos\frac{5\pi}{12} = \sqrt{2-\sqrt3},
$$

from $4\cos^2(\theta/2) = 2 + 2\cos\theta$. On C8 the rows E1/2, E3/2, E5/2,
E7/2 have $\sqrt{2+\sqrt2}$, $\sqrt{2-\sqrt2}$, $-\sqrt{2-\sqrt2}$,
$-\sqrt{2+\sqrt2}$; on C12 the rows E1/2 ... E11/2 have $\sqrt{2+\sqrt3}$,
$\sqrt2$, $\sqrt{2-\sqrt3}$ and their negatives in reverse order, where

$$
\sqrt 2 = \sqrt{2+\sqrt3} - \sqrt{2-\sqrt3}
$$

(square both sides) is printed `sqrt(2)`. The double group of $D_n$ has order
4n, and the $n/2$ rows of dimension 2 account for its 2n new elements
($(n/2) \cdot 2^2 = 2n$). In $C_n$ the phases $e^{\pm 2\pi i j m/n}$ are
complex for every half-integer j, because $2j$ is odd and n even, so every
double-valued row of 8, -8, 8/m, 12, -12 and 12/m is a pair. An improper
operation acts on the spin through its proper part, the inversion as the
identity. The proper part of $S = \sigma_h C_n = i\, C(2\pi/n + \pi)$ is the
rotation by $(1 + n/2) \cdot 2\pi/n$, and $S \mapsto C_n^{1+n/2}$ is an
isomorphism of the cyclic part onto $C_n$. A single-valued row $E_k$ of the
S-type group (named by the powers of S) is therefore, as a representation of
the rotations, the row $E_{k'}$ with

$$
k' \equiv (1 + \tfrac{n}{2})\, k \pmod n , \qquad
k' = k \ (k \text{ even}), \qquad k' \equiv \tfrac{n}{2} - k \ (k \text{ odd, folded}),
$$

and $E_k \otimes D^{(1/2)} = E_{k' - 1/2} \oplus E_{k' + 1/2}$: E1 of -82m gives
E5/2 + E7/2 and E3 gives E1/2 + E3/2, while in 822 E1 gives E1/2 + E3/2 and
E3 gives E5/2 + E7/2. In the same way a J multiplet of parity u, on which the
odd powers of S act with an extra sign $(-1)^m = e^{-i (n/2)(1 + n/2) 2\pi m/n}$,
has its $m_J$ shifted by $n/2$: J = 5/2 in -82m gives E1/2 + E3/2 + E5/2,
J = 5/2u gives E3/2 + E5/2 + E7/2.

#### Basis functions, shells and J multiplets: k mod n and m mod n

The rules of the decagonal point groups hold with 10 replaced by n: a
function $u^a \bar u^b z^c$ belongs to A for $k = a - b \equiv 0$, to $E_k$ for
$k \equiv \pm 1, \ldots, \pm(n/2 - 1)$ and to B for $k \equiv n/2 \pmod n$
($k_S$ of the previous paragraph in -8, -82m, -12, -122m). The first B
functions are $\mathrm{Re}\,(x+iy)^{n/2}$ and $\mathrm{Im}\,(x+iy)^{n/2}$:
$x^4 - 6x^2y^2 + y^4$ is B1g of 8/mmm and $x^3y - xy^3$ B2g (4th order), and
$x^6 - 15x^4y^2 + 15x^2y^4 - y^6$ and $3x^5y - 10x^3y^3 + 3xy^5$ are B1g and
B2g of 12/mmm (6th order); A2 of 8mm and 12mm needs $\mathrm{Im}\,(x+iy)^n$.
The component m of the l shell goes to the row with $k = |m| \bmod n$ folded to
$0, \ldots, n/2$ (in the S-type groups $|m| + (n/2)(l + m)$), with the parity
$(-1)^l$; the products follow

$$
E_a \otimes E_b = E_{|a-b|} \oplus E_{a+b}, \qquad
E_0 \to A_1 \oplus A_2, \quad E_{n/2} \to B_1 \oplus B_2, \quad
E_k \to E_{n-k}\ (k > n/2) ,
$$

and a J multiplet splits by $m_J \bmod n$ into the rows $E_j$ with
$j \equiv \pm m_J$ folded to $\tfrac12, \ldots, \tfrac{n-1}{2}$: J = 15/2
gives every row twice in 822 and $E_{1/2} + E_{3/2} + E_{5/2} + E_{7/2} +
2E_{9/2} + 2E_{11/2}$ in 1222. A crystal-field harmonic $B_k^q$ is invariant
under $C_n$ only for $q \equiv 0 \pmod n$, so up to rank 6 every one of the
fourteen groups has one parameter of rank 2, 4 and 6 each, the zonal term
$q = 0$; for the S-type groups see the next paragraph with $\epsilon = (-1)^k$.

#### Tensors up to rank 6

A tensor of rank r decomposes into parts of angular momentum $l \le r$ with
the inversion sign $\epsilon = (-1)^r$ (polar) or $-(-1)^r$ (axial). The
component m of such a part acts under a rotation $C(\phi)$ about z as
$e^{-im\phi}$, under $i$ as $\epsilon$ and under $\sigma_h = i\,C_2$ as
$\epsilon (-1)^m$. Invariance under $C_n$ requires $m \equiv 0 \pmod n$, and
for $r \le 6 < n$ only $m = 0$ remains, which is what the group of all
rotations about z leaves; the twofold axes in the plane and the mirror planes
act on the $m = 0$ components by signs that do not depend on their azimuths.
Hence for every KIND and Jahn symbol (ranks up to 6) the invariant tensors of
8, 8/m, 822, 8mm, 8/mmm and of 12, 12/m, 1222, 12mm, 12/mmm are those of 10,
10/m, 1022, 10mm, 10/mmm (and of $C_\infty$, $C_{\infty h}$, $D_\infty$,
$C_{\infty v}$, $D_{\infty h}$). For $S = \sigma_h C_n$,

$$
S : \ \epsilon\, (-1)^m e^{-2\pi i m/n} = \epsilon\, e^{-i\pi m (n+2)/n}
\quad\Rightarrow\quad
m \equiv 0 \pmod n \ (\epsilon = +1), \qquad m \equiv \tfrac{n}{2} \pmod n \ (\epsilon = -1),
$$

since $(n + 2)/2 = 1 + n/2$ is prime to n. A part with $\epsilon = -1$ thus
needs $|m| \ge n/2$, so $l \ge 4$ (n = 8) or $l \ge 6$ (n = 12). The polar
vector, the piezoelectric tensor (polar, rank 3), the gyration tensor (axial,
rank 2) and [V3] all have $\epsilon = -1$ and $l \le 3$, so -8, -82m, -12 and
-122m have none of them although they lack the inversion, while the axial
vector ($\epsilon = +1$, $m = 0$) survives in -8 and -12. They differ from
8/m, 8/mmm, 12/m and 12/mmm, where the inversion removes every part with
$\epsilon = -1$, first at rank 4 (n = 8: eV4 with $l = 4$, $m = \pm 4$: 2
components in -8, 1 in -82m; [V5] and V5 at rank 5) and at rank 6 (n = 12:
eV6, 2 components in -12 and 1 in -122m). The crystal-field terms of odd rank
follow the same rule: rank 5 of -8 has the terms $q = 4$
(`crystal_field_terms("-8", 5)`: `4c`, `4s`).

#### The names of -8, -82m, -12 and -122m

In the Hermann-Mauguin classification -8 and -82m have the eightfold
rotoinversion axis $\bar 8$ and belong to the octagonal system, with the Laue
classes 8/m and 8/mmm, and -12 and -122m to the dodecagonal one; the header of
`--tensor` shows this system (`-82m (D4d), order 16, octagonal, Laue class
8/mmm`). Their proper rotations are those of $C_4$ and $C_6$ ($D_4$ and
$D_6$ in -82m and -122m), but unlike -10
(= 5/m) they are not a smaller axis with $\sigma_h$ or $i$ added (they contain
neither), so CrystOD names the octagonal point groups 8, -8, 8/m, 822, 8mm,
-82m, 8/mmm and the dodecagonal point groups 12, -12, 12/m, 1222, 12mm, -122m,
12/mmm by the order of the rotation or rotoinversion axis that the symbol
names.

#### How the statements on the n-fold groups were checked

`crystod.pentagonal.self_check()` and `crystod.pentagonal_basis.self_check()`
cover the fourteen groups with the checks of the pentagonal and decagonal
point groups (together with them, 26 groups: about 2 s and 8 s for the
orders 1 to 6 on an Apple M3 Ultra). Testsuite section 02-26 compares whole
outputs of every mode byte for byte, checks the classes, rows, characters,
basis functions, products, shells, spinor levels, J multiplets, Jahn-Teller
modes, multiplets and tensor counts quoted in section 02-26, repeats the
characters, the products, the shells and the double-valued levels with its
own float64 matrices built from `math.cos` and `math.sin` (and the closed
formula of $\chi^{(J)}$), and compares the tensor blocks of the ten groups
with a proper n-fold axis with those of the decagonal point groups. The
character tables of D8h, D4d, S8, D12h, D6d and S12 in Gernot Katzer's online
collection of character tables agree with the output in the class order, the
axes of C2', C2'', sgv and sgd, the row names, B1 and B2, all 724 characters
(the decimals 1.4142 and 1.7320 read as $\sqrt2$ and $\sqrt3$) and the 288
polynomial basis functions up to degree 6 (section 02-26, dropdown
"Comparison with the published tables"); the tables of C8, C8h, D8, C8v, C12,
C12h, D12 and C12v were not compared. International Tables for
Crystallography, Volume A, could not be read, so the Hermann-Mauguin symbols
follow the general rule; no printed double-group table of these groups was
found.

### Axial point groups with a principal axis of order 7 to 18

*Command:* `crystod-group --table --point-group PG` for PG = `7`, `-7`, `-14`, `72`, `7m`, `-7m`, `-14m2`, ..., `18`, `-36`, `18/m`, `1822`, `18mm`, `-362m`, `18/mmm` and `-16`, `-162m`, `-20`, `-202m`, `-24`, `-242m`: [02-27. Axial point groups with a principal axis of order 7 to 18](crystod-group-noncrystallographic.md#02-27-axial-point-groups-with-a-principal-axis-of-order-7-to-18---table---point-group-7--18mmm)

A finite point group with one principal rotation axis of order n and no
other axis of order above 2 is one of seven axial groups: $C_n$, $S_{2n}$,
$C_{nh}$, $D_n$, $C_{nv}$, $D_{nd}$ and $D_{nh}$. CrystOD has had them for
n = 5, 10, 8 and 12 (the 26 groups of the three previous subsections, without
$D_{8d}$, $D_{10d}$, $D_{12d}$ and their cyclic parts $S_{16}$, $S_{20}$,
$S_{24}$). `--table` now prints the character tables of all seven for
n = 7, 9, 11, 13, 14, 15, 16, 17 and 18 and of the six groups $S_{2n}$ and
$D_{nd}$ of n = 8, 10 and 12, 69 groups in all, from the closed formulas
below. The module `crystod/axial_tables.py` (standard library only) holds
every character exactly, as $\cos 2\pi t$ or $2\cos 2\pi t$ with the
rational number t stored as a fraction, and its `self_check()` builds each group from exact $3 \times 3$ matrices and checks
the classes and the orthogonality of the rows in exact arithmetic.

#### The seven groups of an n-fold axis

With the axis along z, $C_n$ the rotation by $2\pi/n$, $C_{2x}$ the twofold
rotation about x and $\sigma_h$ the xy plane (the matrices of the previous
subsection with n general), the groups and their generators are

| group | Hermann-Mauguin (n odd) | Hermann-Mauguin (n even) | generators | order |
|---|---|---|---|---|
| $C_n$ | `n` | `n` | $C_n$ | n |
| $S_{2n}$ | `-n` | `-(2n)` | $S = \sigma_h C_{2n}$ | 2n |
| $C_{nh} = C_n \times \{E, \sigma_h\}$ | `-(2n)` | `n/m` | $C_n$, $\sigma_h$ | 2n |
| $D_n$ | `n2` | `n22` | $C_n$, $C_{2x}$ | 2n |
| $C_{nv}$ | `nm` | `nmm` | $C_n$, $\sigma_y$ | 2n |
| $D_{nd}$ | `-nm` | `-(2n)2m` | $S$, $C_{2x}$ | 4n |
| $D_{nh} = D_n \times \{E, \sigma_h\}$ | `-(2n)m2` | `n/mmm` | $C_n$, $C_{2x}$, $\sigma_h$ | 4n |

$S_{2n}$ is, for every n, the cyclic group of the rotoreflection
$S = \sigma_h C_{2n}$, with

$$
S^m = \begin{cases} C_{2n}^m & m \text{ even} \\ \sigma_h\, C_{2n}^m & m \text{ odd} , \end{cases}
\qquad S^n = \sigma_h C_2 = i \ \ (n \text{ odd}) .
$$

For odd n, $S^n$ is the inversion, so $S_{2n} = C_n \times \{E, i\}$ and
$D_{nd} = D_n \times \{E, i\}$, the groups `-n` and `-nm` with g and u rows
(`-7` = $C_{7i}$). For even n neither $i$ nor $\sigma_h$ is a power of S, and
the rows are named by the powers of S. (The rotoinversion $i\,C_{2n}$
generates $S_{2n}$ only for even n; for odd n it generates $C_{nh}$, as
`-6` = $C_{3h}$.)

#### Class names

With $i = \sigma_h C_2$,

$$
i\, C(\varphi) = \sigma_h\, C(\varphi + \pi) ,
$$

so every improper operation about z is a rotoreflection $\sigma_h C(\varphi)$.
A rotation by $\varphi = 2\pi p/q$ ($p/q$ in lowest terms,
$0 < p/q \le 1/2$) is the class `Cq^p`; a rotoreflection $\sigma_h C(\varphi)$
with $\varphi = 2\pi p/q$ is `Sq^p` for odd p and `Sq^(q-p)` for even p, a
name that holds for $\varphi$ and $-\varphi$; $\sigma_h C(0)$ is `sgh` and
$\sigma_h C(\pi)$ is `i`. In $D_n$ the n twofold axes $C_n^m C_{2x}$ in the
plane form one class C2' for odd n and two classes C2' (the one with x) and
C2'' for even n; a mirror plane is sgv when it contains a C2' direction and
sgd otherwise (in $C_{nv}$, sgv is the class of the plane that contains x).

#### Characters

The rotations about z act on $x \pm iy$ with the phases
$\varepsilon^{\pm m}$, $\varepsilon = e^{2\pi i/n}$, so

$$
\chi_{A}(C_n^m) = 1, \qquad \chi_{B}(C_n^m) = (-1)^m \ \ (n \text{ even}), \qquad
\chi_{E_k}(C_n^m) = 2\cos\frac{2\pi k m}{n}, \quad k = 1, \ldots, \left\lceil \tfrac{n}{2} \right\rceil - 1 .
$$

In $D_n$ and $C_{nv}$ the rows $E_k$ are real irreps of dimension 2, zero on
the twofold axes and mirror planes, and A and B split into $A_1$, $A_2$
($B_1$, $B_2$) by the sign on C2' or sgv. In $C_n$ each $E_k$ is the pair of
complex-conjugate irreps $\varepsilon^{\pm km}$, one row. The groups with
$\{E, i\}$ or $\{E, \sigma_h\}$ as a direct factor have the rows of $C_n$
or $D_n$ twice, with

$$
\chi_{\Gamma_g}(i\, g) = \chi_\Gamma(g), \quad \chi_{\Gamma_u}(i\, g) = -\chi_\Gamma(g); \qquad
\chi_{\Gamma'}(\sigma_h\, g) = \chi_\Gamma(g), \quad \chi_{\Gamma''}(\sigma_h\, g) = -\chi_\Gamma(g) .
$$

In $S_{2n}$ and $D_{nd}$ of even n the rows follow the powers of S:

$$
\chi_{A}(S^m) = 1, \qquad \chi_{B}(S^m) = (-1)^m, \qquad
\chi_{E_k}(S^m) = 2\cos\frac{\pi k m}{n}, \quad k = 1, \ldots, n - 1 .
$$

Every printed value is therefore an integer or a value
$\pm 2\cos(2\pi k/M)$, and it is real: in $C_n$, $S_{2n}$ and $C_{nh}$ a
column holds a class together with the class of the inverses and a pair row
the sum $\varepsilon^{km} + \varepsilon^{-km}$ of the two complex-conjugate
characters.

#### The symbols ck

CrystOD writes a character as an integer, with the spellings it already uses
for the values that have one,

$$
2\cos\frac{\pi}{5} = \tau, \quad 2\cos\frac{2\pi}{5} = \tau - 1, \quad
2\cos\frac{\pi}{4} = \sqrt 2, \quad 2\cos\frac{\pi}{6} = \sqrt 3 , \qquad
\tau = \frac{1 + \sqrt 5}{2},
$$

and otherwise as $\pm c_k$ with

$$
c_k = 2\cos\frac{2\pi k}{M}, \qquad
1 \le k \le \tfrac{M-1}{2} \ (M \text{ odd}), \qquad 1 \le k < \tfrac{M}{4} \ (M \text{ even}),
$$

where M is the smallest positive integer for which every value of the table
that needs a symbol is one of the $\pm c_k$. Because
$2\cos(\pi - \theta) = -2\cos\theta$, the values $2\cos(2\pi k/n)$ of an even
n with n/2 odd are $\pm c_k$ of $M = n/2$: the tables of 14 use $c_1, c_2,
c_3$ of $M = 7$ ($2\cos(\pi/7) = -c_3$) and those of 18 the symbols of
$M = 9$. The S-type groups of even n need $M = 2n$ (`-16`:
$c_1 = 2\cos(\pi/8)$, $c_3 = 2\cos(3\pi/8)$, and $c_2 = \sqrt 2$ keeps its
spelling). The legend under a table lists the symbols that occur with their
values to five decimals; integers are never written as symbols, so the indices
may have gaps ($2\cos(2\pi \cdot 3/9) = -1$: 18/mmm has $c_1$, $c_2$, $c_4$).

The exactness has a visible structure. The row $E_k$ on $C_n^m$ is
$c_{km \bmod n}$ folded into the range of k, so the rows of one group are
permutations of the same symbols: in 72 the row E2 has $c_2, c_4 = c_3,
c_6 = c_1$ on $C_7, C_7^2, C_7^3$, and

$$
c_1 + c_2 + c_3 = 2\sum_{k=1}^{3} \cos\frac{2\pi k}{7} = -1
$$

is the orthogonality of E1 to A1. The number $2\cos(2\pi/M)$ has the degree
$\varphi(M)/2$ over the rationals ($\varphi$ is Euler's function), and by
Gauss's theorem on the regular polygons it can be written with nested square
roots only when that degree is a power of 2. For M = 7, 9, 11 and 13 (the
groups of n = 7, 9, 11, 13, 14 and 18) the degrees 3, 3, 5 and 6 are not, so
these tables cannot be written with square roots at all; for M = 15, 16, 17
(degrees 4, 4, 8) nested square roots exist but are long. CrystOD prints the
symbols in every case and keeps the square roots for $\sqrt 2$, $\sqrt 3$
and $\tau$.

#### Products, shells and double groups

*Command:* `crystod-group --product`, `--jahn-teller`, `--decompose`, `--ligand-field ORB [--spinor]` and `--table --spinor` with the same PG: [02-37](crystod-group-noncrystallographic.md#02-37-character-modes-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---product---jahn-teller---decompose---ligand-field---table---spinor)

The other character modes use the same numbers. From
$2\cos a \cdot 2\cos b = 2\cos(a + b) + 2\cos(a - b)$ the product of two
two-dimensional rows of $D_n$ is

$$
E_a \otimes E_b = E_{a+b} \oplus E_{|a-b|} ,
$$

an index k above n/2 read as n - k, $E_0$ as $A_1 \oplus A_2$ and $E_{n/2}$
(n even) as $B_1 \oplus B_2$; in 72, $E_1 \otimes E_2 = E_1 \oplus E_3$
and $E_3 \otimes E_3 = A_1 \oplus A_2 \oplus E_1$. A shell l has on a rotation
by $\theta$ the character
$\chi_l(\theta) = 1 + 2\cos\theta + \dots + 2\cos l\theta$, a sum of the
same symbols, and on $\sigma_h C(\varphi) = i\,C(\varphi + \pi)$ the value
$(-1)^l \chi_l(\varphi + \pi)$. In the double group the spin feels only the
proper part $\det(g)\,g$ of an operation; a double-valued row $E_j$ (j a
half-integer) has on the lift of a rotation by $\theta$ about z

$$
\chi_{E_j} = 2\cos j\theta , \qquad -\pi < \theta \le \pi \ \text{for the column } X,
\qquad \chi_{E_j}(-X) = -\chi_{E_j}(X) ,
$$

and 0 where the proper part is a rotation by $\pi$. Its values need the half
angles and so their own modulus M (M = 28 for the double group of -14m2,
$c_1 = 2\cos(\pi/14)$). Which rows occur in each of the seven kinds of group
follows from the rotation group that the proper parts form, $C_n$, $D_n$,
$C_{2n}$ or $D_{2n}$, with g and u when the group has the inversion; the
table of the rows and the derivation are in
[02-37-B](crystod-group-noncrystallographic.md#02-37-b-double-groups---table---spinor).

#### Subgroups: correlations and cosets

*Command:* `crystod-group --correlate --point-group PG --subgroup H [--spinor]` and `--coset --point-group PG --subgroup H` with the same PG: [02-38](crystod-group-noncrystallographic.md#02-38-correlations-and-cosets-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---correlate---coset)

A subgroup H whose principal axis has the order n' = n/d holds
$C_{n'} = C_n^d$, on which the row $E_k$ of G has
$2\cos(2\pi k d m / n) = 2\cos(2\pi k m / n')$: k is folded modulo n' into
the row $E_{k'}$ of H, $k' \equiv \pm k \pmod{n'}$, and $k' = 0$ or $n'/2$
gives two one-dimensional rows (18/mmm to 6/mmm: $E_3 \to B_1 \oplus B_2$,
$E_6 \to A_1 \oplus A_2$). The double-valued rows $E_j$ fold in the same way.
Which class of in-plane axes or mirrors of G a subgroup holds decides its
one-dimensional rows, and a subgroup type can occur in up to four
inequivalent orientations (mm2 in 16/mmm); the derivations, the orientation labels and the
rule for the number of orientations are in
[02-38-A](crystod-group-noncrystallographic.md#02-38-a-orientation-labels) and
[02-38-B](crystod-group-noncrystallographic.md#02-38-b-why-the-rows-split-the-restriction-of-2cos2-pi-k-m--n).

#### Property tensors and terms

*Command:* `crystod-group --tensor KIND --point-group PG` and `--multiplet CONFIG --point-group PG [--orbital s|p|d|f]` with the same PG: [02-39](crystod-group-noncrystallographic.md#02-39-property-tensors-and-multi-electron-terms-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---tensor---multiplet)

In the circular basis $e_\pm = x \pm i y$, $e_0 = z$ a component of a
rank-r tensor carries the azimuthal number $m$, the number of $e_+$ minus
the number of $e_-$ indices, with $|m| \le r$. The rotation $C_n$
multiplies it by $e^{2\pi i m / n}$, so it survives only if
$m \equiv 0 \pmod n$; for $r \le 6 < 7 \le n$ only $m = 0$ is left,
the condition of the full rotation group about z. Every tensor of rank at
most 6 of one of these groups therefore has the form of its cylindrical
limit group: $C_\infty$ for $C_n$, $C_{\infty h}$ for $C_{nh}$ and
$S_{2n}$, $D_\infty$ for $D_n$, $C_{\infty v}$ for $C_{nv}$ and
$D_{\infty h}$ for $D_{nh}$ and $D_{nd}$ (the generator
$S = \sigma_h C_{2n}$ of an $S_{2n}$ axis leaves a component with azimuthal
number $m$ and parity $p = \pm 1$ under $\sigma_h$ invariant if and only if
$m \equiv 0 \pmod{2n}$ with $p = +1$ or $m \equiv n \pmod{2n}$ with
$p = -1$; for $|m| \le 6 < n$ this leaves $m = 0$ with $p = +1$, the
condition of $C_{\infty h}$). The terms of a configuration come from
the exterior powers of the shell representation R:

$$
\chi_{\Lambda^2 R}(g) = \tfrac{1}{2}\left[\chi_R(g)^2 - \chi_R(g^2)\right] ,
$$

and the multiplicity of a spin S in $\Gamma$ is that of $M_S = S$ minus that
of $M_S = S + 1$; the derivations, the counts and the checks are in
[02-39-A](crystod-group-noncrystallographic.md#02-39-a-why-every-form-is-that-of-a-cylindrical-limit-group) and
[02-39-C](crystod-group-noncrystallographic.md#02-39-c-terms-from-the-exterior-powers).

#### Basis functions

*Command:* `crystod-group --generate-basis [--order N ...] --point-group PG` and `--basis FUNC [FUNC ...] --point-group PG` with the same PG: [02-40](crystod-group-noncrystallographic.md#02-40-basis-functions-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---basis---generate-basis)

With $w = x + iy$ the polynomials
$(x^2+y^2)^b z^c\,\mathrm{Re}\,w^k$ and $(x^2+y^2)^b z^c\,\mathrm{Im}\,w^k$
have integer coefficients and are a basis of the polynomials of degree
$k + 2b + c$. Every operation of these groups multiplies $w^k$ by a phase,
maps $w$ to $\bar w$, or changes the sign of z, so each of them, or each
pair (Re, Im) of the same k, b and c, lies in one row: the row follows from
$k \bmod n$ (from $(k + nc) \bmod 2n$ in $S_{2n}$ and $D_{nd}$ of even n),
the parity of c (and that of $k + c$ in $S_{2n}$ and $D_{nd}$ of odd n,
which contain the inversion) and the type Re or Im. The last row to appear in a group has
the degree $n + 1$ at most, 19 for A1u of 18/mmm and A2 of -362m, and the
character of the polynomials of degree d on an operation with the
eigenvalues $e^{\pm i\theta}$ and $s$ is

$$
\chi_d = \sum_{m=0}^{d} s^{\,d-m}\left(\left\lfloor\frac{d-m}{2}\right\rfloor + 1\right) T_m ,
\qquad T_0 = 1,\quad T_m = 2\cos m\theta ;
$$

the row rule, the first occurrences, a worked example and the closed
spaces of `--basis` are in
[02-40-A](crystod-group-noncrystallographic.md#02-40-a-the-functions-and-the-row-of-a-function) to
[02-40-D](crystod-group-noncrystallographic.md#02-40-d-closed-spaces---basis-and-rational-coefficients).

#### How the statements were checked

`crystod.axial_tables.self_check()` (about 2 s on an Apple M3 Ultra) builds
every one of the 69 groups and the 26 axial groups of the previous
subsections from exact $3 \times 3$ matrices with entries in
$\mathbb{Z}[\tfrac12][x]/(x^{2n} + 1)$, and checks for each printed column
that it is one conjugacy class (a class with its inverse in a cyclic group)
with the printed size and the printed name, that the class sizes add up to
the order, that the rows are orthonormal with the weights of the pair rows,
that the squared dimensions add up to the order and that the number of rows
(a pair counted twice) equals the number of classes. From the same rules the
module regenerates the 26 tables of the engine of the previous subsections,
and testsuite section 02-27 compares them with `--table` byte for byte. The
formulas above were checked against the printed tables of the 69 groups in
float64 (11218 entries of the rotation and rotoreflection columns, no
difference above $10^{-9}$; every legend value against
$2\cos(2\pi k/M)$). No printed table of these groups was compared: the
groups with n = 7, 9, 11, 13 ... appear in few published collections, and
none was read for this section.

### Isotropy subgroups and invariants of the point groups with a fivefold axis (`crystod-group --isotropy`)

*Command:* `crystod-group --isotropy --point-group PG --irrep IR [--invariants [--degree N]]` for PG = `235`, `m-3-5`, `5`, `-5`, `52`, `5m`, `-5m`, `-10`, `-10m2`, `10`, `10/m`, `1022`, `10mm`, `10/mmm`: [02-12. Isotropy subgroups of the point groups with a fivefold axis](crystod-group-noncrystallographic.md#02-12-isotropy-subgroups-of-the-point-groups-with-a-fivefold-axis---isotropy)

An order parameter of one irrep $\Gamma$ of a point group $G$ is a vector
$\boldsymbol\eta = \sum_i \eta_i f_i$ on the partner functions $f_1, \dots,
f_d$ of $\Gamma$, which transform as $P_g f_j = \sum_i f_i D_{ij}(g)$ with
$(P_g f)(\mathbf r) = f(g^{-1}\mathbf r)$; the components transform as
$\boldsymbol\eta \mapsto D(g)\boldsymbol\eta$.

#### Fixed spaces and the isotropy condition

The **fixed space** of a subgroup $H \subseteq G$ is

$$
\mathrm{Fix}(H) = \{\boldsymbol\eta : D(h)\boldsymbol\eta = \boldsymbol\eta
\ \text{for all}\ h \in H\} = \bigcap_{h \in H} \ker\bigl(D(h) - 1\bigr),
$$

and its dimension is the multiplicity of the identity irrep of $H$ in the
restriction of $\Gamma$:

$$
\dim \mathrm{Fix}(H) = \frac{1}{|H|} \sum_{h \in H} \chi_\Gamma(h) .
$$

The stabiliser $G_{\boldsymbol\eta} = \{g : D(g)\boldsymbol\eta =
\boldsymbol\eta\}$ of a direction is its **isotropy subgroup**. $H$ is the
isotropy subgroup of the general vector of its fixed space exactly when

$$
\mathrm{Fix}(H) \neq 0 \quad\text{and}\quad
\dim \mathrm{Fix}(K) < \dim \mathrm{Fix}(H)\ \text{for every subgroup}\ K \supsetneq H ,
$$

since a larger group with the same fixed space would fix the same vectors.
The directions of one conjugacy class of isotropy subgroups are equivalent
under $G$: the orbit of a general vector of $\mathrm{Fix}(H)$ has $|G|/|H|$
members, the number of domains (the `index` column). The isotropy subgroup of
a general vector of the whole space is the kernel $\{g : D(g) = 1\}$, the last
row of every table.

`--isotropy` runs over every subgroup of $G$ (found from the elements and
grouped into conjugacy classes, as for `--correlate`), computes the fixed
spaces exactly in $\mathbb Q(\sqrt 5)$ (in $\mathbb Q(\sqrt 5,
\sqrt{2+\tau})$ for the matrices of the pentagonal and decagonal point groups), keeps the
subgroups that satisfy the condition above and checks the dimension
formula and that the stabiliser of the printed direction, with generic values
of the parameters, is exactly the printed subgroup.

#### The chain of the Hg row of I_h

For $\Gamma = H_g$ of $I_h$ (the quadrupoles, $d = 5$) the characters on the
classes E, C5, C5^2, C3, C2 are $5, 0, 0, -1, 1$, and $H_g$ is even under the
inversion, so a subgroup $R \times \{E, i\}$ has the fixed space of its
rotation part $R$. With the elements of $R$:

$$
\dim\mathrm{Fix}(D_{5d}) = \tfrac{1}{10}\,(5 + 4\cdot 0 + 5\cdot 1) = 1, \qquad
\dim\mathrm{Fix}(D_{3d}) = \tfrac{1}{6}\,(5 + 2\cdot(-1) + 3\cdot 1) = 1 ,
$$

$\dim\mathrm{Fix}(D_{2h}) = \tfrac14(5 + 3) = 2$, $\dim
\mathrm{Fix}(C_{2h}) = \tfrac12(5 + 1) = 3$ and $\dim\mathrm{Fix}(C_i) = 5$,
and the isotropy subgroups are

$$
\bar 5 m\ (6) \;,\quad \bar 3 m\ (10) \;,\quad mmm\ (15) \;,\quad 2/m\ (30) \;,\quad \bar 1\ (60)
$$

(the index in parentheses). The two one-parameter directions are the
quadrupoles along a fivefold and along a threefold axis: the minima of the
$H \otimes h$ Jahn-Teller surface of C60 have one of these two symmetries,
and they are also two of the phases of the frozen phason strain of an
icosahedral quasicrystal, whose $G_g$ part gives $m\bar 3$ (5), $\bar 3 m$
(10), $\bar 3$ (20), $2/m$ (30) and $\bar 1$ (60).

#### The Molien function and the invariants

The free energy is a polynomial $F(\boldsymbol\eta)$ with
$F(D(g)\boldsymbol\eta) = F(\boldsymbol\eta)$ for every $g$. The number of
independent invariants of degree $n$ is the coefficient $c_n$ of the
**Molien function**

$$
M(t) = \frac{1}{|G|} \sum_{g \in G} \frac{1}{\det\bigl(1 - t\,D(g)\bigr)}
     = \sum_{n \ge 0} c_n t^n ,
$$

which `--isotropy` evaluates exactly from the characters of the powers of
every element: with $p_k(g) = \chi_\Gamma(g^k)$ the complete homogeneous
symmetric functions of the eigenvalues follow from Newton's identities,

$$
h_0 = 1, \qquad h_n(g) = \frac{1}{n} \sum_{k=1}^{n} p_k(g)\, h_{n-k}(g), \qquad
c_n = \frac{1}{|G|} \sum_g h_n(g) .
$$

The invariants themselves are the exact null space of $P_s - 1$ on the
monomials of degree $n$ for the generators $s$ of $G$ (first restricted to
the monomials fixed by the elements with a diagonal $D(g)$); its dimension
must be $c_n$. For $T_{1u}$ of $I_h$, $M(t) = 1/[(1-t^2)(1-t^6)(1-t^{10})]$,
so $c_2 = 1$, $c_4 = 1$ (the square of $Q_1^2 + Q_2^2 + Q_3^2$) and $c_6 = 2$:
one new invariant at degree 6, the first anisotropic term. A cubic invariant
($c_3 > 0$, e.g. two of them for $H_g$) forbids a continuous transition
(the **Landau condition**); a point group has no lattice, so there is no
Lifshitz condition.

#### Isotropy subgroups of the 32 crystallographic point groups

*Command:* `crystod-group --isotropy --point-group PG --irrep IR` for the 32 crystallographic point groups: [02-11. Isotropy subgroups of the crystallographic point groups](crystod-group.md#02-11-isotropy-subgroups-of-the-crystallographic-point-groups---isotropy)

For a crystallographic point group $P$ the command does not enumerate the
subgroups itself. It takes the rows of the space-group mode (`--parent`,
section 02-03) for the reference space group of the Bethe notation, the
symmorphic group $G = T \rtimes P$ with a primitive lattice $T$ and the
setting of `--table` (Pm-3m for m-3m), and the Gamma-point irrep with the
Bethe label of the row. A Gamma-point irrep is trivial on the translations,

$$
D(\{R|\mathbf t\}) = D(R) \qquad (R \in P,\ \mathbf t \in T),
$$

so an operation $\{R|\mathbf t\}$ fixes $\boldsymbol\eta$ exactly when $R$
does, and the isotropy subgroup of a direction is

$$
G_{\boldsymbol\eta} = T \rtimes P_{\boldsymbol\eta}, \qquad
P_{\boldsymbol\eta} = \{R \in P : D(R)\,\boldsymbol\eta = \boldsymbol\eta\} .
$$

The fixed spaces of $T \rtimes H$ and of $H$ are the same, so the condition
for an isotropy subgroup above holds for one exactly when it holds for the
other. Conjugation by $\{S|\mathbf u\} \in G$ sends $T \rtimes H$ to
$T \rtimes SHS^{-1}$, so the conjugacy classes of isotropy subgroups of $G$
and of $P$ correspond one to one, with

$$
[G : G_{\boldsymbol\eta}] = [P : P_{\boldsymbol\eta}] = \frac{|P|}{|P_{\boldsymbol\eta}|} ,
$$

and $G_{\boldsymbol\eta}$ keeps every translation of $T$, so its size (the
ratio of the primitive cells) is 1. The `subgroup` column of the table is
the point group $P_{\boldsymbol\eta}$; the space-group type of
$G_{\boldsymbol\eta}$ in the last column adds how $P_{\boldsymbol\eta}$ lies
with respect to the lattice: the mirror of a coordinate plane and a diagonal
mirror of m-3m are both of type $m$, but give Pm and Cm.

### Isotropy subgroups and invariants of the axial point groups with a principal axis of order 7 to 18 (`crystod-group --isotropy`)

*Command:* `crystod-group --isotropy --point-group PG --irrep IR [--invariants [--degree N]]` for the octagonal and dodecagonal point groups `8`, ..., `12/mmm` and the 69 axial point groups `7`, ..., `18/mmm`, `-16`, `-162m`, `-20`, `-202m`, `-24`, `-242m`: [02-29. Isotropy subgroups of the axial point groups with a principal axis of order 7 to 18](crystod-group-noncrystallographic.md#02-29-isotropy-subgroups-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---isotropy)

The fixed spaces, the condition for an isotropy subgroup and the Molien
function of the previous subsection hold unchanged. For an axial group
everything reduces to the action of the group on one plane by angles that
are rational multiples of $\pi$, so the module `crystod/axial_isotropy.py`
needs no enumeration of subgroups: it works with the elements of the model
of the character tables of the axial point groups (previous subsections),
with integers and fractions only.

#### The plane of $w^j z^p$

An element is the triple $g = (a, f, e)$ with $a$ modulo $N = 2n$,
$f \in \{0, 1\}$ and $e = \pm 1$,

$$
g = \begin{pmatrix} R(\alpha)\,F^f & 0 \\ 0 & e \end{pmatrix}, \qquad
\alpha = \frac{2\pi a}{N}, \qquad
R(\alpha) = \begin{pmatrix} \cos\alpha & -\sin\alpha \\ \sin\alpha & \cos\alpha \end{pmatrix},
\qquad F = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix} :
$$

$(a, 0, 1)$ is the rotation by $\alpha$ about z, $(a, 0, -1)$ the
rotoreflection $\sigma_h C(\alpha)$, $(a, 1, -1)$ the twofold axis in the xy
plane at the azimuth $\alpha/2$ and $(a, 1, 1)$ the vertical mirror that
contains this direction. With $w = x + iy$ the monomials

$$
u = w^j z^p \qquad (j \ge 0,\ p \in \{0, 1\})
$$

span real planes $\{\mathrm{Re}\,u, \mathrm{Im}\,u\}$. A function of such a
plane is

$$
h = c_1\,\mathrm{Re}\,u + c_2\,\mathrm{Im}\,u = \mathrm{Re}\,(\bar c\,u),
\qquad c = c_1 + i c_2 .
$$

For $f = 0$ the inverse $g^{-1}$ sends $w \mapsto e^{-i\alpha} w$ and
$z \mapsto e z$, so $u(g^{-1}\mathbf r) = e^p e^{-ij\alpha}\, u(\mathbf r)$;
for $f = 1$, $g^{-1} = F R(-\alpha)$ sends $w \mapsto e^{i\alpha}\bar w$, so
$u(g^{-1}\mathbf r) = e^p e^{ij\alpha}\, \overline{u(\mathbf r)}$. With
$(P_g h)(\mathbf r) = h(g^{-1}\mathbf r)$ and $\mathrm{Re}\,(c\,\bar u) =
\mathrm{Re}\,(\bar c\, u)$ the coefficient $c$ transforms as

$$
f = 0:\ \ c \mapsto e^{i\theta(g)}\, c , \qquad
f = 1:\ \ c \mapsto e^{i\theta(g)}\, \bar c , \qquad
\theta(g) = j\alpha + \pi\,[\,p = 1 \text{ and } e = -1\,] ,
$$

a rotation of the plane by $\theta(g)$ for $f = 0$, and for $f = 1$ the
reflection in the line at the angle

$$
\varphi(g) = \tfrac12\,\theta(g) \pmod \pi .
$$

Every angle is a rational multiple of $\pi$ and is held exactly as a
fraction of a turn. When some element with $f = 0$ (a rotation or a
rotoreflection) has $e^{i\theta} \neq \pm 1$, the plane is a real
two-dimensional irrep with the character $2\cos\theta(g)$ for $f = 0$ and 0
for $f = 1$. Otherwise $\mathrm{Re}\,u$ and $\mathrm{Im}\,u$ carry two
one-dimensional representations, with the characters $\cos\theta(g)$ and
$(-1)^f\cos\theta(g)$.

#### The order parameter

The order parameter of an irrep is the pair $(j, p)$ of the lowest degree
$j + p$ whose character is the row of the table (factors $x^2 + y^2$ and
$z^2$ are invariant and only raise the degree), within one degree the
smaller $j$ first and $\mathrm{Re}\,u$ before $\mathrm{Im}\,u$, as
`--generate-basis` lists them. The functions are divided by their contents,

$$
f_1 = \frac{\mathrm{Re}\,u}{k_1}, \qquad f_2 = \frac{\mathrm{Im}\,u}{k_2},
\qquad k_1 = 1, \qquad k_2 = 2^{v_2(j)} ,
$$

since $\mathrm{Re}\,w^j$ contains $x^j$ with the coefficient 1, and the
coefficients of $\mathrm{Im}\,w^j$ ($j \ge 1$), the binomial coefficients
$\binom{j}{1}, \binom{j}{3}, \dots$ with odd lower index (up to sign), have
the greatest common divisor $2^{v_2(j)}$ ($v_2$ = the exponent of 2 in $j$).
Proof: $\binom{j}{1} = j$ and $\sum_{k\ \text{odd}} \binom{j}{k} = 2^{j-1}$,
so the divisor divides $\gcd(j, 2^{j-1}) = 2^{v_2(j)}$; and for odd $k$ the
identity $k\binom{j}{k} = j\binom{j-1}{k-1}$ shows that $2^{v_2(j)}$ divides
$\binom{j}{k}$. With $\boldsymbol\eta = Q_1 f_1 + Q_2 f_2$ the
printed components give

$$
\zeta = \frac{Q_1}{k_1} + i\,\frac{Q_2}{k_2}
$$

as the coefficient $c$ above. Two candidates of the same lowest degree occur
in 32 rows of the 95 axial groups: $\mathrm{Re}$ and $\mathrm{Im}$ of
$w^{n/2}$ (or $w^{n/2}z$) for the B rows of $C_n$ and $C_{nh}$ of even n,
and $(j, p) = (k, 1)$ against $(k + 1, 0)$ for the row $E_k$ of $S_{2n}$ and
$D_{nd}$ of odd n with $k = (n - 1)/2$ (E3g of -7: $z\,w^3$ and $w^4$).

#### Kernel, image and the isotropy subgroups

Let $K$ be the kernel of the irrep and $Z$ the elements with $f = 0$. A
one-dimensional irrep has the single isotropy subgroup $K$ (index 1 for the
identity irrep, 2 otherwise). For a two-dimensional irrep the image of $Z$
is the group $C_{m'}$ of the rotations of the plane by multiples of
$2\pi/m'$, with

$$
m' = \frac{|Z|}{|K|} \ \ge 3
$$

($K \subseteq Z$, since an element with $f = 1$ acts as a reflection; $m' \le
2$ would mean that every element with $f = 0$ acts by $e^{i\theta} = \pm 1$,
and then (see "The plane of $w^j z^p$" above) $\mathrm{Re}\,u$ and $\mathrm{Im}\,u$
carry two one-dimensional representations instead of a two-dimensional
irrep). The image of $G$
is $C_{m'}$ for $C_n$, $S_{2n}$, $C_{nh}$ and the dihedral group $D_{m'}$
for $D_n$, $C_{nv}$, $D_{nd}$, $D_{nh}$.

- **Cyclic image.** A rotation other than the identity fixes no vector of the
  plane, so every direction has the isotropy subgroup $K$: one row
  `(a,b)` with the index $|G|/|K| = m'$.
- **Dihedral image.** Every element with $f = 1$ fixes the line at
  $\varphi(g)$. Each of the kinds $D_n$, $D_{nd}$, $D_{nh}$ contains the
  twofold axis along x, $(0, 1, -1)$, and $C_{nv}$ the mirror
  $y \to -y$, $(0, 1, 1)$; their line is at $\varphi_0 = 0$ or $\pi/2$
  ($\theta = \pi$ exactly when $p = 1$ and $e = -1$). Composing with the
  rotations by $2\pi l/m'$ gives all the lines,

  $$
  \varphi_l = \varphi_0 + \frac{l\pi}{m'} \pmod \pi, \qquad l = 0, \dots, m' - 1 .
  $$

  A rotation by $2\pi/m'$ sends $\varphi_l$ to $\varphi_{l+2}$ and the
  reflection in $\varphi_q$ sends $\varphi_l$ to $\varphi_{2q-l}$, so the
  lines form one class under the image when $m'$ is odd and two classes,
  $l$ even and $l$ odd, when $m'$ is even. A vector on the line $\varphi_l$
  is fixed by $K$ and by the coset $gK$ of the elements whose line it is, and by nothing
  else (a rotation of the image fixes no vector); a general vector is fixed
  by $K$ only:

  $$
  H_l = K \cup gK, \quad |H_l| = 2|K|, \quad [G : H_l] = m' , \qquad
  [G : K] = 2m' ,
  $$

  $$
  \dim \mathrm{Fix}(H_l) = \frac{1}{2|K|}\Bigl(\,|K|\cdot 2 + |K|\cdot 0\Bigr) = 1 ,
  \qquad \dim \mathrm{Fix}(K) = 2 .
  $$

  Both satisfy the condition for an isotropy subgroup, and they are all:
  one or two rows of index $m'$ and the general row `(a,b)` of index $2m'$.

#### Which directions are rational

The line at the angle $\varphi$ has the components
$(k_1\cos\varphi,\ k_2\sin\varphi)$ on the printed basis, so its direction is
rational exactly when $\varphi = \pi/2$ or $\tan\varphi$ is rational. For an
angle that is a rational multiple of $\pi$ the only rational values of
$\tan\varphi$ are 0 and $\pm 1$ (a theorem of the Niven type), so the
rational lines are those at $0$, $\pi/4$, $\pi/2$ and $3\pi/4$. When $m'$ is
odd the single class holds $\varphi_0$ and prints `(a,0)` or `(0,a)`. When
$m'$ is even, $\varphi_0 \in \{0, \pi/2\}$ is itself a multiple of $\pi/m'$,
so the lines are the absolute angles $\varphi = k\pi/m'$,
$k = 0, \dots, m' - 1$, counted from x, and the two classes are $k$ even and
$k$ odd. In the table $k$ has this meaning: the class of $\varphi_0$ is that
of $k$ even, except for $\varphi_0 = \pi/2$ with $m' \equiv 2 \pmod 4$
($k = m'/2$ odd). $k\pi/m' = \pi/2$, $\pi/4$, $3\pi/4$ requires
$k = m'/2$, $m'/4$, $3m'/4$:

| $m'$ | class of $k$ even | class of $k$ odd |
|---|---|---|
| $\equiv 2 \pmod 4$ | $0$ | $\pi/2$ |
| $\equiv 4 \pmod 8$ | $0$, $\pi/2$ | $\pi/4$, $3\pi/4$ |
| $\equiv 0 \pmod 8$ | $0$, $\pi/4$, $\pi/2$, $3\pi/4$ | none |

The printed direction of a class is its simplest member, by the key of the
fivefold groups (fewest nonzero components, then the smallest integers, the
fewest negative signs, then the order of the strings): a class that holds
both axes ($m' \equiv 0 \pmod 4$) prints `(0,a)`, and a class with the lines
at $\pi/4$ and $3\pi/4$ prints $(1, k_2/k_1)$, as `(a,a)` or `(a,2a)`. A
class without a rational line (the odd class for $m' \equiv 0 \pmod 8$) is
printed by its member at the smallest positive angle, $\varphi = \pi/m'$:

$$
(k_1\cos\tfrac{\pi}{m'},\ k_2\sin\tfrac{\pi}{m'}) \ \propto\
\Bigl(1,\ r\tan\frac{\pi}{m'}\Bigr), \qquad r = \frac{k_2}{k_1} ,
$$

written `(a,<r>tan(pi/<m'>) a)` with `<r>` left out when $r = 1$. In the
groups of CrystOD this happens for $m' = 8, 16, 24, 32$, with

$$
\tan\frac{\pi}{8} = \sqrt 2 - 1 = 0.41421, \quad
\tan\frac{\pi}{16} = \sqrt{4 + 2\sqrt 2} - \sqrt 2 - 1 = 0.19891, \quad
\tan\frac{\pi}{24} = \sqrt 6 - \sqrt 3 + \sqrt 2 - 2 = 0.13165 ,
$$

and $\tan(\pi/32) = 0.09849$. E1 of 8mm ($k_1 = k_2 = 1$, $m' = 8$): the
class of the planes sgv holds the lines at 0, 45, 90 and 135 degrees and
prints `E1(0,a)`, the class of the planes sgd holds 22.5, 67.5, 112.5 and
157.5 degrees and prints `E1(a,tan(pi/8) a)`.

When $m'$ is even, the two rows of index $m'$ are ordered by the subgroup
that contains twofold axes in the xy plane, $(a, 1, -1)$, first, and when
both or neither do, by the class of $\varphi_0$ (the line of the axis along x,
or of the mirror $y \to -y$ in $C_{nv}$) first. The subgroup of a row is
named from its triples: $r$ = the number of rotations $(a, 0, 1)$ in it
gives $C_r$; with rotoreflections $(a, 0, -1)$ it is $C_{rh}$ when it
contains $\sigma_h = (0, 0, -1)$ and $S_{2r}$ otherwise; with twofold axes
$(a, 1, -1)$ only it is $D_r$, with vertical mirrors $(a, 1, 1)$ only
$C_{rv}$; with all four kinds of elements $D_{rh}$ when it contains
$\sigma_h$ and $D_{rd}$ otherwise. The symbols are `1`, `-1`, `m`, `2`, `m`,
`2/m`, `mm2` ($C_1$, $S_2$, $C_{1h}$, $D_1$, $C_{1v}$, $D_{1d}$, $D_{1h}$)
for $r = 1$, `2`, `-4`, `2/m`, `222`, `mm2`, `-42m`, `mmm` for $r = 2$ and
the Hermann-Mauguin symbols of the axial groups for $r \ge 3$. So `2` and
`m` name subgroups of different orientations ($C_2$ about z or $D_1$, a
twofold axis in the plane; $C_{1h} = \{E, \sigma_h\}$ or $C_{1v}$, a vertical
mirror), which the printed direction tells apart.

#### Invariants and the Landau condition

A rotation of the image multiplies $\zeta^s\bar\zeta^t$ by $e^{i(s-t)\theta}$,
and a reflection $\zeta \mapsto e^{2i\varphi}\bar\zeta$ sends it to
$e^{2i(s-t)\varphi}\,\bar\zeta^s\zeta^t$. So the invariants of degree $d$ are
spanned by the real and imaginary parts of $\zeta^s\bar\zeta^t$ with
$s + t = d$, $s \ge t$ and $s - t$ a multiple of $m'$, restricted by the
reflections in the dihedral case. Since
$\zeta^s\bar\zeta^t = |\zeta|^{2t}\zeta^{s-t}$, the invariant polynomials are
the polynomials in

$$
|\zeta|^2 = \frac{Q_1^2}{k_1^2} + \frac{Q_2^2}{k_2^2}, \qquad
\mathrm{Re}\,\zeta^{m'}, \qquad \mathrm{Im}\,\zeta^{m'} ,
$$

all three for a cyclic image, and for a dihedral image $|\zeta|^2$ and the
one of $\mathrm{Re}\,\zeta^{m'}$, $\mathrm{Im}\,\zeta^{m'}$ that the
reflection in $\varphi_0$ keeps ($\mathrm{Re}\,\zeta^{m'}$ unless $m'$ is odd
and $\varphi_0 = \pi/2$). The Molien functions are

$$
M_{C_{m'}}(t) = \frac{1 + t^{m'}}{(1 - t^2)(1 - t^{m'})}, \qquad
M_{D_{m'}}(t) = \frac{1}{(1 - t^2)(1 - t^{m'})} ,
$$

so the first invariant that feels the axis has the degree $m'$ (for E1 of
72, $m' = 7$, beyond the largest `--degree` 6). A one-dimensional irrep has
$Q_1^d$ for every even $d$, and for every $d$ when it is the identity irrep.
The command does not use these formulas: it counts the invariants from the
Molien series summed exactly over the eigenvalue angles of all elements, and
checks every printed polynomial against the generators in exact arithmetic.

A cubic invariant needs $s - t \in \{1, 3\}$ divisible by $m' \ge 3$, so the
**Landau condition** is violated exactly when $m' = 3$ (and for the identity
irrep). In 12mm, the rotation by 30 degrees turns $w^4$ by 120 degrees:
E4 has $m' = 3$, $k_2 = 4$, $\zeta = Q_1 + iQ_2/4$ and

$$
|\zeta|^2 = Q_1^2 + \tfrac{1}{16}Q_2^2, \qquad
\mathrm{Re}\,\zeta^3 = Q_1^3 - \tfrac{3}{16}\,Q_1 Q_2^2 ,
$$

the two invariants `I2_1` and `I3_1` that `--invariants` prints. A cyclic
image $C_3$ (E4 of 12) has the two cubic invariants $\mathrm{Re}\,\zeta^3$
and $\mathrm{Im}\,\zeta^3$. For $m' = 4$ (E2 of 8mm, $\zeta = Q_1 + iQ_2/2$)
the new quartic invariant is
$|\zeta|^4 - \mathrm{Re}\,\zeta^4 = 2\,Q_1^2 Q_2^2$, printed as
`I4_1 = Q1^2*Q2^2`.

The formulas of this subsection were checked against the command on all 776
two-dimensional rows of the 95 axial groups (the number of line classes,
the rows with a tangent and its angle $\pi/m'$, the Molien coefficients up
to degree 6, the cubic invariants), and the action on $c$ against the
$3 \times 3$ matrices in float64.

### Double-group character tables of the point groups (`crystod-group --table --spinor`)

*Command:* `crystod-group --table --point-group PG --spinor` for the 32 crystallographic point groups (and `235`, `m-3-5`, the seven pentagonal, the five decagonal, the seven octagonal and the seven dodecagonal point groups) — [02-14. Double-group tables of the point groups](crystod-group.md#02-14-double-group-tables-of-the-point-groups---table---spinor)

What the columns, the rows and the names of `* Double-group Character Table *` are,
and how time reversal enters. The same conventions give the double-group tables
of the icosahedral groups and of the pentagonal point groups (previous two
subsections), which `--table --spinor` prints as well.

#### The SU(2) lift and the double group

A proper rotation R by the angle $\theta$ ($0 \le \theta \le \pi$) about the unit
axis $\mathbf n$ acts on a spin 1/2 with the two matrices $\pm U(R)$,

$$
U(R) = \exp\!\left(-\frac{i}{2}\,\theta\,\mathbf n\cdot\boldsymbol\sigma\right)
= \cos\frac{\theta}{2} - i \sin\frac{\theta}{2}\;\mathbf n\cdot\boldsymbol\sigma,
\qquad \operatorname{tr} U(R) = 2\cos\frac{\theta}{2} .
$$

The double group $G^*$ of a point group G has the $2|G|$ elements $(g, \pm U)$.
An improper operation $g = i\,p$ (inversion times its proper part
$p = \det(g)\, g$) gets the matrices of $p$: the inversion acts on the spin as
the identity (the Pauli gauge), so $U(g) = U(p)$. This is a convention, not
a property of the group alone: had the inversion acted as $-1$ on the spin, the
improper columns of a group without the inversion would change sign on the
double-valued rows, and the names E1/2 and E3/2 of -4 and -42m, and E1/2 and
E5/2 of -6, -6m2 and -43m, would be exchanged. In the Pauli gauge the E1/2 row
of these five groups is the restriction of the E1/2g row of the
centrosymmetric group that contains them (4/m, 4/mmm, 6/m, 6/mmm, m-3m):
$\chi_{\mathrm{E1/2}}(S_4) = +\sqrt2$ in -4, -42m and -43m, and
$\chi_{\mathrm{E1/2}}(S_3) = +\sqrt3$ in -6 and -6m2. The element
$\bar E = (E, -1)$ is the rotation by $2\pi$; it commutes with everything and
$\bar E^2 = E$.

For every class X of the single-valued table, the table names the two lifts
of its operations

$$
X = \bigl(g, +U(p)\bigr), \qquad -X = \bar E\, X = \bigl(g, -U(p)\bigr),
$$

so that the character of the spin 1/2 itself is $2\cos(\theta/2) \ge 0$ on X.
A double-valued irrep has $\chi(-X) = -\chi(X)$, a single-valued one
$\chi(-X) = \chi(X)$.

#### Columns: when X and -X are one column

- $\theta = 0$ (E and i): $X$ and $-X$ are different central elements, two
  columns `E(1)`, `-E(1)` and `i(1)`, `-i(1)`.
- $0 < \theta < \pi$: $\operatorname{tr} U = \pm 2\cos(\theta/2) \ne 0$ differs
  between X and $-X$, so they are never conjugate: two columns `X(n)` and
  `-X(n)`, each with the size n of the class.
- $\theta = \pi$ (twofold rotations and mirrors): $U^2 = -1$, so
  $X^{-1} = -X$. A real character has $\chi(X) = \chi(X^{-1}) = \chi(-X)$, and a
  double-valued one $\chi(-X) = -\chi(X)$; hence every row of the table is 0 there,

$$
\chi(X) = 0 \qquad (\theta = \pi),
$$

  and X and $-X$ are written as one column `X(2n)`.

Whether X and $-X$ are one conjugacy class of $G^*$ when $\theta = \pi$ is the
rule of Opechowski: they are when G has an operation whose proper part is a
twofold rotation about an axis perpendicular to the axis of X (every twofold
axis and mirror of 222, mm2, mmm, the tetragonal groups 422 to 4/mmm, the
hexagonal groups 622 to 6/mmm and the cubic groups), and they are two classes
otherwise (C2 of 2, 4, -4, 6, 2/m, 4/m and 6/m, the mirror `sgh` of m, 2/m,
4/m, -6 and 6/m, `C2'` of 32 and -3m, the mirrors of 3m and -3m). The table writes them as one
column either way, since the characters agree; each column is a union of
classes of $G^*$ closed under $h \mapsto h^{-1}$, and the columns cover the
$2|G|$ elements once. The rule was checked against the class structure of the
double group built from these lifts for the 69 classes with $\theta = \pi$ of
the 32 groups.

#### Rows: real characters and complex-conjugate pairs

The rows are the double-valued irreps of $G^*$ with a real character, and for
every pair of complex-conjugate double-valued irreps $D$, $D^*$ one row with
the character of $D \oplus D^*$, $2\,\mathrm{Re}\,\chi_D$, as the single-valued
tables write the E of point group 4. With the column sizes $n_c$ (summing to
$2|G|$) the rows satisfy

$$
\frac{1}{2|G|}\sum_c n_c\,\chi_a(c)\,\chi_b(c) = m_a\,\delta_{ab}, \qquad
\sum_a \frac{\chi_a(E)^2}{m_a} = |G|,
$$

with $m_a = 1$ for a real character and $m_a = 2$ for a pair, and the number of
single-valued rows plus the number of double-valued rows equals the number of
columns: the two tables together are square. Point group 4, for example, has
the four one-dimensional double-valued irreps with
$\chi(C_4) = e^{\mp i\pi/4}, e^{\mp 3i\pi/4}$, which form the two rows E1/2
($2\cos(\pi/4) = \sqrt2$ at C4) and E3/2 ($2\cos(3\pi/4) = -\sqrt2$).
A row's letter gives the dimension of the row, which for a pair is twice the
dimension of each member. The pair rows are every row of 2, m, 2/m, 4, -4,
4/m, 3 (except A3/2), -3 (except A3/2g, A3/2u), 6, -6 and 6/m, the E3/2 rows
of 32, 3m and -3m (pairs of one-dimensional irreps), and the G3/2 rows of 23
and m-3 (pairs of complex-conjugate two-dimensional irreps). Time reversal makes the two members one degenerate
level (below), but each member alone is an irrep of half the dimension.

#### Names: the smallest spin j

The spin-j representation $D^{(j)}$ of SU(2) restricted to $G^*$ has on the
lift X with rotation angle $\theta$ the character

$$
\chi^{(j)}(\theta) = \frac{\sin\bigl((j+\tfrac12)\theta\bigr)}{\sin(\theta/2)},
\qquad \chi^{(j)}(0) = 2j+1, \qquad \chi^{(j)}(-X) = (-1)^{2j}\,\chi^{(j)}(X),
$$

and on an improper column the parity $p = \pm1$ multiplies it,
$\chi^{(j,p)}(i X) = p\,\chi^{(j)}(X)$. A row $\Gamma$ is named
`<letter><j><parity>`:

- the letter by its dimension $\chi_\Gamma(E)$: A = 1, E = 2, G = 4 (and I = 6
  in the icosahedral groups);
- $j$ the smallest of $\tfrac12, \tfrac32, \tfrac52, \ldots$ with a positive
  multiplicity

$$
m_j(\Gamma) = \frac{1}{2|G|}\sum_c n_c\,\chi_\Gamma(c)\,\chi^{(j,p)}(c) > 0 ,
$$

  where $p = +1$ for a g row and $-1$ for a u row;
- `g` or `u` when G contains the inversion ($\chi(i) = \pm\chi(E)$), nothing
  otherwise.

The rows are printed g first, then u, each block by dimension and then by $j$.
In m-3m: $D^{(1/2)}$ is E1/2g, $D^{(3/2)}$ is G3/2g, and
$D^{(5/2)} = \mathrm{E5/2g} + \mathrm{G3/2g}$, so the second two-dimensional
row appears first at $j = 5/2$:

$$
\chi^{(5/2)}(C_4) = \frac{\sin(3\pi/2)}{\sin(\pi/4)} = -\sqrt2
= \chi_{\mathrm{E5/2}}(C_4) + \chi_{\mathrm{G3/2}}(C_4) = -\sqrt2 + 0 .
$$

In the hexagonal groups the three rows E1/2, E3/2 and E5/2 carry the values
$2\cos(m\theta)$ of the pairs $m = \pm\tfrac12, \pm\tfrac32, \pm\tfrac52$ at C6
($\theta = \pi/3$: $\sqrt3$, $0$, $-\sqrt3$). The same rule gives E1/2, E7/2, G3/2 and I5/2 for
the icosahedral group I (E7/2 needs $j = 7/2$). The names are unique in each of
the 32 groups. They are not the Koster numbers $\Gamma_6, \Gamma_7, \ldots$ and
not the Bethe notation of `crystod --spinor` (`-GM6+`); the dictionary to the
latter is a dropdown of section 02-14.

#### Time reversal

The table is that of $G^*$ alone: time reversal $\Theta$ ($\Theta^2 = -1$ for
an odd number of electrons) is not applied, so a level is not yet doubled. With
$\Theta$ the extra degeneracy of an irrep D follows from its Frobenius-Schur
indicator

$$
\nu_D = \frac{1}{2|G|}\sum_{h \in G^*} \chi_D(h^2) \in \{1, 0, -1\}
$$

(Herring's test, with the signs of $\Theta^2 = -1$):

- $\nu = -1$ (pseudoreal): D is already Kramers degenerate; the level is D.
- $\nu = 0$ (complex): $\Theta$ joins D and $D^*$ into one level, which is the
  pair row of the table.
- $\nu = +1$ (real): $\Theta$ doubles D; the level is $2D$.

Over the 32 groups the only rows with $\nu = +1$ are A1/2 (point groups 1 and
-1) and A3/2 (3 and -3); the pair rows have $\nu = 0$ and all other rows
$\nu = -1$. So with time reversal every level is at least twofold (Kramers),
and the dimension of the level is that of the row, except for A1/2 and A3/2,
whose levels are twofold. These indicators were computed from spgrep's
double-valued Gamma irreps of the reference space groups.

#### Engine and checks

The double-valued irreps are computed at run time with spgrep
(`get_crystallographic_pointgroup_spinor_irreps_from_symmetry`) on the stored
matrices of the point group (`crystod/point_group_tables.py`, the matrices of
`--table`); nothing is stored. CrystOD attaches the lifts, the columns, the
pairs and the names (`crystod/point_group_double.py`), and checks at run time
that the columns partition $G^*$ into unions of classes, that the characters
are constant on each column and real after pairing, that $\chi(-E) = -\chi(E)$,
the relations above and the squareness, and that every entry is an integer or
$\pm\sqrt2$, $\pm\sqrt3$; a failed check is an internal error that names the
point group. Testsuite section 02-14 compares every table with an independent
construction that does not use spgrep's irreps (the SU(2) lifts built from the
matrices, the double group and its classes), with the tables of O_h, D_4h, D_6h
and T_d typed by hand, and the rows with the labels of `crystod --spinor` at
Gamma.

## crystod-bz: Brillouin zones and special k points

Background for the [crystod-bz](crystod-bz.md) page (sections 03-01 and 03-02).

### Brillouin-zone polyhedron of an arbitrary cell (crystod-bz)

*Command:* `crystod-bz -c POSCAR` — [03-01. Brillouin zone plot](crystod-bz.md#03-01-brillouin-zone-plot)

How `crystod-bz` (and `crystod.bz.get_brillouin_zone_3d`) builds the first
Brillouin zone so that the drawn polyhedron is the true Wigner-Seitz cell of
the reciprocal lattice, whatever basis the cell is given in.

#### Reduced reciprocal basis and the volume check of the zone

The polyhedron does not depend on the basis in which the cell is given. It is
built on a reduced (Selling-reduced) copy of the reciprocal basis, for which
the Voronoi construction around the origin contains every lattice plane that
bounds the zone, and its volume is checked against `|det B|`, the volume of
the reciprocal unit cell (`B`: the reciprocal basis vectors as rows). An
oblique cell with a manual path, such as a raw monoclinic cell with
a = 4, b = 5, c = 6 Å and β = 150°, therefore gives the true Wigner-Seitz cell
(8 faces and 12 corners, of volume `|det B|`). Only
the construction uses the reduced basis: the k path, the drawn
b<sub>1</sub>, b<sub>2</sub>, b<sub>3</sub> arrows and the hover coordinates
stay in the basis of the input structure.

#### Merging near-coincident corners of the zone

Zone corners that coincide within a relative tolerance (1e-5 times the length
of the shortest reciprocal lattice vector) are merged, and faces that collapse
are dropped, so a cell that is cubic up to noise of about 1e-6 Å is drawn as a
cube with 6 faces and 8 corners, not as a polyhedron with tiny extra faces.
The command always uses this default; its `--tolerance` option is the symmetry
tolerance of seekpath/spglib and does not change the merge. In the Python API
the threshold is the `tolerance` argument of `get_brillouin_zone_3d`
(`tolerance=0` keeps every corner of the Voronoi construction).

### Special k points and the ISO-IR standard settings (`crystod-bz --show-kpoint`)

*Command:* `crystod-bz --show-kpoint --space-group SG` — [Special k points of a space group](crystod-bz.md#special-k-points-of-a-space-group---show-kpoint)

Where the special-k-point table of `crystod-bz --show-kpoint` comes from, and
which setting of the space group its coordinates refer to.

The k points and their ISO-IR (ISOTROPY, Miller-Love) labels are taken from
the bundled ISO-IR tables — the same
definition used by the SALC/irrep analyses (`crystod`, `crystod-mag`,
`crystod-group`, `crystod-phonon --irreps`) — and are given in the primitive
reciprocal basis. For centred lattices, whose conventional and primitive cells
differ, the coordinates in the conventional reciprocal basis are printed as
well. The centring is that of the ISO-IR standard setting of the group (origin
choice 2, monoclinic unique axis b with cell choice 1, hexagonal axes for R),
so the centring letters that occur are F, I, C, R and A, the last only for
Amm2, Abm2, Ama2 and Aba2 (Nos. 38-41). No standard setting is B-centred, so a
B-centred table never appears.

A symbol of a non-standard setting (`Pbnm`, `Amam`, `Bbmm`, `Bmm2`, ...) only
selects the space group: the table is still that of the ISO-IR standard
setting, and the coordinates are not transformed to the requested axes (a
NOTE names the requested setting). For how the labels depend on the frame of
a structure, see
[Irrep labels and the frame of a structure](#irrep-labels-and-the-frame-of-a-structure).

### Supercell Brillouin-zone folding (`crystod-bz --trans-mat`)

*Command:* `crystod-bz -c POSCAR --trans-mat "..."` — [03-02. Supercell Brillouin zone](crystod-bz.md#03-02-supercell-brillouin-zone---trans-mat)

Which unit-cell q points become the Gamma point of a supercell, and how the
supercell zone is drawn for any integer transformation matrix.

#### The folded q points of a supercell

With the supercell vectors `L_super = T L_unit` (rows, `T` an integer
matrix), the reciprocal bases are related by `B_super = T^-T B_unit`, i.e.
`B_unit = T^T B_super`: every reciprocal lattice vector of the unit cell is an
integer combination of those of the supercell, so the unit-cell reciprocal
lattice is a sublattice of index `|det T|` of the supercell reciprocal
lattice. A q point of the unit cell, with fractional coordinates `q` in
`B_unit`, folds onto the supercell Gamma point exactly when it is a supercell
reciprocal lattice vector, i.e. when `T q` is an integer vector; one such
point per coset lies in the unit-cell zone, `|det T|` in all. (For the
`--trans-mat "0 1 2  -1 0 2  1 -1 2"` example, `T (1/3, -1/3, 1/6) = (0, 0, 1)`.)

The supercell BZ is automatically tiled at every supercell reciprocal-lattice
point folded into the unit-cell BZ — exactly the `|det T|` unit-cell q points
that fold onto the Gamma point of the supercell, which are also printed to the
terminal and shown on hover in the plot. This visualizes Brillouin-zone folding
when lowering the symmetry from a supergroup to a subgroup cell (e.g. a Pm-3m
perovskite into a 6x larger cell). Both reciprocal bases are drawn (unit cell:
black dotted, supercell: red/green/blue).

#### Sheared transformation matrices and the minimum-image rule

Both zones are built on reduced reciprocal bases (see
[Brillouin-zone polyhedron of an arbitrary cell](#brillouin-zone-polyhedron-of-an-arbitrary-cell-crystod-bz)),
so a sheared matrix gives the correct supercell zone, of volume
`|det B_super|` (`B_super`: the supercell reciprocal basis). For example
`--trans-mat "1 2 0  0 1 0  0 0 1"` (`|det T| = 1`) describes the unit-cell
lattice itself: one folded point, (0, 0, 0), and a red zone that coincides
with the black one. The folded q points are brought into the unit-cell zone
by the minimum-image rule, which finds the nearest image also for an oblique
unit-cell basis.

## crystod-phonon: lattice vibrations

Background for the [crystod-phonon](crystod-phonon.md) page (sections 04-02 to 04-14). How `--subgroup --modulate` matches the order-parameter directions is described in [Order parameters and isotropy subgroups](theory-isotropy-subgroups.md).

### Phonon irrep labels on the dispersion (`crystod-phonon --irreps`)

*Command:* `crystod-phonon --irreps` — [04-02. Phonon irreps](crystod-phonon.md#04-02-phonon-irreps---irreps)

How the irrep labels of `crystod-phonon --irreps` are put on the bands of
`phonon_irreps.pdf`, and how closely the labeled dots match the bands.

The labels of the figure are read at the vertex itself (through the tabulated
arm of its star, whose spectrum is the same band by band), so every dot lies on
the bands it labels: within 1e-7 THz in the four examples of section 04-02 of the
command page (SrTiO3, ScF3, BaTiO3, Si).

On the symmetry lines that `--all-irreps` labels, the ISO-IR label is evaluated
at the canonical value of the line parameter, as described in
[k points: star arms, k + G, lines and -k](#k-points-star-arms-k--g-lines-and--k).

### Spectroscopic activity of the Gamma phonons (crystod-phonon)

*Command:* `crystod-phonon --irreps`, `crystod-phonon --vibration --qpoint GM` — [04-03. Phonon activity (IR, Raman, mode charges)](crystod-phonon.md#04-03-phonon-activity-ir-raman-mode-charges)

Which Γ phonons first-order infrared absorption and Raman scattering can see,
how the acoustic modes are counted, and what the Mulliken symbols printed with
the ISO-IR labels refer to. The activities are printed by
`crystod-phonon --irreps` at Γ and, from the structure alone, by
`crystod-phonon --vibration --qpoint GM`.

#### Infrared and Raman selection rules of the phonons

The group theory: a mode is IR active when its irrep occurs in the vector
representation, and Raman active when it occurs in the symmetric square of the
vector representation, the representation of the polarizability tensor. In
terms of characters:

- **IR active**: the irrep occurs in the vector representation (character
  `tr R`), so the mode carries an electric dipole. **Raman active**: it
  occurs in the symmetric square of the vector representation (character
  `(tr(R)^2 + tr(R^2)) / 2`). **silent**: neither.
- **acoustic**: the three rigid translations, reported as `acoustic` rather
  than IR although their irrep is that of the vector representation; a set
  holds as many of them as the summed rigid-translation weight of its
  mass-weighted eigenvectors.

For cubic SrTiO3 this is the textbook result: GM4- (T1u) is IR active, GM5-
(T2u) silent, and nothing is Raman active; the optical GM5+ (T2g) triplet of
Si is Raman active only; in tetragonal BaTiO3 (P4mm) GM1 (A1) and GM5 (E) are
IR and Raman active and GM2 (B1) is Raman only. The multiplicities come from
the characters alone and agree with the selection-rule table of the Bilbao
SAM program.

#### Phonon sets holding several irreps

A set can hold more than one irrep: the acoustic set of a polar crystal
(GM1 + GM5 of BaTiO3, all at 0 THz), or optical irreps within `--tolerance`
of each other. Such a set is split per irrep: its acoustic bands go to the
irreps of the vector representation, every other copy keeps its own
activity, and the `activity:` line lists every kind that occurs
(`[IR, silent, acoustic]`). The summary therefore does not depend on the
tolerance: with `--tolerance 2.7` the first twelve bands of SrTiO3 form one
set GM4- + GM5-, and the summary is still
`GM4- x4 (3 IR, 1 acoustic), GM5- x1 (silent)`.

#### Mulliken symbols of the phonon irreps

The Mulliken symbols in brackets (and the `mulliken:` lines of
`phonon_irreps.yaml`, `A1 + E` for a set holding two irreps) come from the
point-group character tables of CrystOD (computed with spgrep; class names,
matrices and irrep names in phonopy's convention, see
[Character tables of the 32 crystallographic point groups](#character-tables-of-the-32-crystallographic-point-groups-in-bethe-notation)),
matched to the characters of the ISO-IR irreps after the rotations are carried
to the conventional standard setting as phonopy does it, so they are the
symbols phonopy itself prints. B1/B2 (and B1/B2/B3) therefore follow phonopy's
axis convention, which can
differ from other tables: the Bilbao POINT/SAM and ISOTROPY tables swap B1 and
B2 of 622 and 6/mmm (the silent mode of MgB2 is B1g here and B2g there), and in
the P-4m2 settings (space groups 115-120) B1 is the irrep that transforms as
xy. The symbols refer to the axes of the standard setting even for a cell given
in another setting (Pbnm instead of Pnma, for instance). A complex irrep and
its conjugate both get the symbol of the physically irreducible pair (`E` of
the point group 3), so a one-dimensional member of a pair is shown as
`GM2 [E]`; other tables name the members 1E and 2E.

#### Wyckoff-orbit breakdown of the Gamma phonons

The `* Wyckoff-orbit breakdown (Gamma) *` block of
`crystod-phonon --vibration --qpoint GM` (the Wyckoff-position table of SAM)
is computed as follows. For each orbit (spglib's equivalent atoms, with the
Wyckoff letter and its multiplicity in the conventional cell) the
displacements of its atoms form a representation whose character for an
operation is the number of orbit atoms it maps onto themselves (modulo lattice
translations) times `tr R`; that representation is decomposed into the Γ
irreps of the mode spaces.

### Mode effective charges and the static dielectric tensor (`crystod-phonon --irreps --nac`)

*Command:* `crystod-phonon --irreps --nac` — [Mode effective charges and the dielectric tensor](crystod-phonon.md#mode-effective-charges-and-the-dielectric-tensor---irreps---nac)

How the `* Gamma-point dielectric response *` table of
`crystod-phonon --irreps --nac` is computed from the Born effective charges and
the electronic dielectric tensor of `BORN`.

- the **mode effective charge** of a band is the dipole its displacement
  carries: the Born charge tensor of every atom applied to that atom's
  displacement in the mode (the eigenvector divided by the square root of the
  mass, in amu), summed over the atoms; unit e/sqrt(amu). `|Z~|` is the root
  of the sum of its squares over the bands of the set, which does not depend
  on how the degenerate eigenvectors were chosen;
- the **oscillator strength** of a set is the sum over its bands of the outer
  product of the mode effective charge with itself;
- its **contribution to the static dielectric tensor** is
  `Delta eps = C S / (Omega nu^2)`, with `S` the oscillator strength,
  `Omega` the primitive-cell volume in Å^3, `nu` the frequency in THz and
  `C = e^2 / (eps_vac amu)` in these units, 4.4225e4; the acoustic bands are
  left out;
- `eps_0 = eps_inf + sum Delta eps`, with `eps_inf` the electronic tensor of
  `BORN`;
- the **acoustic sum rule** says that the Born charges of all atoms of the cell
  add up to zero; the line gives the largest element of that sum, a check of
  the `BORN` file;
- the **Lyddane-Sachs-Teller check** compares the product over the optical
  bands of `(nu_LO / nu_TO)^2` with `eps_0 / eps_inf` along the same direction:
  `nu_LO` are phonopy's frequencies with the non-analytical term for q -> 0
  along [1 0 0] (reduced reciprocal coordinates), `nu_TO` those without it.
  Only the bands that carry a dipole along q change, so the product is that of
  the LO/TO pairs. Both numbers come out of independent calculations, and
  their agreement checks the charges, the frequencies and the units together.

An imaginary optical mode with a dipole (a polar soft mode) enters with
`nu^2 < 0`, so its `Delta eps` is negative; the table then adds the line
`note: N imaginary optical band(s) (bands ...) contribute with negative sign;
eps_0 is not a static dielectric constant of an unstable structure`. The
eigenvectors of each degenerate subspace are made real before the charges are
formed (the dynamical matrix at Γ is real), so `|Z~|` does not depend on the
eigenvectors phonopy returns inside it.

### Symmetry-allowed Raman tensors (`crystod-phonon --raman-tensor`)

*Command:* `crystod-phonon --raman-tensor` — [Raman tensors](crystod-phonon.md#raman-tensors---raman-tensor)

How the forms that `--raman-tensor` prints (with `crystod-phonon --irreps` or
`--vibration --qpoint GM`) are built, the conventions of their partners, and
their comparison with the tables of Loudon.

#### Construction of the phonon Raman tensors

The tensors of one irrep are a basis of the symmetric second-rank tensors that
transform as it (the character projector of the irrep on the six components
xx, yy, zz, yz, xz, xy), chosen sparsest first, each with its own free
constant `a` and exact entries where possible (`-2*a`, `sqrt(3)/2*a`).

An irrep of dimension two that occurs twice (E of 3m, -3m and 32, and the
complex E pair of 3 and -3) is printed per partner, with constants shared
across the partners, as in the tables. The two partners of a mode of the irrep
have these forms with the same `a` and `b`; partner 2 follows from partner 1 by
symmetry, and its overall sign is a convention (Loudon's second Eg tensor of
-3m is the negative of the one printed here). For the complex E pair of 3 and
-3 the partners carry four constants, `[[a, d, c], [d, -a, b], [c, b, 0]]` and
`[[d, -a, -b], [-a, -d, c], [-b, c, 0]]`. In a rotated setting the entries
become combinations such as `a - sqrt(3)*b`.

#### Raman tensors compared with Loudon's tables

The forms agree with the tables of R. Loudon, Adv. Phys. 13, 423 (1964):

| crystal | irrep | tensors |
|---|---|---|
| Si (Fd-3m) | GM5+ (T2g) | yz, xz, xy pairs |
| SrTiO3 (Pm-3m) | none | `no Raman-active irrep at Gamma` |
| BaTiO3 (P4mm) | GM1 (A1) | diag(a, a, 0), diag(0, 0, a) |
| | GM2 (B1) | diag(a, -a, 0) |
| | GM5 (E) | yz, xz pairs |
| ZnO (P6_3mc) | GM1 (A1) | diag(a, a, 0), diag(0, 0, a) |
| | GM5 (E2) | diag(a, -a, 0), xy pair |
| | GM6 (E1) | yz, xz pairs |
| Bi (R-3m) | GM1+ (A1g) | diag(a, a, 0), diag(0, 0, a) |
| | GM3+ (Eg) | [[a, 0, 0], [0, -a, b], [0, b, 0]], [[0, a, b], [a, 0, 0], [b, 0, 0]] |
| ZnRe2O8 (R-3) | GM2+GM3+ (Eg) | 2 partners, 4 constants (Loudon's C3i form) |

A cell rotated in space gives the rotated tensors (diamond Si turned by 45°
about z has `diag(a, -a, 0)` in place of the xy pair).

### Phonon modulation: modes, amplitudes and phases (`crystod-phonon --modulation`)

*Command:* `crystod-phonon --modulation` — [04-07. Phonon modulation](crystod-phonon.md#04-07-phonon-modulation---modulation)

What `crystod-phonon --modulation` freezes into the structure, how the
partners, signs and phases of a degenerate level are chosen so that a mode
number names the same order-parameter direction for every description of the
crystal, and why the space group of the result is to be read at a tight
tolerance. `crystod-phonon --vector` and `--visualize` use the same
symmetry-adapted modes.

#### Symmetry-adapted eigenvectors of degenerate phonon levels

`crystod-phonon --vector` exports degenerate modes as **symmetry-adapted**
eigenvectors: the dynamical matrix is block-diagonalized in the spgrep
irrep-projected basis (the same construction as `--modulation`), so the three
degenerate GM5+ optical modes of Si point exactly along the cubic axes instead
of the arbitrary tilted combinations a plain eigensolver returns. The exported
vectors are exact eigenvectors of the phonopy dynamical matrix, verified
internally against the phonopy spectrum.

#### The frozen-in displacement of a phonon mode

The displacement of atom *j* in the cell at lattice translation **R** is

```
u_j(R) = A Re[ v_j exp(2 pi i q.R) ],   v_j = e_j exp(2 pi i q.x_j) / sqrt(m_j)
```

with `A` the `--amplitude`, `e` phonopy's eigenvector of the mode (the
mass-weighted eigenvector of phonopy's dynamical matrix, in its atom-position
phase convention), `x_j` and `m_j` the fractional position and the mass of atom
*j*, and `v` normalized over the primitive cell. This is the harmonic
eigen-displacement of the mode — heavy atoms move less than light ones — and for
a non-degenerate mode at a time-reversal-invariant q it is, up to its sign, the
pattern phonopy's own `MODULATION` freezes in (the test suite compares the two,
section 04-07).

- **`--amplitude` (Å) is the norm of the displacement of one primitive cell.**
  At a time-reversal-invariant q (`2q` a reciprocal lattice vector: Γ and the
  zone-boundary points such as X, M, R, N) `v` is real, and a mode frozen in
  with amplitude `A` displaces every primitive cell of the supercell by a
  pattern of norm exactly `A` (the default 0.3 Å). At any other q the complex
  vector `A v` has the norm `A`, and the real displacement varies from cell to
  cell along the modulation.
- **q may be written any way.** It does not have to be the arm a table lists,
  and `q + G` is the same modulation as `q`: `(0.5, 0.5, 0)` and
  `(-0.5, 0.5, 0)` of Sr3Ti2O7 differ by a reciprocal lattice vector and write
  the same structure. Two different arms of the star are two different
  modulations (domains related by a rotation of the parent); the printed star
  lists them.
- **Degenerate levels at a time-reversal-invariant q.** The mode vectors are
  real, and the partners of a degenerate level are orthonormal real patterns
  along directions that symmetry operations fix up to sign; single partners and
  equal-amplitude combinations give order-parameter directions of the irrep
  (`--mode 1 2 3` of the R4+ triplet of ScF3 is `(a,a,a)`, R-3c). Where several
  such bases exist (the `(a,0)` and `(a,a)` directions of a two-dimensional
  irrep), the one whose single partners freeze into the most symmetric
  subgroups is taken — the largest point group, then the lowest space-group
  number — and the partners are listed in that order, so which subgroup
  `--mode N` gives does not depend on the origin, the orientation or the
  lattice basis of the input cell. (This is not always ISOTROPY's `(a,0)`: for
  the M5- pair of ScF3 a single partner gives Pmma, which ISOTROPY lists as
  `(a,a)`; `--subgroup --modulate` generates every direction either way.)
  Equivalent partners (domains of one direction) are listed along the
  conventional crystal axes where those tell them apart: `--mode 1`, `2` and
  `3` of the R4+ triplet of ScF3 rotate the octahedra about a, b and c, and the
  x partner of a tetragonal pair comes before the y partner. Where they do not
  — the two Pnma partners of the X point of diamond Si, whose mirrors have the
  same orientations but lie in different places — the displacement patterns
  decide (read along the crystal axes, atom by atom, so this order follows the
  order of the atoms in the cell). Which domain comes out is a convention, but
  neither an origin shift nor a rigid rotation of the input changes it. The
  signs are conventions too: at Γ a partner has its largest component along
  the crystal axes positive; at any other such q reversing a partner only
  translates it by a lattice vector (which of the two copies is written
  depends on the origin), and the partners of one level are signed relative
  to each other, so `--mode 1 2 3` freezes into the same domain for every
  origin. The arms of a star are signed independently of each other: two
  arms differ at most by a translation, but with three or more (the M arms of
  a cubic crystal) an origin shift can turn a sum over arms into another
  domain of the same subgroup. At Γ, where no lattice translation can undo a
  sign, a partner that one of those operations reverses freezes into a
  lower-symmetry direction than its companion (a Γ E pair of a trigonal or
  hexagonal crystal, for instance). Where time reversal pairs a complex irrep
  with its conjugate, the pair forms one real level of twice the dimension
  (the Degeneracy column says so), whose partners are real but not all along
  such directions (the displacement patterns fix them instead, again
  independently of the origin).
- **At any other q the global phase is a convention.** The mode is a complex
  Bloch wave, and its overall phase — a shift of the modulation along the
  lattice — is fixed by a convention, not by the physics: the atom with the
  largest displacement is placed at the end of the major axis of the ellipse
  it moves on, in the cell at R = 0 (its largest component along the crystal
  axes positive). The rule does not depend on the orientation of the input,
  and an origin shift at most translates the result by a lattice vector. A
  structure frozen there is one member of a family related by that phase, and
  its space group is the one of that member; a single partner of a degenerate
  level is a complex Bloch partner, and its structure depends on the phase in
  the same way.
- **The cell is used as it is.** The analysis runs on the primitive cell of the
  phonopy object — its origin, orientation and lattice basis are kept in the
  output (the atoms are only grouped by species, as a POSCAR needs), nothing
  is re-standardized. That cell must be primitive
  (`primitive_matrix="auto"`, which `-c` uses); a `phonopy_params.yaml` that
  stores the conventional cell of a centred lattice as its primitive cell is
  refused with a message saying so. A structure that is symmetric only within a
  loose `--tolerance` is refused as well: symmetrize it before the force
  calculation.
- **q must be commensurate.** A q that no supercell of at most 12 cells per axis
  holds (`0.15`, for instance) is refused before any mode is computed, and the
  message names the smallest supercell that holds it (`20x1x1` for
  `0.15 = 3/20`); give q as fractions with a denominator of at most 12 (`1/7`).
  The mode table at such a q can still be previewed without `--mode`.
  `--vibration` makes the same check.

#### Space group of a modulated structure at a tight tolerance

The space group of a structure written by `--modulation` is reported at a
0.1 Å tolerance by default, and `--tolerance 1e-5` classifies it at the
tolerance the order-parameter direction implies (the note under "Choosing the
modes" on the command page). The 1e-5 result is the one to report: for a
parent structure that is itself symmetric at 1e-5, the modes are exact to
rounding error, so the symmetry of a direction holds at 1e-5 too; a space
group that appears only at the default tolerance belongs to a nearby, more
symmetric direction, not to the one frozen in.

### Symmetry-only vibration patterns (`crystod-phonon --vibration`)

*Command:* `crystod-phonon --vibration` — [04-08. Vibration bases](crystod-phonon.md#04-08-vibration-bases---vibration)

How `crystod-phonon --vibration` obtains the mode spaces of a structure at one
q point without force constants, and how the component it writes is fixed:
its partners and their signs, the order of repeated irreps, complex pairs and
the frame of the labels.

The group theory: the displacements of the atoms form the mechanical
representation, which the projection operators of the small irreps at q split
into the mode spaces.

#### The written displacement of a vibration component

The component is frozen in as

```
u_j(R) = A Re[ w_j exp(2 pi i q.R) ]
```

with `A` the `--amplitude` and `w` a unit-norm symmetry-adapted partner of the
selected mode space, which includes the Bloch factor `exp(2 pi i q.x_j)` of the
position `x_j` of atom *j* in the primitive cell that is written out. There are
no force constants and no masses here: `w` is a displacement pattern that
transforms as its irrep, not a normal mode. Its partners follow the conventions
of `--modulation`
([The frozen-in displacement of a phonon mode](#the-frozen-in-displacement-of-a-phonon-mode)),
with every mode space treated as one level.

#### Conventions of the symmetry-only vibration patterns

- **At a time-reversal-invariant q** (Γ and zone-boundary points such as X, M,
  R, N, Y) every component is real, and the displacement of each primitive cell
  has the norm `A`. A single component freezes into an isotropy subgroup of its
  irrep: for a one-dimensional irrep the single-arm subgroup that
  `crystod-group --parent SG --irrep IR` lists (all six X3- spaces of Sr3Ti2O7
  give Cmcm, the Y2- spaces of a Cmcm crystal give Pnma), and for the partners
  of a larger space the directions `--mode` takes in `--modulation` (the three
  R4+ components of ScF3 are the I4/mcm rotations about a, b and c, in that
  order). Where an irrep occurs once at q, the written pattern is the
  `--modulation` mode of that irrep. An origin shift of the input gives every
  component of an irrep the same space group. The labels refer to the input's
  own origin when the input is already in the ISO-IR setting (the empty cube
  centre of ScF3 is such an origin, and the R irreps are renamed with it:
  `R5-` for the `R4+` rotations); any other description of the same crystal
  is labelled in a canonical frame, which keeps the input's own origin when
  that is the origin of a standard description. Shifted copies of the crystal
  therefore get the same labels whatever their orientation or basis, while an
  unshifted re-based cell or a non-diagonal supercell can get names that
  differ from theirs, or from the cell's, by a normalizer element (the rules
  and their limits are in
  [Irrep labels and the frame of a structure](theory-representations.md#irrep-labels-and-the-frame-of-a-structure)).
- **How a time-reversal-invariant q is written** (`q`, `q + G` or `-q`) does not
  change the structure of a given irrep label, occurrence and component: the
  k-th mode space carrying a label writes the same file for every spelling. The
  mode-space numbers themselves follow the order in which the irreps are
  listed at the q given, and that order can differ between spellings (SrTiO3
  I4/mcm lists M3+ first at `0.5 0.5 -0.5` and M1+ first at `1.5 0.5 -0.5`), so
  pick the mode space by its label in the listing of the q you use.
- **An irrep that occurs several times** has one mode space per occurrence.
  Without force constants nothing selects a combination of them, and any
  combination freezes into the same subgroup. The spaces are an orthonormal
  basis of all the patterns of that irrep fixed by the structure itself, not
  the copies the projection happens to return (those depend on how q is
  written): they are split by the atom orbit they live on (in the order of
  the first atom of each orbit), then by how the atoms move along the
  conventional crystal axes, then by the products of the displacements of
  neighbouring atoms, and listed in that order.
- **A complex irrep and its conjugate**, which time reversal joins into one real
  space at a time-reversal-invariant q, share the real partners of that space:
  the first half belongs to the irrep whose label comes first (T1 before T2,
  GM2+ before GM3+), whichever of the two is listed first.
- **At any other q** the component is a complex Bloch wave whose global phase is
  a convention, as in `--modulation`, and the space group of the structure
  depends on it; for an irrep of dimension two or more the phases of the
  components relative to the first follow the irrep matrices built at the q
  given, so `q + G` can write another structure for them.
- **The cell is the spglib primitive cell of the input** (the
  `Inputed cell was converted into primitive cell` note), which is also the cell
  the supercell is built from; the q coordinates and the Bloch factors refer to
  it. The commands print that note on stdout; in Python,
  `phonon.SymmetryOnlyVibrations(cell, quiet=True)` runs the same analysis
  without it (for library use, and for the MCP server, whose stdout is its
  protocol stream).

### Phonon band unfolding (`crystod-phonon --unfold`)

*Command:* `crystod-phonon --unfold` — [04-09. Phonon band unfolding](crystod-phonon.md#04-09-phonon-band-unfolding---unfold)

The electronic counterpart, which unfolds the bands of two VASP runs with the same conventions, is [Electronic band unfolding](#electronic-band-unfolding-crystod---unfold).

How `crystod-phonon --unfold` gives a child phonon mode its weight at a parent
wave vector and its parent irrep, how the parent-child setting and the arms of
the stars enter, what the domain average assumes, and what the checks of the
summary test. The numbers quoted are those of the examples of the command
page: Pnma CaTiO3 and R-3c AlF3 (an 8-atom child), each unfolded onto Pm-3m.

#### The unfolding projection of a child phonon mode

Child mode J, computed at the child wave vector K = M k, appears at the parent
wave vector k with the weight P_J(k) of its projection onto the Bloch states of
the parent translations (P. B. Allen, T. Berlijn, D. A. Casavant and
J. M. Soler, Phys. Rev. B 87, 085322 (2013)).

#### Phonon unfolding weights and their sum rules

The weight of child mode J at the parent k is the squared norm of its
projection onto the Bloch states of the parent translations:

```
u_J(k; kappa, alpha) = N^(-1/2) sum_{s: kappa(s) = kappa} exp(-2 pi i G.x0_s) exp(2 pi i K.d_s) e_J(K; s, alpha) exp(-2 pi i k.p)
P_J(k) = sum_{kappa, alpha} |u_J(k; kappa, alpha)|^2          (M k = K + G)
```

with `e_J` the phonopy eigenvector of the child (mass-weighted, unit norm),
s the child atoms on the sites of parent atom kappa, `x0_s` the ideal site
of atom s, `d_s = x_s - x0_s` its displacement and p the origin shift.
P_J(k) lies between 0 and 1, and two sum rules hold to round-off: at every k
the weights of all child modes add up to 3 n_parent (15 for CaTiO3; the
summary block prints the deviation, and above 1e-6 the run stops with an
internal ERROR), and the weights of one child level (its degenerate modes
together) over the N parent k that fold onto its K add up to its number of
modes, 1 for a nondegenerate mode. An undistorted supercell of the parent
gives weights of 0 or 1 at exactly the parent frequencies; the further the
weights spread over the child modes, the more the distortion mixes the parent
branches.

#### Degenerate child modes in the phonon unfolding

Degenerate child modes (`|df| <= 1e-4` THz) are rotated within their level so
that their unfolded vectors are orthogonal before the weights are taken: the
weight of one mode of a degenerate pair would otherwise depend on the
eigenvector basis phonopy returns. The rotation is made at each k separately,
so the sum rule over the N parent k holds per level, not per mode. Inside a
level only the sum has a physical meaning: the rotated modes take the places
of the level's members in index order (the largest weight first), and where two
levels closer than 1e-4 THz form one group, the pairing of a per-mode weight
with a frequency is arbitrary; read such groups by their P_g. Page 1 draws one
marker per child mode and leaves out the modes with a weight below
`--weight-min` (default 0.02); page 2, the labels and the tables work per
degenerate group with its weight P_g, and a group with P_g below
`--weight-min` is not drawn and gets the label `-`. The `.dat` file keeps
every row.

#### Ideal-site Bloch phase of the phonon unfolding and phonopy's Unfolding

The factor `exp(2 pi i K.d_s)` converts phonopy's eigenvectors, whose Bloch
phase refers to the actual atomic positions, to the ideal sites the parent
translations act on. phonopy's own `phonopy.unfolding.core.Unfolding` keeps the
actual-position phase: on these distorted children its weights differ from
the ones above by up to 0.07 (CaTiO3) and 0.14 (AlF3), and they change with
the supercell the force constants are written in. `--unfold` does not use it
(see [CrystOD for phonopy users](for-phonopy-users.md#band-unfolding---unfold-and-phonopys-unfolding)).

#### The parent-child setting of the phonon unfolding

The `* Unfolding setup *` block compares the pseudo-parent cell
`A_pp = inv(M) A_child`, the parent cell as it sits inside the child, with the
parent cell (`strain`). The weights do not depend on this strain (they depend
only on the translations and the atom sites), but the parent and the child
panels are compared at the same fractional k, which for AlF3 means two cells
of quite different volume. `rotation` is the rigid rotation between the child
and the parent frames (polar decomposition), applied to the unfolded vectors
before the irrep projection.

The CaTiO3 child sits in the parent in 24 equivalent settings
(`M0 W^T` for the 24 proper rotations W of m-3m), which describe one crystal
in differently oriented frames; `--trans-mat` chooses another of them, and
its origin shift follows from the setting, `p = W p0 + w` for the parent
operation (W, w) printed in the setting row.

Settings related by an operation of the child describe the same domain and
give the same spectrum: crystod-group's setting for AlF3,
`-1 -1 0  -1 0 -1  0 -1 -1`, and `--trans-mat 1 1 0  0 1 1  1 0 1` differ by
a two-fold rotation of the R-3c child, and their frequencies, weights and
labels are identical (`example/04-09_phonon_unfold/AlF3_R-3c/README`). Other
settings put other arms of a star on the path.

#### Star arms of the path vertices in the phonon unfolding

The arms of one parent star are no longer equivalent in the child. In the
CaTiO3 example (the `* Star arms of the path vertices *` block of the command
page), X (0, 1/2, 0), the arm along the long Pnma axis, folds onto the child
Γ point, where the X5+ distortion is condensed, while X (1/2, 0, 0) and
X (0, 0, 1/2) go to the child U point. Of the three M arms, (1/2, 1/2, 0) on
the path and (0, 1/2, 1/2) go to U; the condensed in-phase tilt M3+ lives on
the third arm, (1/2, 0, 1/2), which the path does not pass. The star-arm block
lists every arm of the stars of the path vertices; arms with the same class
letter are related by an operation of the child or by time reversal and give
the same unfolded spectrum, and the lower panel of page 1 draws them all.

In the setting of `--trans-mat 1 1 0  0 0 2  1 -1 0` the condensed arms are
X (0, 0, 1/2) and M (1/2, 1/2, 0): the M point of the path is then the
in-phase tilt, and the X point of the path goes to the child U point. No
setting puts both condensed arms on the path, because the condensed X arm
lies along the long axis and the condensed M arm has no component along it,
while the path X (0, 1/2, 0) and M (1/2, 1/2, 0) share the b direction:

```
* Star arms of the path vertices *
...
star  arm k (parent)         K = M k mod 1        child point  to child GM  path  class
...
X     (0, 1/2, 0)            (1/2, 0, 1/2)        U            -            path  a
X     (1/2, 0, 0)            (1/2, 0, 1/2)        U            -            -     a
X     (0, 0, 1/2)            (0, 0, 0)            GM           yes          -     b
M     (1/2, 1/2, 0)          (0, 0, 0)            GM           yes          path  a
...
  NOTE: the condensed arm X (0, 0, 1/2) is not on the band path; it is shown in the lower panel of
        page 1 and in the child GM mode origin.
```

#### Domain average of the phonon unfolding

The right panel of page 1 is the domain average. A crystal of the child
phase usually holds all its orientation domains, `|G_parent| / |G_child|` of
them (48/8 = 6 for Pnma, 48/12 = 4 for R-3c), and a parent k meets each
domain in another arm of its star. The average over all arms of the star of
k (every arm is unfolded; m equivalent arms out of n carry m/n of the
weight) is the spectrum of a crystal with equal domain populations: it has
the cubic symmetry again, its weights are the same in every equivalent
setting, and it is written as the second dataset of the `.dat` file.

#### Parent-irrep projection of an unfolded phonon

The unfolded vector of a child mode lives in the space of the parent
displacements at k, so the projection operators of the irreps of the little
group of k in the parent split it, `P_J^(i)(k) = ||Pi_i(k) u_J(k)||^2` after
the rigid rotation of the setup block has brought it into the parent frame.
These are the projectors behind `crystod-phonon --vibration` (section 04-08 of
the `crystod-phonon` page), and the labels are the ISO-IR labels `--irreps`
gives the parent POSCAR, with the Mulliken symbol at Γ. Like those, they refer
to the origin of the parent file: with Ti at the origin the two tilts are R4+
and M3+, with Ca at the origin the same tilts are R5- and M2+ (see
[Irrep labels and the frame of a structure](#irrep-labels-and-the-frame-of-a-structure)).

A degenerate group of child modes gets one label for all its members:

- the irrep holding at least 50 % of the group weight P_g (`M3+`);
- else the smallest set of irreps that the child symmetry cannot separate
  and that holds at least 50 % together, written `A/B`: at k = (0.49, 0.49, 0)
  on the Σ line the level at 3.559 THz has 39 % SM1, 39 % SM2 and 22 % SM3
  and is labeled `SM1/SM2`;
- else `mixed`, and `-` below `--weight-min`.

The shares are compared after rounding to 1e-9, so round-off never decides:
of two irreps with exactly 50 % each, the one first in the natural order of
the irreps (GM1+, GM1-, GM2+, ...) is the label, and the fractions column
lists both; of two sets with the same number of irreps and the same share,
the set whose sorted names come first.

#### Irreps the child symmetry cannot separate in the phonon unfolding

The child symmetry cannot separate two irreps when one child level can hold
weight in both: when they share an irrep of the child operations that fix
k, or when an irrep of those operations in the one and an irrep in the other
occur together in one irrep of the little group of K = M k in the child (or
in its time-reversal partner). The second case arises where a child
operation, or time reversal, takes k to another arm that folds onto the same
K and joins the partners of a degenerate child level: k = (0, 1/4, 0) of
CaTiO3 folds onto the child Y point, the two partners of a two-dimensional
Y2 level carry different irreps of the operations fixing k, and the level at
3.837 THz holds 87 % DT5 and 13 % DT1, so DT1, DT2 and DT5 form one set
there. Within such a set the mixing is real, and the label is a
decomposition of the unfolded vector, not a symmetry of the child. The block
prints these sets point by point (`not separated by the child symmetry:`);
where every irrep is separated, as at X of CaTiO3, every level is pure to
round-off (unless two child levels happen to be degenerate). The weight of
every level lies only in parent irreps that share an irrep of the operations
fixing k with it; the summary checks this (`weight forbidden by the child
symmetry`). A pair of irreps that time reversal joins into one physically
irreducible representation is one unit, written as `label_phonon_modes`
writes it (`S1+S2`, `U2++U3+` or `R1+R2` when a Pnma cell is unfolded onto
itself); the cubic parents of the examples have no such pairs.

#### FORCE_SETS and FORCE_CONSTANTS in the phonon unfolding

phonopy symmetrizes the force constants it builds from a `FORCE_SETS` but
takes a `FORCE_CONSTANTS` as it is, so the two files of one calculation give
slightly different weights. For the CaTiO3 example the two sets of force
constants differ by up to 2.1e-3 eV/Å² and the weights on the path by up to
1.6e-3; for AlF3 by up to 5.0e-3 eV/Å² and 4.1e-5. In the domain average a
pair of modes at the edge of the degeneracy tolerance (1e-4 THz) may be one
level with one file and two with the other, and then swap its two weights
(one pair of CaTiO3 does); their sum agrees, and only the sum has a meaning
(see
[Degenerate child modes in the phonon unfolding](#degenerate-child-modes-in-the-phonon-unfolding)).

### Displacement patterns of the phonon mode viewer (`crystod-phonon --visualize`)

*Command:* `crystod-phonon --visualize` — [04-10. Phonon mode viewer](crystod-phonon.md#04-10-phonon-mode-viewer---visualize)

How the arrows and the animation of `phonon_visualize.html` are computed from
phonopy's eigenvectors, and why the atoms move along lines at some q points
and on ellipses at others.

phonopy's displacement of atom j in the cell at lattice vector R_l, for the
mode with eigenvector e at q, is

u_j(l) = e_j exp(2 pi i q.(R_l + tau_j)) / sqrt(m_j)

(tau_j the position of atom j in the primitive cell, m_j its mass), with one
overall phase chosen so that the real part is as large as possible (phonopy's
MODULATION choice). The vectors e are those of `--vector`: the dynamical
matrix is block-diagonalized in the irrep-projected basis
(`build_symmetry_adapted_modes`), so that the partners of a degenerate level
transform with the irrep matrices and point along directions the symmetry
fixes, instead of the arbitrary combinations an eigensolver returns. The
page receives, per mode, only the atomic-gauge vector of every primitive
atom, u_a = e_a exp(2 pi i q.tau_a) / sqrt(m_a) times that phase, normalized
so that the largest displacement of the display cell is 1, and draws the atom
a at lattice translation T (primitive basis) displaced by

Re[u_a exp(i (2 pi q.T - phi))] x amplitude

with phi the phase of the animation (0 for the arrows). Testsuite section 04-10
checks that this reproduces phonopy's modulation on the display cell, atom by
atom, to 1e-6. At a time-reversal-invariant q (2q a reciprocal lattice
vector: GM, X, M, R of a cubic cell) the patterns of the symmetry-adapted
partners are real: every atom moves back and forth along its arrow. At any
other q (K of a hexagonal crystal, a point on a line) a pattern is complex in
general: the atoms run on ellipses, and the arrows show the phase-0
snapshot. With `--nac`, the patterns and labels at GM are those of the TO
modes (phonopy applies no direction of approach at GM itself; the NOTE of
`* Band path *` says so), while the bands near GM and `band_vector.yaml`
carry the LO-TO splitting.

### Mode-resolved force constants and irrep-resolved Hessians (`crystod-phonon --mode-resolved-fc`)

*Command:* `crystod-phonon --mode-resolved-fc` — [04-12. Mode-resolved force constants](crystod-phonon.md#04-12-mode-resolved-force-constants---mode-resolved-fc)

Why the force constant of a mode is its effective mass times its squared
frequency, why the partners of a degenerate set share it, what the
irrep-resolved Hessian adds, and how both are normalized.

#### The force constant of a mode

With n atoms in the primitive cell, masses $m_i$ and $M = \mathrm{diag}(m_i)$
(each mass repeated for x, y, z), the Fourier-transformed force-constant
matrix $\Phi(q)$ (3n x 3n, Hermitian, eV/Å²) and phonopy's dynamical matrix
are related by

$$
D(q) = M^{-1/2}\,\Phi(q)\,M^{-1/2}, \qquad D(q)\,e = \omega^2 e, \qquad e^\dagger e = 1 .
$$

The displacement pattern of the mode is $u = M^{-1/2} e$, and
$\hat u = u / |u|$ its normalization to 1 Å over the primitive cell. The
curvature of the energy along $\hat u$ is

$$
k = \hat u^\dagger \Phi(q)\, \hat u
  = \frac{e^\dagger M^{-1/2} \Phi M^{-1/2} e}{e^\dagger M^{-1} e}
  = \frac{\omega^2}{e^\dagger M^{-1} e}
  = \mu\, \omega^2,
\qquad
\mu = \Bigl(\sum_i \frac{|e_i|^2}{m_i}\Bigr)^{-1} ,
$$

with $\mu$ the effective mass of the mode: the mass of the atoms that carry
it ($\mu = m_\mathrm{O}$ for a pattern that moves the O atoms only, the R5-
rotation of SrTiO3). For an imaginary mode $\omega^2 < 0$ and $k < 0$.
With $\Phi$ in eV/Å², $m_i$ in amu and $\omega^2$ in eV Å⁻² amu⁻¹ (phonopy's
units), $k$ comes out in eV/Å² per primitive cell, the unit of all values of
`--mode-resolved-fc` (1 eV/Å² = 1000 meV/Å²).
`--mode-resolved-fc` evaluates $\hat u^\dagger \Phi \hat u$ directly and
testsuite section 04-12 checks $k = \mu\omega^2$ on every set to 1e-6.

**Partners share k.** The partners of a degenerate set span one irreducible
subspace of the little group of q. $M^{-1}$ commutes with the symmetry
operations (they map atoms onto atoms of the same mass), so by Schur's lemma
its restriction to an irreducible subspace is a multiple of the identity:
$e^\dagger M^{-1} e$, and with it $\mu$ and $k$, is the same for every
normalized vector of the set. The run checks the spread (1e-9 eV/Å²).

#### The irrep-resolved Hessian

$\Phi(q)$ commutes with the operations of the little group, so the isotypic
subspace of an irrep $\Gamma$ (all modes carrying that label: every copy and
every partner, dimension $d$ = multiplicity x irrep dimension) is invariant
under $\Phi(q)$. With an orthonormal basis $S$ (3n x d) of the patterns $u$ of
those modes, the block

$$
\kappa_\Gamma = S^\dagger \Phi(q)\, S
$$

is the Hessian of the energy restricted to the displacements of symmetry
$\Gamma$; its eigenvalues do not depend on the choice of $S$. Its lowest
eigenvalue is the smallest curvature of any pattern of unit length with that
symmetry: the stability of the whole irrep subspace.

**Sylvester's law of inertia.** $\kappa_\Gamma = S^\dagger \Phi S =
(M^{1/2}S)^\dagger D\, (M^{1/2}S)$, and $M^{1/2}S$ is a basis (not
orthonormal) of the span of the eigenvectors $e$ of $\Gamma$, on which $D$ is
$\mathrm{diag}(\omega^2)$. The two Hermitian forms are congruent, so
$\kappa_\Gamma$ has as many negative eigenvalues as there are negative
$\omega^2$ in that subspace: the number of imaginary modes of $\Gamma$. The values differ: the eigenvectors of
$D$ are stationary for the mass-weighted quotient $\omega^2$, those of
$\kappa_\Gamma$ for the unweighted quotient $k$. For an irrep that occurs
once at q the subspace is a single irreducible space, on which both are
multiples of the identity, and $\kappa_\Gamma = k$ (d times): the R5- block of
SrTiO3 is -0.077309 eV/Å² three times. For a multiplicity above one the lowest
eigenvalue lies at or below the lowest $k$ of that irrep (the Rayleigh
quotient of the block is minimized over the whole subspace): X3- of
Ca3Ti2O7 occurs six times at X, with the tilt mode at
$k = -1.440908$ and the block minimum at $-1.467490$ eV/Å².

#### The translations at Γ

At Γ an eigenvector of an optical mode is orthogonal to the acoustic ones,
which in mass-weighted form are $e \propto M^{1/2} t$ ($t$ a uniform
translation): $t^\dagger M^{1/2} e = 0$, i.e. $\sum_i m_i u_i = 0$, the centre
of mass stays fixed. The plain mean $\sum_i u_i$ need not vanish, so the
pattern $\hat u$ of a polar mode carries a uniform translation $P_T \hat u$,
with $P_T$ the projector on the three translations $t_\alpha / \sqrt{n}$
($\alpha$ = x, y, z). A translation stores no energy ($\Phi(0)\,t = 0$ by the
acoustic sum rule), so

$$
k = \hat u^\dagger \Phi \hat u = (1 - |P_T \hat u|^2)\; k_{-T},
\qquad
k_{-T} = \frac{\hat u^\dagger (1-P_T)\, \Phi\, (1-P_T)\, \hat u}{|(1-P_T)\hat u|^2},
$$

and $k < k_{-T}$ for a stable polar mode ($k_{-T}$ is the
`force_constant_translations_removed` value; SrTiO3 TO1: 0.580737 against
0.826931 eV/Å², so $|P_T \hat u|^2 = 0.30$). A non-polar mode has
$P_T \hat u = 0$ and $k_{-T} = k$. In the same way, a Γ block that contains
the translations is also diagonalized on $(1 - P_T)$ times its subspace
(dimension $d - 3$), which removes the three zero eigenvalues and gives the
stiffness of the patterns that do not move the cell as a whole.

#### Normalization and the symmetry-mode amplitude

$k$ is a curvature per primitive cell for $|\hat u| = 1$ Å over that cell.
Write a pattern of wave vector q, commensurate with a cell of $N_c$ primitive
cells, in that cell: the displacement of the copy at lattice vector $R_l$ is
$\hat u\, e^{2\pi i q\cdot R_l}$ (its real part for a q that is not
time-reversal invariant). The norm squared and the energy both add up over the
$N_c$ copies, so after renormalizing to 1 Å over the large cell the curvature
per large cell is again $k$: $k$ does not depend on the cell. The value per
formula unit does: for a pattern of unit length over a cell with $Z_\mathrm{cell}$
formula units, the curvature per formula unit is $k / Z_\mathrm{cell}$. The
`force_constant_per_fu` of the file divides by the $Z$ of the primitive cell.
A stability analysis that restricts the Hessian to symmetry-adapted
subspaces and quotes the lowest eigenvalue in meV f.u.⁻¹ Å⁻² with unit vectors
over the N-atom cell of the distorted phase (as is done for hybrid improper
ferroelectrics) gives the block minimum divided by the $Z_\mathrm{cell}$ of
that cell, times 1000 for $k$ in eV/Å²: $1000\,k / Z_\mathrm{cell}$.

The amplitude $A$ of a symmetry-mode decomposition
([`crystod-group --supergroup-cif`](crystod-group.md#02-07-symmetry-mode-analysis---supergroup-cif),
AMPLIMODES normalization) is the length of the displacement pattern over the
cell in which it is measured. For a distortion $A\,\hat u$ along one mode
pattern, measured over the same cell, the harmonic energy per that cell is

$$
E_\mathrm{cell} = \tfrac{1}{2}\, k\, A^2 ,
$$

and for a distortion of one irrep with an arbitrary pattern in its subspace,
$E_\mathrm{cell} = \tfrac12 A^2\, \hat s^\dagger \kappa_\Gamma \hat s$ with
$\hat s$ the unit pattern in the basis $S$, bounded by the extreme eigenvalues
of the block. For a polar Γ irrep the symmetry-mode amplitude is measured with
the uniform translation removed (the origin at the minimum of the total
distortion, [Symmetry-mode conventions that differ from AMPLIMODES and
ISODISTORT](theory-isotropy-subgroups.md#symmetry-mode-conventions-that-differ-from-amplimodes-and-isodistort)),
so it pairs with $k_{-T}$ and with the translation-free blocks.

### Phonon angular momentum as fat bands (`crystod-phonon --fatband-chiral`)

*Command:* `crystod-phonon --fatband-chiral` — [04-13. Phonon angular momentum as fat bands](crystod-phonon.md#04-13-phonon-angular-momentum-as-fat-bands---fatband-chiral)

What the phonon angular momentum of a level is, which sign it has, what
time reversal and inversion do to it, how a degenerate level is treated, and
which irreps can carry it. The magnetic point groups that allow it near Γ are
the subject of [Phonon angular momentum near Gamma](#phonon-angular-momentum-near-gamma-crystod-mag---phonon-angular-momentum).

#### Definition and sign

For a phonon at q with the eigenvector $\mathbf{e}$ of the dynamical matrix
(3n components $e_{\kappa\beta}$, normalized to 1 over the primitive cell),
the phonon angular momentum (L. Zhang and Q. Niu, Phys. Rev. Lett. 112, 085503
(2014)) is

$$
l_\alpha = \mathbf{e}^\dagger M_\alpha\,\mathbf{e}
= -i \sum_\kappa \varepsilon_{\alpha\beta\gamma}\, e^*_{\kappa\beta}\, e_{\kappa\gamma}
\quad (\text{units of } \hbar), \qquad
l_z = 2 \sum_\kappa \mathrm{Im}\left(e^*_{\kappa x} e_{\kappa y}\right).
$$

$M_\alpha$ is Hermitian, so $l_\alpha$ is real, and $|\mathbf{l}| \le 1$. The
sign is fixed by the classical wave: atom $\kappa$ moves as
$\mathbf{u}_\kappa(t) = \mathrm{Re}[\mathbf{e}_\kappa\, e^{i(\mathbf{q}\cdot\mathbf{r}_\kappa - \omega t)}]/\sqrt{m_\kappa}$,
and the time average of $\sum_\kappa m_\kappa\, \mathbf{u}_\kappa \times \dot{\mathbf{u}}_\kappa$
is $(\omega/2)\,\mathbf{l}$ (the phase $e^{i\mathbf{q}\cdot\mathbf{r}_\kappa}$
drops out of the product of one atom). For $\mathbf{e} = (1, i, 0)/\sqrt{2}$ on
one atom the atom runs counter-clockwise from x to y, and $l_z = +1$; this is
$|e_R|^2 - |e_L|^2$ of Zhang and Niu with $e_R = (1, i)/\sqrt{2}$. A real
eigenvector (a linear vibration, or a frozen displacement pattern) has
$\mathbf{l} = 0$.

#### Time reversal and inversion

Time reversal maps the phonon at q onto the one at $-\mathbf{q}$ with
$\mathbf{e}(-\mathbf{q}) = \mathbf{e}(\mathbf{q})^*$, and $M_\alpha^* = -M_\alpha$, so

$$
T:\ \mathbf{l}(-\mathbf{q}) = -\mathbf{l}(\mathbf{q}), \qquad
P:\ \mathbf{l}(-\mathbf{q}) = +\mathbf{l}(\mathbf{q}),
$$

the second because $\mathbf{l}$ is an axial vector, unchanged by the inversion.
With both, $PT$ maps every q onto itself and gives
$\mathbf{l}(\mathbf{q}) = -\mathbf{l}(\mathbf{q})$: in a centrosymmetric crystal
(with force constants that are time-reversal even) every non-degenerate band
has $\mathbf{l} = 0$ at every q. Without inversion the non-degenerate bands
can carry $\mathbf{l}$, opposite at q and $-\mathbf{q}$: the valleys K and
K' = $-$K of monolayer MoS2 (L. Zhang and Q. Niu, Phys. Rev. Lett. 115,
115502 (2015)).

#### The projected operator of a degenerate level

In a level of degeneracy d with the orthonormal eigenvectors $V$ (3n x d), any
$VU$ with a unitary $U$ is as good, and $\mathbf{e}^\dagger M_\alpha \mathbf{e}$
of one column depends on that choice. The quantity that does not is the
operator projected onto the level,

$$
L_\alpha = V^\dagger M_\alpha V \quad (d \times d,\ \text{Hermitian}),
$$

whose eigenvalues $\lambda_{\alpha,1} \le \dots \le \lambda_{\alpha,d}$ are what
the command prints and draws for the axis $\alpha$; they are the values of
$l_\alpha$ that the states of the level can have (in the eigenbasis of
$L_\alpha$), and they are the limit of $l_\alpha$ of the eigenvectors of
$D + \eta\, \hat{\mathbf{n}}\cdot\mathbf{M}$ for $\eta \to 0$ with
$\hat{\mathbf{n}}$ along $\alpha$. The size is
$|\mathbf{l}| = \max_{\hat{\mathbf{n}}} \lambda_\mathrm{max}(\hat{\mathbf{n}}\cdot\mathbf{L})$,
the largest value along any direction. Under $PT$, $L_\alpha$ goes into
$-L_\alpha^*$ in a suitable basis: its eigenvalues come in pairs $+\lambda$,
$-\lambda$ (with one 0 when d is odd), drawn in one colour (purple) because
they coincide in the figure.

Which states form a level is decided by symmetry, not by the frequencies: the
dynamical matrix is averaged over the little group of q (its unitary
operations and the antiunitary ones, time reversal combined with an
operation that maps q onto $-\mathbf{q}$) and split into the irreducible
subspaces of that group. Two non-degenerate bands that come close (a near
crossing) stay two levels, each with its own (zero, in a centrosymmetric
crystal) value; a pair taken from the frequencies would get a spurious
$\pm\lambda$ from $L_\alpha$ of the pair. With the non-analytical term at Γ the
group is that of the direction of approach (the operations $R$ with
$R\hat{\mathbf{q}} = \pm\hat{\mathbf{q}}$).

#### Which levels can carry an angular momentum

The matrices $L_\alpha$ transform as the axial vector $(R_x, R_y, R_z)$ under
the unitary operations of the little group. When time reversal itself keeps q
($\mathbf{q} \equiv -\mathbf{q}$: Γ and the other time-reversal invariant
points), or $PT$ does (every q of a centrosymmetric crystal), and the level is
real, its basis can be chosen real, and $L_\alpha = V^T M_\alpha V$ is then
imaginary and antisymmetric: it lies in the antisymmetric square of the irrep
of the level. A level of irrep $\Gamma$ can then carry $l_\alpha$ only if
$\{\Gamma \times \Gamma\}$ contains the irrep that $R_\alpha$ transforms as:

```text
crystod-group --product T1u T1u --pg m-3m --antisymmetric      {T1u x T1u} = T1g       (Rx, Ry, Rz)
crystod-group --product R4+ R4+ --sg Pm-3m --antisymmetric     {R4+ x R4+} = GM4+      (Rx, Ry, Rz)
crystod-group --product E E --pg 4mm --antisymmetric           {E x E} = A2            Rz
crystod-group --product Eg Eg --pg 4/mmm --antisymmetric       {Eg x Eg} = A2g         Rz
```

The acoustic triplet (T1u) at Γ of ScF3 and SrTiO3 carries $-1, 0, +1$ along
every axis, and the R4+ triplet of the octahedral rotation $-0.5, 0, +0.5$; the E
pairs at Γ of BaTiO3 (P4mm) and the Eg and Eu pairs at Γ of Sr3Ti2O7 (I4/mmm)
carry $l_z$ only. A one-dimensional irrep has an empty antisymmetric square, so a
non-degenerate level carries nothing at a time-reversal invariant point, and
nowhere in a centrosymmetric crystal ($PT$ above). At any other q of a crystal
without inversion, a non-degenerate level can carry the components of
$\mathbf{l}$ that are invariant under the operations $g$ that keep q
($\mathbf{l} \to \det(R)\,R\,\mathbf{l}$) and change sign under those that map
q onto $-\mathbf{q}$ (time reversal times such a $g$ keeps q and reverses
$\mathbf{l}$ once more), as in the rules of the magnetic point groups of
[The symmetry constraint on l(q)](#the-symmetry-constraint-on-lq). At K of MoS2 the
operations of $\bar 6$ keep K and $l_z$, and the vertical mirrors and twofold
axes of $\bar 6 m2$ map K onto $-$K and reverse $l_z$: $l_z$ is allowed. Along
Γ-Z of BaTiO3 (P4mm) every operation keeps q, and no component of an axial
vector is invariant under 4mm ($R_z$ transforms as A2): the non-degenerate
bands carry nothing, only the E pairs ($l_z$). Along Γ-X (q along y) $m_x$
keeps q and $l_x$, while $m_y$ and $2_z$ reverse q and $l_x$: only $l_x$.

For a k point whose star has several arms, the square to read is that of the
small irrep (the irrep of the little co-group): the full space-group square
of `--sg` also holds the products of different arms
($\{M5^+ \times M5^+\} = \Gamma_4^+ + M2^+ + M3^+ + M5^+$ in Pm-3m). M5+ and M5-
at M are Eg and Eu of 4/mmm, both with $\{\Gamma \times \Gamma\} = A_{2g}$, so both
can carry $l_z$. The criterion says what symmetry allows, not what a given
crystal does: in ScF3 the M5- pairs carry $\pm 1$, while the M5+ pair
(5.07 THz) moves each of its two F atoms along z only, and an atom that moves
along one line has no angular momentum: $l_z = 0$.

#### Phonon angular momentum and ferroaxial order

A ferroaxial order (J. Hlinka, J. Privratska, P. Ondrejkovic and V. Janovec,
Phys. Rev. Lett. 116, 177602 (2016); T. Nagai, Y. Mochizuki, S. Yoshida and
T. Kimura, J. Am. Chem. Soc. 145, 8090 (2023)) is a static axial vector that
is even under time reversal: a rotation pattern frozen into the structure.
The phonon angular momentum is dynamic and odd under time reversal: it needs a
complex eigenvector, a circular motion. A frozen mode is a real displacement
pattern and carries none. In a proper ferroaxial transition the primary order
parameter, the mode that freezes, transforms as $R_\alpha$ at Γ (GM4+ in Pm-3m,
A2g in 4/mmm), as the axial vector it creates; in an improper one the primary
order parameter is another mode (at Γ or at a zone-boundary point), and the
mode that transforms as $R_\alpha$ follows it as a secondary one. The two are related only through the symmetry the
order leaves: a ferroaxial phase whose point group keeps the inversion (4/m,
$\bar 3$, 6/m) still has $\mathbf{l} = 0$ on every non-degenerate band, while
its degenerate levels can carry $\pm l$ along the axis.

### Rotation weight of the coordination shells (`crystod-phonon --fatband-rotation`)

*Command:* `crystod-phonon --fatband-rotation` — [04-14. Rotation weight as fat bands](crystod-phonon.md#04-14-rotation-weight-as-fat-bands---fatband-rotation)

How much of a phonon is a rigid rotation of the coordination polyhedra, how the
weight is defined on a crystal whose polyhedra share atoms, and which levels
can carry it.

#### Definition

A centre c (an atom) has a shell of ligand atoms $j$ at the positions
$\mathbf{r}_j$ (its nearest ligands up to the largest ratio gap $d_{k+1}/d_k$
among the ligands within 1.6 times its shortest distance, see
[04-14](crystod-phonon.md#centres-and-ligands)); an atom of the sublattice $\kappa$ belongs to $n_\kappa$
shells. For the eigenvector $\mathbf{e}$ of the dynamical matrix at q
(normalized to 1 over the primitive cell; in phonopy's convention the
mass-weighted displacement of atom $\kappa$ in the cell $\mathbf{L}$ is
$\mathbf{e}_\kappa e^{2\pi i \mathbf{q}\cdot(\mathbf{r}_\kappa+\mathbf{L})}$ up to one
global phase) the shell amplitude is the vector $A_c$ with the entries

$$
a_j = n_{\kappa_j}^{-1/2}\, \mathbf{e}_{\kappa_j}\, e^{2\pi i\,\mathbf{q}\cdot\mathbf{r}_j},
\qquad
\sum_c |A_c|^2 = \sum_{\kappa \in \text{shells}} |\mathbf{e}_\kappa|^2 \le 1 ,
$$

so an atom shared by $n$ shells gives $1/n$ of its share to each. In the same
metric (weights $\mu_j = m_j/n_j$) the rigid motions of the shell are the
translations $\tau_\beta = (\sqrt{\mu_j}\,\hat\beta)_j$ and the rotations
$\rho_\alpha = (\sqrt{\mu_j}\,\hat\alpha \times (\mathbf{r}_j - \mathbf{R}_c))_j$
about the centroid $\mathbf{R}_c = \sum_j \mu_j \mathbf{r}_j / \sum_j \mu_j$
(the centre atom is not part of its shell), orthogonal to the translations.
With $L_\alpha = \langle \rho_\alpha | A_c \rangle$, the inertia matrix
$I_{\alpha\beta} = \langle\rho_\alpha|\rho_\beta\rangle$ and the best-fit
rotation $\boldsymbol\theta = I^{+}\mathbf{L}$,

$$
w_c = \mathbf{L}^\dagger I^{+}\mathbf{L} = |P_{\mathrm{rot},c} A_c|^2, \qquad
w_{c,\alpha} = \mathrm{Re}(\theta_\alpha^* L_\alpha), \qquad
w = \sum_c w_c = \mathbf{e}^\dagger W(\mathbf{q})\, \mathbf{e} .
$$

$w$ is the share of the mode (of its kinetic energy) that is a rigid rotation
of the shells, $0 \le w \le 1$, and $w_x + w_y + w_z = w$. With the translation
form $T(\mathbf{q})$ and the shell form $S$ (1 on the atoms in shells),
$S - T - W \ge 0$ is the deformation of the shells. $w = 1$ needs every shell
to rotate rigidly and every atom outside the shells to be at rest. The weight
depends on the set of centres: when the shells of different centres overlap
(Sr and Ti together in SrTiO3, every O in two TiO6 and four SrO12 shells), a
rotation of one kind of polyhedron deforms the other shells and cannot reach 1
(the R5- rotation of the TiO6 octahedra: 1 with Ti alone, 0.333 with Sr and Ti),
so weights from runs with different sets of centres are not comparable. The
axis parts $w_{c,\alpha}$ add up to $w_c$ exactly but are not each a squared
norm: one of them can be slightly negative when $I$ is anisotropic. Where shells share atoms, as the
corner-sharing octahedra of a perovskite, a rotation of one octahedron that its
neighbours do not follow deforms them: the M3+ and R4+ rotations of ScF3 and the
whole rigid-unit branch M-R have $w = 1$, while X5+ and M5+, in which only one
of the two F pairs of a rotation moves, have $w = 1/2$. A collinear shell (two
ligands) has an inertia matrix of rank 2 and no rotation about its own axis
($I^{+}$ is the pseudo-inverse).

A degenerate level (found by symmetry as for the angular momentum, see
[The projected operator of a degenerate level](#the-projected-operator-of-a-degenerate-level))
gets $\mathrm{Tr}(V^\dagger W V)/d$, the same for every member and independent
of the basis inside the level. The definition is not the projection of the mode
onto the span of the Bloch sums of single-shell rotations: that projection gives
1 to a half rotation such as X5+ of ScF3, which deforms the octahedra.

#### Which levels can carry a rotation weight

$W(\mathbf{q})$ commutes with the operations of the little group of q (the
selection of the centres is symmetric: equal distances are never split), so its
range, the Bloch sums of the shell rotations, is an invariant subspace. It
transforms as the representation induced from the axial vector
$(R_x, R_y, R_z)$ on the sites of the centres, restricted to q. A level whose
irrep does not occur in it has $w = 0$ exactly. In ScF3 (Sc on 1a of Pm-3m) the
shell rotations transform as GM4+ at Γ and as R4+ at R: no phonon of ScF3 at Γ
is GM4+, so every level at Γ has weight 0, while the R4+ triplet is the rigid
rotation. In Ca3Ti2O7 (I4/mmm, Ti on 4e, site symmetry 4mm, where $R_z$
transforms as A2 and $(R_x, R_y)$ as E) only the GM5+ and GM5- pairs (Eg and
Eu) have a weight at Γ, about x and y. The weight says how much of a mode is a
rigid rotation of the shells; it does not say that a transition driven by that
mode is ferroaxial: the frozen pattern of an R4+ rotation transforms as R4+,
not as an axial vector at Γ
(see [Phonon angular momentum and ferroaxial order](#phonon-angular-momentum-and-ferroaxial-order)).

## crystod-mag: magnetic structures

Background for the [crystod-mag](crystod-mag.md) page (sections 05-02 to 05-04). The magnetic isotropy subgroups of `--parent` are described in [Order parameters and isotropy subgroups](theory-isotropy-subgroups.md).

### Spin bases as axial-vector SALCs (crystod-mag)

*Command:* `crystod-mag -c POSCAR --element EL --qpoint q` — [05-02. Symmetry-adapted spin bases](crystod-mag.md#05-02-symmetry-adapted-spin-bases)

How `crystod-mag` turns the spins on the sites of one element into
symmetry-adapted bases: which representation the spins carry, how the copies
of an irrep are split into the ferromagnetic dipole and the higher magnetic
multipoles, how complex or two-dimensional irreps get real partners, and
which combined directions of a basis are exported.

#### The axial-vector representation of the spins

`crystod-mag` treats the spins on the sites of a magnetic element as
axial-vector degrees of freedom and decomposes them into space-group irreps
at a q point by projection — a complete, symmetry-exhaustive enumeration of
the ferromagnetic and antiferromagnetic arrangements, following the
cluster-multipole / symmetry-adapted multipole moment (SAMM) framework of
M.-T. Suzuki *et al.* [PRB **95**, 094406 (2017); PRB **99**, 174407 (2019)].
The construction is the SALC projection used elsewhere in CrystOD
([From irreps to basis functions: the projection operator](#from-irreps-to-basis-functions-the-projection-operator))
with the Cartesian part replaced by `det(R) R`, since spins are axial
vectors; irrep labels come from spgrep + the bundled ISO-IR (ISOTROPY,
Miller-Love) tables as usual
([Irrep labels and the frame of a structure](#irrep-labels-and-the-frame-of-a-structure)).

#### Separating the FM dipole from the higher spin multipoles

Within a multiply-occurring irrep the unique net-moment (dipole) combination is
split off from the net-zero (higher-multipole) ones; this needs every copy of
the irrep in the same real partner basis, so a two-dimensional irrep that
spgrep gives in a complex basis (the E irreps of trigonal and hexagonal
crystals, GM5+ of rutile) is first brought to a real form, and the partners of
all copies are turned together onto directions that a two-fold axis or a
mirror fixes (for an in-plane E irrep the a axis of the hexagonal cell, x of
a standard cell, and the direction perpendicular to it, in the 321 and the
312 settings alike), as `crystod-phonon --vibration` chooses the
displacement partners.

For Cr2O3 (R-3c, the rhombohedral primitive cell with the hexagonal c axis
along z), the orders with the moments in the plane belong to the
two-dimensional irreps GM3+ and GM3-. Their partners are taken along the
two-fold axis of R-3c that lies along a (x of this cell) and perpendicular to
it (y), the same pair for every copy of an irrep, so the FM dipole separates
from the AFM orders and every arrangement keeps a monoclinic group with that
two-fold axis (the table is in section
[05-03](crystod-mag.md#05-03-magnetic-space-groups-and-collinear-classes---classify-only)
of `crystod-mag`).

#### Real partners of merged complex pairs and repeated irreps

A one-dimensional complex irrep and its conjugate are merged into one real
two-dimensional space under their pair label (`GM3+GM4+(2)`, the label
`crystod-group --parent` prints), at q = 0 and at the other
time-reversal-invariant q points (`Z3+Z4+(2)`); its partners are the real and
imaginary parts of the complex basis vector, the real partners that
`crystod-phonon --vibration` gives the two members of the pair.

At q = 0 every AFM basis vector has a zero net moment (the magnetic table of
`crystod-mag` closes with the sentence `All AFM bases satisfy sum_i S_i = 0`).
Two cases need more than one FM row per irrep or a merged irrep:

- A one-dimensional complex irrep and its conjugate (the little co-group
  is 3, -3, 4, -4, 4/m, 6, -6, 6/m, 23 or m-3, for example GM3+ and GM4+
  of P4/m) carry the same real spin arrangements: time reversal joins
  them into one physically irreducible real space of dimension two. They
  are listed once under their pair label, `GM3+GM4+(2)`, the label that
  `crystod-group --parent` prints for the same pair, and each copy has
  two real partners, the real and imaginary parts of the complex basis
  vector (the real partners `crystod-phonon --vibration` gives the two
  members). Every operation acts on the two partners as a rotation, so no
  symmetry element fixes a direction in the space, and the partners
  follow a convention instead: the net moment of the first partner of the
  FM dipole copy lies along the a axis (x of a standard cell) and that of
  the second perpendicular to it, in tetragonal, trigonal and hexagonal
  crystals alike; the first partner of an AFM copy carries as much
  of its moments along the a axis as it can (then along the direction
  perpendicular to a and c, then the third axis). The net moments are
  separated on the complex copies, so the pair has at most one FM dipole
  copy and net-zero AFM copies. A note under the table names every merged
  pair. The same pairs are merged at the other time-reversal-invariant q
  points (`Z3+Z4+(2)` at Z of P4/m), where the irreps of a pair can also
  be two-dimensional: each copy then gives one real four-dimensional space
  under the pair label, the real parts of its partners followed by the
  imaginary parts (`A5A6(4)` for Zn at A of ZnO, P6_3mc).
- An irrep that occurs more than once in a single moment (the moments
  perpendicular to the two-fold axis of a monoclinic crystal, any moment
  of a triclinic one) has one FM row per allowed axis: the uniform moments
  along the a axis, the direction perpendicular to a and c, and the third
  axis of that frame (the Cartesian axes of a triclinic cell), projected
  onto the irrep. The AFM rows are the rest of the space, each with its
  moments along one of those axes where symmetry keeps the axes apart.

#### Multipole ranks of the spin bases

Multipole ranks (dipole, quadrupole, octupole, ...) are assigned
representation-theoretically from the parity-resolved angular-momentum
characters (Suzuki's Table III logic): the rank-p magnetic multipole
transforms as angular momentum p with parity (-1)^(p+1) under inversion.

For the Mn3Ir-type Ni 3c cluster of AlNi3 this yields
`9 dims = 2 x GM4+(3) + GM5+(3)`: the GM4+ (T1g) cluster dipole (FM), the GM4+
(T1g) cluster octupole (AFM: the experimentally realized 120-degree structure of
Mn3Ir, which shares the irrep with the dipole and hence allows the anomalous
Hall effect), and the GM5+ (T2g) cluster octupole (AFM). Every AFM basis
satisfies `sum_i S_i = 0` exactly. FM and AFM refer to the net moment; the
copies of an irrep are named after the ranks at which it occurs among the
magnetic multipoles, lowest first: dipole (rank 1, the FM copy), quadrupole
(rank 2), octupole (rank 3), hexadecapole (rank 4), ... In a centrosymmetric
crystal the even ranks belong to the irreps odd under inversion, so an AFM
basis is not always an octupole or higher: the in-plane orders of Cr2O3 are
`GM3-(2) [AFM, quadrupole]` (section
[05-03](crystod-mag.md#05-03-magnetic-space-groups-and-collinear-classes---classify-only)
of `crystod-mag`).

#### Combined order-parameter directions of the spin bases

The components of a two- or three-dimensional basis are the (a,0) / (a,0,0)
directions of its order parameter. The (a,a) / (a,a,0) direction is exported
as well, as the equal-weight combination of two components, wherever
symmetry singles it out: when the operations that keep the combined
arrangement (time reversal included) fix no other direction of the basis, so
that it has an isotropy subgroup of its own. A three-dimensional `x`/`y`/`z`
basis also gets `111` (x + y + z), the
(a,a,a) direction; another three-dimensional basis gets its first
singled-out pair and the sum of the three when singled out (the examples are
tabulated in section [05-02](crystod-mag.md#05-02-symmetry-adapted-spin-bases) of
`crystod-mag`).

In a tetragonal crystal (a,0) and (a,a) are the two special directions of an
E irrep; in a hexagonal or trigonal one the two components `x` and `y`
already are (x + y is a general direction there), and in the groups m-3 and
23 the symmetry of x + y fixes the whole (a,b,0) plane, so nothing is added.
In AlNi3 the GM5+ octupole gives P4'/mm'm along `z`, Cmm'm' along `110` and
R-3m along `111`: of the three, it allows a net magnetization (along [110])
only in the `110` arrangement. The signs of the components are fixed one by
one, so a combination may come out as another domain of the same group: the
`111` GM4+ octupole of AlNi3 allows a net magnetization along [11-1], and the
`x` octupole of TiO2 (spins along x, a d-wave altermagnet) along y. The
test does not depend on the direction tags, so an input cell rotated about
c gives the same arrangements under order-parameter names (rutile rotated
by 30 degrees: `aa` for `x`, the same Pnn'm'). Only singled-out
arrangements are added: where the components of a `comp<N>` basis are not
the (a,0,0)-type partners, fewer combinations come out (none for the Se
GM4+ of Rb3AsSe16, Fd-3), never a general direction.

### Magnetic space groups and collinear classes of spin arrangements (`crystod-mag --classify-only`)

*Command:* `crystod-mag -c POSCAR --element EL --qpoint q --classify-only` — [05-03. Magnetic space groups and collinear classes](crystod-mag.md#05-03-magnetic-space-groups-and-collinear-classes---classify-only)

How the columns of the magnetic table of `crystod-mag` are obtained: the
magnetic space group of an arrangement and its symbols, the macroscopic
responses its point group allows, and the rules that make a collinear
arrangement a ferromagnet, a ferrimagnet, an antiferromagnet or an
altermagnet.

#### Magnetic space group types and BNS symbols in crystod-mag

`magnetic space group` is the group of the arrangement as spglib finds it
(axial moments, `get_magnetic_symmetry_dataset`), written with its
Belov-Neronova-Smirnova (BNS) symbol and number (`P4_2'/mnm'`, 136.499;
the symbol from the pymatgen table, the number from spglib) and its type:
I, no operation with time reversal; II, the grey group of a non-magnetic
crystal; III, half of the operations combined with time reversal (primed);
IV, a lattice translation combined with time reversal (the subscript of
the lattice letter, `P_I`, `C_c`, `R_I`). The operations are counted in
the magnetic cell. `MagneticGroupInfo.og_number` holds the
Opechowski-Guccione number.

#### Magnetic point group from the BNS symbol

`magnetic point group` is derived from the BNS symbol: the lattice letter
and its subscript are dropped, glides (a, b, c, n, d, e) become m, screw
axes become plain rotations (`4_2'` becomes `4'`), every prime is kept,
and a type II or IV group is the point group followed by `1'`
(`P_I4/mnc` gives `4/mmm1'`). The symbol is then checked against the
operations: the group it generates must have the same rotations with the
same time-reversal flags (a symbol that disagrees is printed with `?`;
the derivation is tested on all 1651 magnetic space groups).

#### UNI symbols of the magnetic space groups

`UNI symbol` (and the `MSG (UNI)` column of the table) is the unified
symbol of B. J. Campbell, H. T. Stokes, J. M. Perez-Mato and
J. Rodriguez-Carvajal, Acta Cryst. A78, 99 (2022), in the same standard
BNS setting. It is the BNS symbol with the generator of {1, 1'} after a
period: `Pnma.1` (type I, still a magnetic group), `Pnma.1'` (type II),
unchanged for type III (`P4_2'/mnm'`). A type IV group moves the BNS
lattice subscript onto the time-reversal generator as its anti-translation
and adds the family space group (the group of the non-magnetic degrees of
freedom) in brackets, oriented along the axes of the BNS cell: `P_I4/mnc`
is `P4/mnc.1'_I[I4/mmm]`, `R_I-3c` is `R-3c.1'_c[R-3m]` (`c` = (0,0,1/2) on
hexagonal axes), and an `r` marks a family group rotated by 45 degrees
about the tetragonal axis (`I4/mcm.1'_c[rP4/mmm]`). The `1'` makes plain
that the point group of a type IV group is grey, which the BNS and
Opechowski-Guccione symbols hide. The point group follows the same rule:
`mmm.1`, `4/mmm.1'`, `4'/mmm'`. The symbols come from the ISOTROPY
Software Suite (`crystod/magnetic_unified.txt`, identical to Table S2 of
the paper); `MagneticGroupInfo.uni_symbol` and `.uni_point_group` hold
them, and `uni_number` is spglib's serial number (1-1651), not related to
the UNI symbol.

#### Macroscopic responses allowed by a magnetic point group

`allowed by symmetry` lists what the MPG allows: the net magnetization (a
time-odd axial vector, Jahn symbol `aeV`) with its direction in the
Cartesian axes of the input cell (`along z`, `in the xy plane`,
`any direction`, `none`), the electric polarization (a time-even polar
vector, `V`: allowed when the point group of the spatial parts is polar,
so `-1'` forbids it; marked `(induced by the spin order)` when the crystal
without spins is not polar), and the numbers of independent components of the
linear magnetoelectric tensor (`aeV2`, `P_i = alpha_ij H_j`) and of the
piezomagnetic tensor (`aeV[V2]`, `M_i = Lambda_ijk sigma_jk`), computed as
in section 02-21 of [crystod-group](crystod-group.md) with the time-reversal
flag of every operation. Symmetry decides what is allowed, not how large
it is: an allowed response can be small. An AFM basis vector that shares
its irrep with the FM dipole (the GM4+ octupoles of AlNi3) allows a net
magnetization by symmetry although its own moments add up to zero.

#### Collinear classification: ferromagnets, antiferromagnets and altermagnets

`collinear order` classifies a collinear arrangement from the signs of its
moments along their common axis: the operations of the space group of the
non-magnetic crystal, combined with every lattice translation inside the
magnetic cell, either keep the sign pattern, reverse it (exchange the two
sublattices), or do neither. A nonzero net moment gives a ferromagnet
(all signs equal) or a ferrimagnet; a compensated arrangement with no
exchanging operation is listed as `compensated, sublattices not related by
symmetry`; if a pure translation exchanges the sublattices, the order is a
conventional antiferromagnet (`T tau`), as it is if the inversion does
(`P T`): the bands stay spin degenerate in the nonrelativistic limit.
When only rotations or mirrors (proper or improper, with or without a
fractional translation) exchange the sublattices, the order is an
altermagnet.

#### Altermagnet wave type and spin-degenerate planes

The altermagnet wave type follows L. Smejkal, J. Sinova and T. Jungwirth,
Phys. Rev. X 12, 031042 (2022): with `chi_A(R) = +1` on the rotation parts
that keep the pattern and `-1` on those that exchange the sublattices, the
wave is the lowest even `l` (2, 4, 6: d, g, i) at which `chi_A` occurs in
the angular-momentum representation `D_l`. The lowest-order spin splitting
allowed by symmetry has the form of the polynomials of that degree with `p(R k) = chi_A(R) p(k)` (`k_x k_y` for
rutile, `k_x k_z (k_x^2 - 3 k_y^2)` for the g-wave hematite order), in
the Cartesian axes of the input cell. The spin-degenerate planes are those
fixed by a mirror or a two-fold rotation that exchanges the sublattices
(both give the same plane, because the nonrelativistic bands satisfy
`E(k) = E(-k)`); lines along the axes of the other exchanging rotations
are listed when they do not lie in one of the planes.

#### Two frames in one row of the magnetic table

Two frames meet in one row. The MSG and MPG symbols are those of the
standard BNS setting (pymatgen's table), whatever the orientation of the
input cell; the net magnetization, the spin-splitting polynomials and the
degenerate planes are given in the Cartesian axes of the input cell. A row
`Pnn'm' ... mm'm' ... along y` is therefore consistent: the standard
setting of Pnn'm' allows a moment along its own x axis, which is y of the
input cell.

#### Magnetic groups that spglib does not identify

When spglib finds the operations of an arrangement but cannot identify
the group in the cell given, the cell is re-expressed by its Niggli- and
Delaunay-reduced bases and a few sheared bases of the same lattice; if no
basis is identified, the line reads `magnetic space group: not identified
by spglib (N operations, M with time reversal)`, the MSG, type and MPG
cells of the table hold `-`, and the responses and the class are still
computed from the operations.

#### Moment directions versus sign pattern

The MSG and MPG use the actual moment directions, as a relativistic
(spin-orbit coupled) description requires; the class uses only the sign
pattern, as in the nonrelativistic spin-group description of altermagnets.
The two answer different questions: in MnO2 (Pnnm) the antiparallel pair
along z has the type I group Pnnm and along x the type III group Pnn'm'
(standard setting; here it allows a net magnetization along y of the input
cell), while both are d-wave altermagnets (the table is in section
[05-03](crystod-mag.md#05-03-magnetic-space-groups-and-collinear-classes---classify-only)
of `crystod-mag`).

#### Real spin field of the magnetic cell at q != 0

The classification refers to the real spin field of the magnetic
cell, with the global phase fixed as in the VESTA export; the
`* Magnetic cell *` block says so. The spin of site j in the cell at lattice
translation T is `Re(w_j exp(2 pi i q.T))`, where w_j includes the Bloch factor
`exp(2 pi i q.x_j)` of the site position (the lattice gauge, as in
`crystod-phonon --modulation`), so every arrangement transforms like its
irrep whatever the positions of the sites. For q != 0 the MSG depends on the
global phase convention of the real field.

#### Operations kept and broken as an order-parameter condensation

`crystod-mag --show-operations` lists the operations of the paramagnetic
group G + theta G that an arrangement keeps and breaks. For the Cu site of
La2CuO4 (I4/mmm) with the moments along c (the GM3+ dipole, magnetic space
group I4/mm'm'), the kept operations are the elements where the order
parameter, the time-odd irrep mGM3+ (A2g in 4/mmm, with theta acting as -1),
equals +1: {R|t} where the character of A2g is +1 and {R|t}' where it is -1.
The breaking
I4/mmm1' -> I4/mm'm' is the condensation of this one-dimensional order
parameter, as the ferroelectric P4mm of BaTiO3 is that of GM4- (a,0,0) in
Pm-3m1'. Where q != 0 an operation can be kept both ways, `{R|t}` with a
translation of the magnetic cell and `{R|t}'` with an anti-translation (type
IV); a note line says so. The kept operations are those of the magnetic
space group found by spglib, each matched to the operation of the crystal
with the same rotation and a translation that differs by a lattice vector.

### Phonon angular momentum near Gamma (`crystod-mag --phonon-angular-momentum`)

*Command:* `crystod-mag -c POSCAR --element EL --qpoint q --phonon-angular-momentum` — [05-08. Phonon angular momentum near GM](crystod-mag.md#05-08-phonon-angular-momentum-near-gm---phonon-angular-momentum)

What the magnetic point group of a spin arrangement says about the angular
momentum of the phonons near Γ: which components can be nonzero, how they
vary with the wavevector to lowest order, and where they must vanish. The
answer needs the point group only; no force constants and no Wyckoff
positions enter.

#### The symmetry constraint on l(q)

The angular momentum of a phonon branch at wavevector q (L. Zhang and Q. Niu,
Phys. Rev. Lett. 112, 085503 (2014)) is
$\mathbf{l}(\mathbf{q}) = \hbar\,\sum_\kappa \boldsymbol{\epsilon}_\kappa^\dagger(\mathbf{q})\,\mathbf{M}\,\boldsymbol{\epsilon}_\kappa(\mathbf{q})$
with $(M_i)_{jk} = -i\,\varepsilon_{ijk}$: a real axial vector that changes
sign under time reversal. An operation $g = (R, t)$ of the magnetic point group
($t$ = 1 when it carries time reversal, $s = (-1)^t$) maps the branch at
$\mathbf{q}$ onto the branch at $A_g\mathbf{q}$ and its angular momentum onto
$B_g\mathbf{l}$, with

$$
A_g = s\,R, \qquad B_g = s\,\det(R)\,R, \qquad
\mathbf{l}(A_g\mathbf{q}) = B_g\,\mathbf{l}(\mathbf{q}) \quad \text{for every } g .
$$

Time reversal alone gives $\mathbf{l}(-\mathbf{q}) = -\mathbf{l}(\mathbf{q})$,
the inversion alone $\mathbf{l}(-\mathbf{q}) = +\mathbf{l}(\mathbf{q})$, and
their product $PT$ ($A = 1$, $B = -1$) gives $\mathbf{l} = 0$ at every q.

#### The q-polynomial reading: wave type of each component

Near Γ every component is expanded in homogeneous polynomials of q. For each
degree $n$ the vector fields $\mathbf{F}(\mathbf{q})$ of degree $n$ that obey
$\mathbf{F}(A_g\mathbf{q}) = B_g\mathbf{F}(\mathbf{q})$ form a linear space
$V_n$; `crystod-mag` finds it as the common null space of the maps
$\mathbf{F} \mapsto \mathbf{F}\circ A_g - B_g\mathbf{F}$, in the basis
$\sqrt{n!/(a!\,b!\,c!)}\; q_x^a q_y^b q_z^c$ in which every substitution
$\mathbf{q} \to A\mathbf{q}$ is an orthogonal matrix (so the null space is
separated from the rest by singular values of order one). For the component
$l_i$ the wave type is the lowest $n_i$ at which some field of $V_n$ has a
nonzero $i$-th component: s, p, d, f, g, h, i, j for $n_i = 0, \dots, 7$
(searched up to degree 9). The printed polynomials span the $i$-th components
at that degree, in the Cartesian axes of the input cell.

When every operation maps $\mathbf{e}_i$ to $\pm\mathbf{e}_i$ (the
component along the moments of a collinear magnet, or z of a uniaxial
group), $l_i(\mathbf{q})$ is a basis function in q of the one-dimensional
representation $\chi_i(g) = s\,[\det(R)\,R]_{ii}$, the representation of the
time-odd axial vector component $M_i$: the wave type is then the lowest $l$
of a q-polynomial carrying $\chi_i$. The general rule above also covers the components that the
operations mix (the in-plane components of a hexagonal group), which are read
one at a time. Degree 0 is a constant field: a component has $n_i = 0$
exactly when the net magnetization the group allows has a component along
$\mathbf{e}_i$ (the s-wave, "ferroaxial" case).

#### Lowest degree versus enforced nodal planes

A plane through Γ with normal $\mathbf{n}$ is a node of $l_i$ when one
operation fixes the plane pointwise ($A_g$ the reflection
$1 - 2\mathbf{n}\mathbf{n}^{\mathsf T}$) and reverses $\mathbf{e}_i$
($B_g\mathbf{e}_i = -\mathbf{e}_i$): on the plane $l_i = -l_i$. Two kinds of
operation do this: a mirror without time reversal whose plane contains
$\mathbf{e}_i$, and a two-fold rotation with time reversal ($2'$) along
$\mathbf{n}$ when $\mathbf{e}_i \parallel \mathbf{n}$. These pinned planes are
all that the `planes` column counts, and they can be fewer than the degree
(the wave letter): the remaining nodes of the leading polynomial are then
curved, or planes whose position symmetry does not fix, because an operation
can force a sign change without fixing a plane. The group $4'$ allows $l_z \sim q_z$ (p-wave) with no enforced plane
($4'$ maps $q_z \to -q_z$ and $l_z \to -l_z$); $-6'm'2$ has $l_z \sim
q_y(3q_x^2 - q_y^2)$, f-wave, again with no enforced plane; $4'/m$ allows the
two-dimensional d-wave space $q_x^2 - q_y^2$, $q_x q_y$ with no plane. Both
numbers are therefore printed. The rutile altermagnet ($4'/mmm'$, moments along
z) has $l_z \sim q_x q_y$ with the two planes (100) and (010); the grey group
$6mm1'$ of a polar hexagonal crystal has the j-wave
$l_z \sim q_x q_y q_z (3q_x^4 - 10q_x^2q_y^2 + 3q_y^4)$ with seven planes.

#### Parity, P T and what symmetry does not tell

$PT$ in the group makes every component vanish (`none (P T)`): the grey
group of a centrosymmetric crystal and every arrangement whose magnetic point
group keeps $PT$ (the conventional $PT$ antiferromagnets). Without $PT$, the
inversion alone forces even degrees ($\mathbf{l}(-\mathbf{q}) =
\mathbf{l}(\mathbf{q})$), time reversal alone odd degrees; with neither, both
can occur, and every degree from the lowest upward may appear, so "even-wave"
or "odd-wave" then describes the leading term only. Once a degree $n$ is allowed, $n + 2, n + 4, \dots$ are allowed
too (times $|\mathbf{q}|^2$). `crystod.mag.phonon_angular_momentum_degrees`
lists every allowed degree; the $N$-th order response of an angular-momentum
current to a temperature gradient needs degree $N + 1$.

Symmetry fixes the forms, not the magnitudes. Ordinary force constants are
time-reversal even, so the phonons of a magnet computed from them have the
symmetry of the grey group of the crystal: $\mathbf{l}(-\mathbf{q}) =
-\mathbf{l}(\mathbf{q})$, only odd degrees, and only the forms of the
`paramagnetic` row of the table. The even-degree textures of a magnet, and
every form beyond the paramagnetic row, need a time-reversal-odd term in the
lattice dynamics (spin-phonon coupling, a magnon-phonon hybridization, a
molecular Berry curvature); how large they are is a question for that term,
not for symmetry.

#### Relation to the altermagnet wave of the spin splitting

The spin splitting of an altermagnet is classified by the spin group (spin
and lattice rotated independently), the phonon angular momentum by the
magnetic point group (spin and lattice rotated together). For a collinear
arrangement with the moments along z, an operation $R$ of the crystal that
maps z to $\pm$z enters the magnetic point group primed exactly when
$\chi_A(R)\,[\det(R)R]_{zz} = -1$, so $\chi_z(g) = \chi_A(R)$: on these
operations the character of $l_z$ is the sign pattern of the altermagnet
classification, and the even-degree forms agree. When every operation of the
crystal keeps the moment axis and the crystal is centrosymmetric (z of rutile,
of NiAs-type CrSb or MnTe), the two textures are the same: d-wave $q_x q_y$
and $k_x k_y$ for rutile, g-wave for the NiAs type. They part ways otherwise.
The magnetic point group has no spin-only operation that forces even parity,
so without inversion an odd-degree form of lower degree can come first (an
f-wave phonon texture in a g-wave altermagnet is possible); and the operations that
do not keep the moment axis (the in-plane directions of a tetragonal or
hexagonal crystal, any axis of a cubic one) stay in the spin group but leave
the magnetic point group, which can then allow more: the GM5+ octupole of
rutile with the moments along x is a d-wave altermagnet, but its magnetic
point group $m m' m'$ allows a net magnetization along y, and $l_y$ is s-wave.

#### Two-dimensional systems

For a layer, `phonon_angular_momentum(..., plane_normal=n)` restricts q to the
plane perpendicular to $\mathbf{n}$: the polynomials are in the two in-plane
coordinates, every operation must map $\mathbf{n}$ to $\pm\mathbf{n}$
(ValueError otherwise), and the nodes are lines: an operation that acts on the
plane as a reflection in a line (a mirror containing $\mathbf{n}$, or a
two-fold rotation in the plane) and reverses $\mathbf{e}_i$. An operation that
acts on the plane as the identity can kill a component outright: the mirror
of the layer itself forces $l_x = l_y = 0$, a $2'$ along the normal forces
$l_z = 0$. The wave type of a layer can differ from that of the bulk group:
$4'$ gives the d-wave $l_z \sim q_x^2 - q_y^2$, $q_x q_y$ in two dimensions
($q_z$ is gone) but the p-wave $q_z$ in three; $3m1'$ gives f-wave and $m1'$
p-wave in both.

### Spin bases on several elements (`crystod-mag --element A B`)

*Command:* `crystod-mag -c POSCAR --element A B --qpoint q` — [05-09. Several magnetic elements](crystod-mag.md#05-09-several-magnetic-elements---element-a-b---superpose)

#### Direct sum over the orbits and copies of one irrep

The sites of different elements are never exchanged by an operation of the
crystal, so the spin representation on the sites of several elements is the
direct sum of the representations on the separate orbits,
$\Gamma = \bigoplus_e \Gamma_e$, and every element is decomposed on its own
(the element-pure bases, exactly the single-element runs). An irrep that occurs
on two elements, or twice on one, has several copies; each copy is an
injective intertwiner $T_c$ from the order-parameter space $V$ of the irrep
into the spin space, $g\,T_c(\eta) = T_c(D(g)\,\eta)$ with the same matrices
$D(g)$ for all copies. `crystod-mag` checks this on the basis rows of every
copy: the map $T$ with $D_c(g)\,T = T\,D_1(g)$ is found as a null space, and is
the identity when the rows of the two copies carry the same matrices (a
signed permutation such as $(-x, y, z)$ means one row was built with the
opposite sign convention).

#### The same-direction rule and why the table is complete

A superposition of copies along one order-parameter direction $\eta$ with real
amplitudes $a_c$, $S = \sum_c a_c\,T_c(\eta)$, is fixed by an operation $g$ of
the grey group exactly when $D(g)\,\eta = \eta$: the images of the different
copies lie in independent subspaces and every $T_c$ is injective, so
$g S = S$ needs $T_c(D(g)\eta) = T_c(\eta)$ for every $c$ with $a_c \ne 0$. The
magnetic space group of the superposition is therefore the stabilizer of the
direction, the group of each copy alone, as soon as one amplitude is nonzero.
The table irrep x direction -> magnetic space group of the single-element runs
is complete as far as symmetry goes; adding copies along the same direction
gives no new group, only other moments (and so another collinear class:
ferromagnet, ferrimagnet, compensated). Copies along different directions, or
bases of different irreps (`--superpose`), give in general a smaller group,
the intersection of the stabilizers. What symmetry does not fix are the
relative amplitudes (and, at a q that is not time-reversal invariant, the
relative phases) of the copies: these are energetic questions.

#### Two elements versus one

Because two different elements are never related by symmetry, a picture that
looks the same can belong to different groups: in a Lieb lattice with Al and B
on the two edge sites (Pmmm), Al up and B down has the group Pm'm'm of Al up
and B up (a compensated arrangement whose sublattices are unrelated, with a
net magnetization allowed by symmetry); with Al on both edge sites (P4/mmm) the
four-fold rotation exchanges them and the same up-down pattern is the d-wave
altermagnet P4'/mm'm.

## crystod-md: molecular-dynamics trajectories

Background for the [crystod-md](crystod-md.md) page (sections 06-01 and 06-03).

### Atomic displacement parameters from an MD trajectory (`crystod-md --adp`)

*Command:* `crystod-md --adp` — [06-01. ADPs from an MD trajectory](crystod-md.md#06-01-adps-from-an-md-trajectory---adp)

How `crystod-md --adp` turns a supercell trajectory into the
symmetry-constrained ADPs of the unit-cell sites, why the site-symmetry
constraints are imposed with a metric-weighted projector, and how its output
compares with that of the script it is based on.

#### Folding and averaging an MD trajectory onto unit-cell sites

The workflow: the supercell trajectory is folded and grouped into unit-cell
sites (`--grouping-tolerance`, default 0.1, sets how far an atom may sit from
its site and still be grouped with it), the space group of the time-averaged
unit cell is detected with spglib (`--tolerance`, also default 0.1, a
Cartesian distance in Angstrom; the same distance selects the site-symmetry
operations of each site and maps every site onto its asymmetric-unit
representative), the per-atom displacement covariances are rotated into the
asymmetric-unit representatives and averaged over all symmetry-equivalent
atoms and MD steps, and site-symmetry constraints (e.g.
`U11=U22=U33, U12=U13=U23=0` on a cubic site) are enforced by projection.
Atoms that cannot be mapped onto their representative within `--tolerance`
are left out of the statistics and named, with their 1-based XDATCAR atom
numbers, in a `WARNING: N atom(s) could not be mapped ...` line of the
`* Trajectory unwrapping *` block.

#### Site-symmetry projector of the ADP tensor

The projection acts on the CIF components `U^ij` through
`M = N*^-1 R N*` with `N* = diag(|a*_1|, |a*_2|, |a*_3|)`, so an isotropic
tensor stays isotropic in every cell, the primitive cells of body-centred
tetragonal and orthorhombic lattices included (an atom on the 4/mmm site of
a bct primitive cell gets `U11=U22, U13=U23`, an isotropic tensor there
having nonzero `U23`, `U13` and `U12`); conventional cells and F-, C-centred,
rhombohedral and bcc primitive cells have `M = R`. The
constraint text lists only relations the projector imposes (`Uij=0`,
`Uij=Ukl`, `Uij=-Ukl`); a site constrained only by relations such as
`U12 = U22/2` (a two-fold axis along a of a hexagonal cell) reads
`general linear constraints only`, and one without constraints
`no constraint`.

#### Comparison of `crystod-md --adp` with xdatcar_to_adp.py

`crystod-md --adp` is based on `script/xdatcar_to_adp.py` by Ko Sato, with a
fast built-in parser in place of the pymatgen reader. For the ScF3 example of
section [06-01](crystod-md.md#06-01-adps-from-an-md-trajectory---adp) the two write the
same CIF below the comment line (the script's reads
`# generated using xdatcar_to_adp.py`); the matrices `M`, the constraint text,
the tolerance in Angstrom, the WARNING and the `Ueq` of the written tensor
are CrystOD's (the script prints 0.005476 and 0.023485 in the `Ueq` column).

### Mode amplitudes of an MD trajectory (`crystod-md --project`)

*Command:* `crystod-md --project` — [06-03. Mode projection of an MD trajectory](crystod-md.md#06-03-mode-projection-of-an-md-trajectory---project)

What the amplitude Q of `crystod-md --project` is and how it compares with
the amplitudes of the other commands, how the projection was checked, what
its statistics measure, what they show for the ScF3 run, and the sum rule
that closes the projection.

#### The mode amplitude Q of an MD frame

Each row of a mode space is expanded on the supercell
(`SymmetryOnlyVibrations.get_supercell_displacements`, the Bloch factor of
every atom included) into a real pattern p, normalized over the whole
supercell, and

    Q(t) = p_hat . u(t) / sqrt(N),     p_hat = p / |p|,   N = n1 n2 n3,

with u(t) the Cartesian displacements of all atoms (after the drift removal
below). Q is the displacement norm per parent primitive cell carried by the
pattern. At a time-reversal invariant q (2q a reciprocal lattice vector:
GM, R, M, X of Pm-3m) it is the amplitude of
`crystod-phonon --modulation --amplitude` and `--vibration`. The R4+
structure that `--modulation --amplitude 0.3` writes on 2x2x2
(`example/04-07_modulation/ScF3_Pm-3m/POSCAR_I4mcm_3`), read as a one-frame
trajectory, gives

```
...
* Mode projection at R (1/2, 1/2, 1/2) *
irrep   space  component  <Q> (A)  sqrt<Q^2> (A)  <|Q|> (A)  ratio  kurtosis  n_eff  shape
R4+(3)  3      1          0.00000  0.00000        0.00000    -      -         -      zero
R4+(3)  3      2          0.00000  0.00000        0.00000    -      -         -      zero
R4+(3)  3      3          0.30000  0.30000        0.30000    1.000  -         -      n/a
...
```

The AMPLIMODES amplitude of `crystod-group --supergroup-cif` is normalized
in the primitive cell of the distorted structure instead: for an irrep it is
sqrt(size) times the norm of its Q over all components and all arms of the
star, with size the size of that cell in parent cells, so Q sqrt(size) when a
single component is nonzero. The same structure gives
`R4+ ... 140 I4/mcm 1 0.4243`, 0.3 sqrt(2); a structure with several
components or arms of one irrep, such as the M3+ of Im-3 frozen on three
arms with 0.3 each (size 4), gives sqrt(4 x 3 x 0.3^2) = 1.0392. At a q that
is not time-reversal invariant the rows are complex Bloch waves; each row e
gives the two real patterns of e and of i e (components `1c`, `1s`), and
since q and -q span the same real patterns, only one of the pair is
projected (`--qpoint all` keeps the first of each pair; a -q given
explicitly is reported as skipped). A modulation frozen there with
`--modulation --amplitude A` gives A/sqrt(2) as the norm of Q over its `c`
and `s` components (the rms per-cell displacement norm of the frozen wave);
for instance a phonon mode at (1/4, 1/4, 1/4) frozen with
`--amplitude 0.3` on 4x4x4 ScF3 gives sum Q^2 = 0.045 = 0.3^2/2.

#### Synthetic check of the MD mode projection

`make_xdatcar.py` in the example directory (`example/06-03_md_projection`) freezes
R4+ component 1 as 0.3 sin(2 pi t/50) A and the M3+ pattern at
M (1/2, 1/2, 0) as 0.17 cos(2 pi t/37) A on 2x2x2 ScF3 (100 frames, atoms
shuffled). Both come back to 1e-6 and every other component of R, M, X and
GM stays below 1e-9 (testsuite section 06-03):

```
...
* Mode projection at R (1/2, 1/2, 1/2) *
irrep   space  component  <Q> (A)  sqrt<Q^2> (A)  <|Q|> (A)  ratio  kurtosis  n_eff  shape
R4+(3)  3      1          0.00000  0.21213        0.19073    0.899  -1.50     6      double-peaked (hint)
R4+(3)  3      2          0.00000  0.00000        0.00000    -      -         -      zero
R4+(3)  3      3          0.00000  0.00000        0.00000    -      -         -      zero

* Pooled components and norm |Q| at R (1/2, 1/2, 1/2) *
irrep   space  comps  sqrt<Q^2> (A)  ratio  kurtosis  n_eff  shape    <|Q|> (A)  |Q| ratio  Gaussian
R4+(3)  3      3      0.12247        -      -         -      unequal  0.19073    0.899      0.921

* Mode projection at M (1/2, 1/2, 0) *
irrep   space  component  <Q> (A)   sqrt<Q^2> (A)  <|Q|> (A)  ratio  kurtosis  n_eff  shape
M3+(1)  2      1          -0.00845  0.12173        0.11029    0.906  -1.51     9      double-peaked (hint)

* Sum rule *
  sum of <Q^2> over the projected components : 0.059818 A^2
  <|u|^2> / N (all atoms, drift removed)     : 0.059818 A^2
  fraction covered                           : 100.00 %
  q points covered                           : 2 of 8 commensurate (a -q partner counts with its q)
...
```

#### What the statistics of the MD amplitudes measure

The columns of the `* Mode projection *` tables of `crystod-md --project`, in
full:

- `<Q>`, `sqrt<Q^2>`, `<|Q|>`: the mean, the root mean square and the
  mean absolute value of Q(t), in Angstrom. In a structure with the parent
  symmetry on average, `<Q>` of every non-identity irrep is zero to within
  the sampling; a nonzero `<Q>` is a static distortion (or a sampling
  artefact of a slow mode).
- `ratio` = `<|Q|>/sqrt<Q^2>`: sqrt(2/pi) = 0.798 for a Gaussian about
  Q = 0 (a displacive fluctuation in one well), 1 for two equally populated
  states +Q0 and -Q0 (order-disorder), 0.900 for a sinusoid.
- `kurtosis`: the excess kurtosis about the mean, 0 for a Gaussian, -2 for
  two sharp states, -1.5 for a sinusoid, positive for heavy tails.
- `n_eff`: the number of frames divided by the integrated autocorrelation
  time of Q(t) (summed to the first zero of the autocorrelation function),
  the number of effectively independent samples. The ratio and the kurtosis
  scatter by roughly 1/sqrt(n_eff); with n_eff below about 50 a single
  component says little about the shape. For a weakly damped oscillation
  the autocorrelation function crosses zero within a quarter period while
  the amplitude and phase stay correlated much longer, so n_eff is then an
  upper bound.
- `shape`: the histogram density at Q = 0 against its maximum (odd number of
  bins, symmetric about 0): below 0.5 with at least 10 % of the samples on
  each side, `double-peaked (hint)`; below 0.5 with the weight on one side,
  `off-center`; else `single-peaked`; `zero` for a component that does
  not move and `n/a` for fewer than 20 frames. It is a hint, not a test: a
  coherent oscillation of large amplitude (a sinusoid, as in the synthetic
  check) also reads as double-peaked, because it spends most of its time near
  its turning points.
- `* Pooled components and norm |Q| *`: for a mode space with several
  components. In the parent symmetry the components of one mode space are
  equivalent and share one distribution, so pooling their samples (columns
  `sqrt<Q^2>` to `shape`) improves the statistics; `<|Q|>` is the mean
  norm of the component vector, and `|Q| ratio` = `<|Q|>/sqrt<|Q|^2>` is
  compared with its value for an isotropic Gaussian in that many components
  (0.886 for two, 0.921 for three). Pooling is meaningful only when the
  components are equivalent in the run: when their rms values differ by more
  than a factor 3 (or one is zero), as for a frozen or ordered distortion
  along one component or for a weakly damped mode sampled in few phases,
  the pooled ratio, kurtosis and n_eff are not printed and the shape reads
  `unequal`.

#### Tilt fluctuations of ScF3 at 300 K

The numbers refer to the projection of the 300 K NpT run of ScF3 onto R and
M in section [06-03](crystod-md.md#06-03-mode-projection-of-an-md-trajectory---project)
of `crystod-md`.

For ScF3 at 300 K every irrep is single-peaked about Q = 0, as expected for
the cubic phase. The tilts carry by far the largest amplitudes
(`sqrt<Q^2>` about 0.1 A per cell for R4+, 0.04-0.08 A for M3+ on its three
arms), but they are also the slowest modes: n_eff is 16-19 for each R4+
component and 22-29 for M3+, against about 80-300 for the single components
of the other irreps (the stiff modes reach 301, the number of frames: ten
configurations apart, their frames are nearly uncorrelated). The ratios
of the single R4+ components therefore scatter (0.71, 0.86, 0.74), while the
pooled R4+ ratio is 0.768 (n_eff 55) and M3+ gives 0.773, near the Gaussian
0.798; no component is double-peaked, so the fluctuations are displacive.
The differences between the three R4+ components are sampling, not symmetry
breaking: averaged over the 48 cubic images of the same frames, the widths of
the components of every mode space become equal. The full trajectory
(not in the pip package; `--start-step 1000`) gives the same shapes, sqrt<Q^2>
within 0.0002 A and ratios within 0.015.

#### Displacement sum rule of the MD projection and the ADPs

The real patterns of all commensurate q form an orthonormal
basis of the supercell displacements, so

    sum over all q, irreps and components of <Q^2>  =  <|u|^2> / N,

the mean-square displacement per parent cell after drift removal. The
`* Sum rule *` block prints both sides for the q actually projected and the
fraction covered; with `--qpoint all` (and no `--irrep`) the two agree to
rounding (the run is on the command page,
[06-03](crystod-md.md#06-03-mode-projection-of-an-md-trajectory---project)).

R and the M arm (1/2, 1/2, 0) alone carry 13.9 % of it (the first run of
section 06-03). The
same number follows from the ADPs of section 06-01:
3 (U_eq(Sc) + 3 U_eq(F)) = 3 (0.005477 + 3 x 0.023486) = 0.2278 A^2 per cell,
0.7 % more. The two differ in their reference and their cell: `--adp`
measures each atom about its own time-averaged position, which leaves out
the static offsets of the averaged structure from the ideal sites (0.0012
A^2 per cell here), and converts all frames with the cell of the first
analysed frame, 0.4-0.7 % longer along each axis than the mean cell of the
run; `--project`
measures from the ideal parent sites, uses the cell of each frame
(`--mean-lattice`: the mean cell) and removes the centre-of-mass drift of
every frame. With the first frame's cell, the projection gives
0.2293 - 0.0013 = 0.2281 A^2, within 0.1 % of the ADP value.

#### Symmetry-only basis and drift removal in the MD projection

Without
`--yaml` the basis is the symmetry-adapted displacement patterns, not
normal modes: without force constants, a mode space of a repeated irrep (the three GM4- spaces of ScF3)
is one fixed orthonormal choice, and no mass weighting enters the patterns.
The drift removal subtracts the mass-weighted centre-of-mass displacement of
every frame (the quantity MD codes conserve; its rms is printed), so polar
optical motion, in which atoms of unequal mass move against each other, is
kept: a GM4- polar mode frozen with `--modulation --amplitude 0.3` projects
to a norm of 0.300 over the GM4- components.

### Normal coordinates and effective frequencies from an MD trajectory (`crystod-md --project --yaml`)

*Command:* `crystod-md --project --yaml phonopy_params.yaml` — [Phonon-eigenvector basis](crystod-md.md#phonon-eigenvector-basis---yaml)

How the trajectory is projected onto the phonon eigenvectors when force
constants are given, how these normal coordinates relate to the amplitudes
that `crystod-phonon --modulation` freezes, what the effective frequency
measures and assumes, and what it shows for the ScF3 run.

#### Normal coordinates of the phonon-eigenvector basis

At q, mode nu has the unit eigenvector e_nu (3n
complex components, mass-weighted, in phonopy's atom-position phase
convention) and the harmonic frequency nu_harm (THz; an imaginary frequency
is printed as a negative number, as phonopy does). Its real pattern on the
supercell is

    p_nu(j, R) = Re[ e_nu,j exp(2 pi i q.(R + x_j)) ]

(and that of i e_nu, components `c` and `s`, at a q that is not
time-reversal invariant), built by the same code as the symmetry-only
patterns. The trajectory is taken in mass-weighted coordinates,
w_j(R) = sqrt(m_j) u_j(R) with the masses of the yaml and the
mass-weighted centre of mass of every frame removed, and

    a_nu(t) = p_hat_nu . w(t)      (A sqrt(amu), over the supercell)
    A_nu(t) = a_nu(t) / sqrt(N)    (per parent cell)

with p_hat the pattern normalized over the supercell. The patterns of all
modes at all commensurate q form an orthonormal basis of the mass-weighted
displacements, so

    sum over all q and modes of <a_nu^2>  =  < sum_jR m_j |u_j(R)|^2 >,

which the `* Sum rule *` block prints in amu A^2; with `--qpoint all` the
two agree to rounding (302.308248 amu A^2 for this run, relative difference
1.9e-16). The columns of the CSV files are named `<mode>_<irrep>`
(`1_R4+`, `4c_DT5`), the npz arrays `a_<q>` with `frequencies_<q>`, and the
histogram file has one panel per degenerate level. The default prefix is
`MDPROJ_<formula>_phonon`.

#### Normal coordinates and the amplitude of `crystod-phonon --modulation`

`crystod-phonon --modulation --amplitude A0` freezes
u_j(R) = A0 Re[v_j exp(2 pi i q.R)] with v_j = e_j exp(2 pi i q.x_j)/sqrt(m_j)
renormalized over the primitive cell, so at a time-reversal invariant q the
mode carries A = A0 |sqrt(m) v| per cell, the mass-weighted norm of the
renormalized pattern. At a q that is not time-reversal invariant the norm of
A over the c and s columns of the mode is A0 |sqrt(m) v| / sqrt(2), as for Q
in the symmetry-only basis. For the R4+ tilt of ScF3 only F moves, |sqrt(m) v| = sqrt(m_F) =
4.358716 sqrt(amu), and the one-frame trajectory of an R4+ structure frozen
with `--amplitude 0.3` gives A = 1.307615 on that mode and zero on every
other mode of the cell (the symmetry-only projection of the same frame gives
Q = 0.30000). Where an irrep occurs once at q, as R4+ and M3+ here, the
eigenvector is the symmetry-adapted pattern itself and A = sqrt(m) Q for a
single-species pattern; where it occurs several times (GM4- three times,
M3- twice), the eigenvectors are the combinations the force constants select.

#### Effective frequency from equipartition

For a harmonic mode in equilibrium classical MD,
equipartition gives for the normal coordinate of the supercell

    <a_nu^2> = k_B T / omega_nu^2,

so `--temperature T` (kelvin) prints

    nu_eff = (1 / 2 pi) sqrt( k_B T / <a_nu^2> )

next to nu_harm, with k_B = 0.8314462618 amu A^2 ps^-2 K^-1, omega in rad/ps
and nu in THz; the pooled block gives it for the mean <a^2> of each
degenerate level. nu_eff is the frequency of the harmonic oscillator that
would have the same mean-square normal coordinate at T, a quasi-harmonic,
temperature-renormalized frequency. It assumes a classical run (no zero-point
motion) in equilibrium, sampled long enough (`n_eff`: <a^2> has a relative
scatter of about sqrt(2/n_eff)), and it is only that mode's frequency when
the harmonic eigenvector is also a normal mode of the run: the coordinate
of a mode can mix in the run with another mode of the same irrep at the same q,
and then shows a frequency between the two. A soft or imaginary harmonic
mode with a finite nu_eff is the anharmonic stabilization of that mode at T;
nu_eff below nu_harm means the run fluctuates more along the mode than the
harmonic model predicts. Only commensurate q are reached, so the zone
boundary appears only through the commensurate set of `--dim`, and the
acoustic modes at GM carry nothing after the centre-of-mass removal.

#### Effective frequencies of the ScF3 run at 300 K

For the ScF3 run at 300 K (pooled levels; single modes where the level is
non-degenerate):

| q | modes | irrep | nu_harm (THz) | nu_eff (THz) |
|---|---|---|---|---|
| R | 1-3 | R4+ | 1.417 | 0.744 |
| R | 4-6 | R5+ | 7.169 | 7.059 |
| R | 7-9 | R4- | 11.333 | 10.846 |
| R | 10-11 | R3+ | 13.692 | 12.277 |
| R | 12 | R1+ | 18.766 | 16.999 |
| M | 1 | M3+ | 1.670 | 1.698 |
| M | 2 | M3- | 3.974 | 9.271 |
| M | 3-4 | M5- | 4.832 | 4.709 |
| M | 5-6 | M5+ | 5.070 | 5.885 |
| M | 7 | M4+ | 7.376 | 6.619 |
| M | 8-9 | M5- | 12.166 | 13.184 |
| M | 10 | M2+ | 13.687 | 13.667 |
| M | 11 | M3- | 13.940 | 13.997 |
| M | 12 | M1+ | 17.948 | 18.630 |
| GM | 1-3 | GM4- (acoustic) | 0.000 | - |
| GM | 4-6 | GM5- | 4.212 | 4.106 |
| GM | 7-9 | GM4- | 6.245 | 6.331 |
| GM | 10-12 | GM4- | 13.923 | 12.909 |

The stiff F-dominated modes above 10 THz follow the harmonic model: every
single mode lies within 21 % of nu_harm, the pooled levels within 11 %, and
most of the lower levels (R5+, M5-, GM5-, GM4-) agree to a few per cent as
well. The acoustic modes at GM carry nothing (<a^2> of order 1e-30 amu A^2,
rounding). The
M3+ tilt is harmonic in this run (1.698 against 1.670 THz). The R4+ tilt is
not: its pooled nu_eff, 0.744 THz, is about half of nu_harm, so the run
fluctuates along the R tilts about 3.6 times more (in <a^2>) than the
harmonic model predicts. The run and the force constants do not share a
reference: the MD cell averages 4.038 A per parent cell against 4.0696 A in
the yaml (-0.77 %, far more than a thermal expansion, so the energy model of
the run is not that of the force constants), and the kinetic temperature of
the run (in its MD log, which is not part of the repository) fluctuates with
a standard deviation of 72 K after 10 ps, against about 15 K for a canonical
ensemble of 256 atoms. The comparison of the soft tilts in this run
therefore says nothing about anharmonic stabilization. The lower M3- mode (9.271 against 3.974 THz)
belongs to an irrep that occurs twice at M: a coordinate that mixes in the
stiff 13.9 THz partner in the run comes out stiffer, which the table alone
does not separate from a stiffening of the mode itself. Single components of
one level scatter more than their n_eff suggests (R5+: 5.80, 10.64 and 6.80
THz) when the run does not sample the components equally over the window;
the pooled values are steadier.

## crystod-mol: molecules

Background for the [crystod-mol](crystod-mol.md) page (sections 07-01, 07-02, 07-04, 07-05, 07-06, 07-07, 07-08 and 07-09). The molecular-orbital diagram engine is described in [How the orbital diagrams are computed](theory-orbital-diagrams.md).

### Molecular SALCs and their point-group labels (crystod-mol)

*Command:* `crystod-mol --xyz FILE.xyz --element EL --orbital L` — [07-01. Molecular point groups and SALCs](crystod-mol.md#07-01-molecular-point-groups-and-salcs)

How `crystod-mol` turns the orbitals of one element of a molecule into SALCs,
and where their irrep labels come from.

The three steps of the construction are visible in the output itself: the
site-permutation representation (`chi(perm)` — how each operation shuffles
the sites), its product with the characters of the orbital (`chi(s)`), and
the decomposition of the product into irreps (the reduction formula of
[From matrices to irreps](#from-matrices-to-irreps-characters-and-the-reduction-formula)),
from which the projection operator
([From irreps to basis functions](#from-irreps-to-basis-functions-the-projection-operator))
produces the explicit SALCs. For p/d/f orbitals an operation also *rotates*
the orbital, so the permutation representation is multiplied by the
real-orbital Wigner-D representation (`wigner_D_real`) —
`crystod-mol --xyz XYZ_NH3.xyz --element N --orbital p` gives
`A1: [pz(N1)]`, `E: [px(N1), py(N1)]`.

The irrep labels come from the same point-group character tables as
`crystod-group` (`--decompose`/`--ligand-field`), so molecular and crystalline
analyses share one labeling convention; matching the detected operations onto
the exact character-table matrices also removes the numerical noise of the
input geometry from the SALC coefficients.

### Fivefold point groups and spins on a cluster (crystod-mol)

*Command:* `crystod-mol --xyz FILE.xyz --element EL --orbital L` and `--axial` — [07-04. Molecules with a fivefold axis](crystod-mol.md#07-04-molecules-and-clusters-with-a-fivefold-axis) and [07-05. Spin configurations on a cluster](crystod-mol.md#07-05-spin-configurations-on-a-cluster---axial)

For a molecule of one of the nine point groups with a fivefold axis (C5,
S10, D5, C5v, D5d, C5h, D5h, I, Ih) the construction above runs on the
tables of `crystod-group` for `5`, `-5`, `52`, `5m`, `-5m`, `-10`, `-10m2`,
`235` and `m-3-5`. Their characters are real numbers in
$\mathbb{Q}(\sqrt 5)$, written with $\tau = (1+\sqrt 5)/2$; on a shell of
angular momentum $l$ the character of a rotation by $\phi$ is
$\chi_l(\phi) = \sin\!\big((2l+1)\phi/2\big)/\sin(\phi/2)$, so the p shell
gives $\chi_1(2\pi/5) = 1 + 2\cos(2\pi/5) = \tau$ and
$\chi_1(4\pi/5) = 1 - \tau$, the values in the row `chi(p)`.

**Projector with pair rows.** The program projects every row of the table
with

$$
P^{(\Gamma)} = \frac{\chi_\Gamma(E)}{\sum_{g} \chi_\Gamma(g)^2}
\sum_{g \in G} \chi_\Gamma(g)\, O(g) .
$$

For an irrep $\sum_g |\chi_\Gamma(g)|^2 = |G|$ and this is the projector
$P^{(\Gamma)} = (d_\Gamma/|G|) \sum_g \chi_\Gamma(g)^* O(g)$ of
[From irreps to basis functions](#from-irreps-to-basis-functions-the-projection-operator).
The groups 5, -5 and -10 (like 3, 4, -4, 6, ...) have complex
one-dimensional irreps; a table row there is the pair
$\Gamma \oplus \Gamma^*$, with the real character
$\chi = \chi_\Gamma + \chi_\Gamma^*$, $\chi(E) = 2$ and
$\sum_g \chi(g)^2 = 2|G|$. The factor is then $1/|G|$ and
$P = P^{(\Gamma)} + P^{(\Gamma^*)}$, the projector onto the real space that
the pair spans. In every case the projectors satisfy $P^2 = P$ and
$\sum_\Gamma P^{(\Gamma)} = 1$, and the multiplicities
$n_\Gamma = \sum_g \chi_\Gamma(g)\, \chi(g) / \sum_g \chi_\Gamma(g)^2$ are
non-negative integers; the program stops with an internal error when one
deviates from an integer by more than $10^{-6}$.

**Axial vectors on the sites.** With `--axial` every site carries an axial
vector $\mathbf{S}_j$ (a spin). An operation $g = \{R\}$ takes the site $j$ to
$g(j)$ and the vector to $\det(R)\, R\, \mathbf{S}_j$, so

$$
O(g)_{(g(j),\alpha),(j,\beta)} = \det(R)\, R_{\alpha\beta}, \qquad
\chi_{\mathrm{total}}(g) = \chi_{\mathrm{perm}}(g)\, \det(R)\, \mathrm{tr}\, R ,
$$

the rows `chi(perm)`, `chi(axial)` and `chi(total)` of the output. For a
proper rotation $\chi_{\mathrm{axial}} = \chi_{\mathrm{p}}$; for an improper
one the sign is reversed (the inversion keeps a spin: $\chi_{\mathrm{axial}}(i)
= 3$, $\chi_{\mathrm{p}}(i) = -3$). The Gd12 icosahedron illustrates the two
extreme configurations. The uniform one, $\mathbf{S}_j = \mathbf{S}$, is
invariant under the permutations and rotates as an axial vector, so it lies
in the irrep of $(R_x, R_y, R_z)$, T1g. The radial one, $\mathbf{S}_j =
\mathbf{r}_j$, is unchanged by every rotation and changes sign under every
improper operation (a polar vector field read as an axial one), so it lies in
the pseudoscalar irrep Au. This is the axial-vector representation of
[crystod --axial](#spin-configurations-and-the-axial-vector-representation-crystod---axial)
for a finite cluster: no k point, no time-reversal merging of complex pairs
beyond the pair rows of the table.

### Molecules with a tenfold axis: ring levels and the names B1 and B2 (crystod-mol)

*Command:* `crystod-mol --xyz FILE.xyz --element EL --orbital L`, `--axial` and `--diagram` — [07-06. Molecules and clusters with a tenfold axis](crystod-mol.md#07-06-molecules-and-clusters-with-a-tenfold-axis)

A molecule of one of the five decagonal point groups (C10, C10h, D10, C10v,
D10h) is analyzed with the tables of `crystod-group` for `10`, `10/m`,
`1022`, `10mm` and `10/mmm` ([Decagonal point groups](#decagonal-point-groups)),
with the projector of the previous subsection: the rows E1 ... E4 of 10 and
10/m are pairs $\Gamma \oplus \Gamma^*$. The characters again lie in
$\mathbb{Q}(\sqrt 5)$: with $2\cos(\pi/5) = \tau$ and $2\cos(2\pi/5) = \tau - 1$
the p shell gives $\chi_1(2\pi/10) = 1 + \tau$, $\chi_1(2\pi/5) = \tau$,
$\chi_1(3\cdot 2\pi/10) = 2 - \tau$ and $\chi_1(4\pi/5) = 1 - \tau$, the row
`chi(p)` of the output.

**The levels of a ten-membered ring.** Let $|j\rangle$, $j = 0, \dots, 9$, be
one orbital on each atom of a regular decagon (the ring pz orbitals, or the
1s orbitals of an H10 ring) with the Hückel matrix
$H_{jj} = \alpha$, $H_{j,j\pm 1} = \beta$ (indices modulo 10). The rotation
$C_{10}$ shifts $j \to j + 1$, so its eigenvectors

$$
|k\rangle = \frac{1}{\sqrt{10}} \sum_{j=0}^{9} e^{2\pi i jk/10} |j\rangle ,
\qquad
E_k = \alpha + 2\beta \cos\frac{2\pi k}{10}, \qquad k = 0, \pm 1, \dots, \pm 4, 5,
$$

diagonalize $H$. $C_{10}$ multiplies $|k\rangle$ by $e^{-2\pi i k/10}$, so
$|k\rangle$ and $|-k\rangle$ form the pair row $E_k$ of the group 10 (degenerate,
$E_k = E_{-k}$), and $k = 0$ and $k = 5$ are one-dimensional (A and B of the group 10, the uniform and
the alternating combinations). In D10h the parity under $\sigma_h$
and $i$ completes the labels. For the pz orbitals ($\sigma_h$ odd)

$$
k = 0, 1, 2, 3, 4, 5 \;\longrightarrow\;
a_{2u},\ e_{1g},\ e_{2u},\ e_{3g},\ e_{4u},\ b_{1g},
\qquad
\Gamma_\pi = A_{2u} + E_{1g} + E_{2u} + E_{3g} + E_{4u} + B_{1g},
$$

with $2\cos(2\pi k/10) = 2, \tau, \tau - 1, 1 - \tau, -\tau, -2$. With
$\beta < 0$ the order is $a_{2u} < e_{1g} < e_{2u} < e_{3g} < e_{4u} < b_{1g}$,
and ten pi electrons fill $a_{2u}$, $e_{1g}$ and $e_{2u}$ (the Hückel
$4n+2$ count with $n = 2$). For s orbitals ($\sigma_h$ even) the same $k$ give
$a_{1g}, e_{1u}, e_{2g}, e_{3u}, e_{4g}$ and $b_{2u}$. The site of $k = 0$ and
$k = 5$ follows from the characters. The alternating combination of s
orbitals changes sign under $C_{10}$ and under a twofold axis that passes
between two atoms, but not under one that passes through atoms (the pz
combination takes one more sign from every twofold axis, which reverses
pz). The names $b_{1g}$ and $b_{2u}$ above hold
when the atoms lie on the C2'' axes, as in NbB10, C10H10 and Gd10 of the
example directory.

**B1 and B2: an outer automorphism.** The table fixes C2' along x
(azimuth $36^\circ k$) and C2'' at $18^\circ + 36^\circ k$. Let $R$ be the
rotation by $\pi/10 = 18^\circ$ about z. It is not an element of D10h, but it
normalizes it ($R\, D_{10h} R^{-1} = D_{10h}$, since $R \in D_{20h}$), and

$$
R\, C_2'\, R^{-1} = C_2'', \qquad R\, \sigma_v\, R^{-1} = \sigma_d ,
$$

while every rotation about z, $i$, $\sigma_h$ and every $S_n$ commute with
$R$. Conjugation by $R$ is therefore an automorphism of D10h that is not
inner: it exchanges the classes $5C_2'$ and $5C_2''$ and the classes
$5\sigma_v$ and $5\sigma_d$. An irrep $\Gamma$ goes to $\Gamma'$ with
$\chi_{\Gamma'}(g) = \chi_\Gamma(R g R^{-1})$. A1, A2 and E1 ... E4 have equal
characters on the two exchanged classes (for $E_k$ both are 0) and are mapped
to themselves; B1 ($\chi(C_2') = +1$, $\chi(C_2'') = -1$) and B2 are exchanged,
in each parity. The same holds for 1022 ($C_2' \leftrightarrow C_2''$) and 10mm
($\sigma_v \leftrightarrow \sigma_d$). A molecule does not say which of its two
sets of twofold axes is "primed": the two assignments of its operations onto
the table differ by $R$, and the names B1 and B2 of its levels and SALCs
differ accordingly. `crystod-mol` takes the first assignment that matches
completely, and the row `chi(perm)` shows which set holds the atoms (the
class with $\chi_{\mathrm{perm}} = 2$ for a single decagon). This is the
textbook ambiguity of $b_{1g}$ / $b_{2g}$ for the top pi level of benzene in
D6h.

### Molecules with a 7- to 18-fold axis: exact characters and ring levels (crystod-mol)

*Command:* `crystod-mol --xyz FILE.xyz --element EL --orbital L`, `--axial` and `--diagram` — [07-07. Molecules and clusters with a 7- to 18-fold axis](crystod-mol.md#07-07-molecules-and-clusters-with-a-7--to-18-fold-axis)

A molecule of one of the other 83 axial point groups (C_n, S_2n, C_nh, D_n,
C_nv, D_nd, D_nh with n = 7, 8, 9, 11 to 18, and D4d, D6d, S8, S12, D8d, S16,
D10d, S20, D12d, S24) is analyzed with the tables of `crystod-group` for
these groups ([Octagonal and dodecagonal point groups](#octagonal-and-dodecagonal-point-groups)
and [Axial point groups with a principal axis of order 7 to 18](#axial-point-groups-with-a-principal-axis-of-order-7-to-18))
and with the projector of the
subsection on the fivefold groups; the rows of C_n, C_nh and S_2n are again
pairs $\Gamma \oplus \Gamma^*$.

**Characters on an l shell.** Let $\theta$ be the rotation angle of an
operation about its axis. A rotation $C(\theta)$ acts on the $2l+1$ functions
of the shell with the eigenvalues $e^{im\theta}$, $m = -l, \dots, l$, so

$$
\chi_l\big(C(\theta)\big) = 1 + \sum_{m=1}^{l} 2\cos m\theta
= \frac{\sin\big((2l+1)\theta/2\big)}{\sin(\theta/2)} .
$$

An improper operation is $\sigma_h C(\theta)$ with $\sigma_h$ the mirror
perpendicular to its axis. Since $\sigma_h = i\,C(\pi)$ and the inversion
multiplies the shell by $(-1)^l$,

$$
\chi_l\big(\sigma_h C(\theta)\big) = (-1)^l \chi_l\big(C(\theta + \pi)\big)
= (-1)^l \Big[ 1 + \sum_{m=1}^{l} (-1)^m\, 2\cos m\theta \Big] .
$$

A twofold axis perpendicular to the principal axis is $C(\pi)$ about its own
direction, $\chi_l = (-1)^l$; a vertical mirror is $\sigma C(0)$ about its
normal, $\chi_l = 1$; the inversion is $\sigma_h C(\pi)$, $\chi_l = (-1)^l
(2l+1)$; and the axial vector of `--axial` has $\det(R)\,\chi_1(R)$. For
p on C7 ($\theta = 2\pi/7$) the formulas give $1 + 2\cos(2\pi/7)$, and for
p on S7 $= \sigma_h C_7$ they give $2\cos(2\pi/7) - 1$.

**The symbols $c_k$.** Every term $2\cos m\theta$ above is $2\cos(2\pi t)$
for a rational $t$. The Character Table of `crystod-group` writes these
numbers as integers, $\tau$, $\sqrt 2$, $\sqrt 3$ or as the symbols

$$
c_k = 2\cos\frac{2\pi k}{M} ,
$$

with the modulus $M$ of the group's table (`c1 = 2cos(2pi/7)` for D7h, M = 9
for D9h, M = 17 for D17h), and `crystod-mol` replaces every term by the text
of that table, collects the terms and prints a sum whose value is an integer
as that integer. The values that are integers drop out of the legend:
$c_3 = 2\cos(6\pi/9) = -1$ for M = 9. Sums of $c_k$ can be integers too,
because $\sum_{k=0}^{M-1} \cos(2\pi k/M) = 0$; for M = 7

$$
1 + c_1 + c_2 + c_3 = 1 + 2\cos\tfrac{2\pi}{7} + 2\cos\tfrac{4\pi}{7}
+ 2\cos\tfrac{6\pi}{7} = 0 ,
$$

the character of the f shell on C7 (the $e^{im\theta}$ with $m = -3, \dots, 3$
are the seven seventh roots of unity). $\chi_{\mathrm{perm}}$, the number of
sites that an operation leaves in place, is always an integer.
$\chi_{\mathrm{total}} = \chi_{\mathrm{perm}}\chi_l$ is collected in the same
way and is an integer only when $\chi_l$ is one or $\chi_{\mathrm{perm}} = 0$;
otherwise it is printed as a sum (d on the metal of staggered Cr(C6H6)2, D6d:
$\chi_{\mathrm{perm}}(S_{12}) = 1$ and $\chi_{\mathrm{total}}(S_{12}) =
\chi_2(S_{12}) =$ `2-sqrt(3)`).

**The levels of an n-membered ring.** For one orbital $|j\rangle$ on each
atom of a regular n-gon with the Hückel matrix $H_{jj} = \alpha$,
$H_{j,j\pm1} = \beta$ (indices modulo n), the rotation $C_n$ shifts
$j \to j+1$, and its eigenvectors

$$
|k\rangle = \frac{1}{\sqrt n} \sum_{j=0}^{n-1} e^{2\pi i jk/n} |j\rangle ,
\qquad
E_k = \alpha + 2\beta \cos\frac{2\pi k}{n} ,
\qquad k = 0, \pm 1, \pm 2, \dots
$$

diagonalize $H$. $|k\rangle$ and $|-k\rangle$ form the two-dimensional irrep
$E_k$ (the pair row of $C_n$), $k = 0$ is the uniform combination and, for
even n, $k = n/2$ the alternating one. The planar ring is $D_{nh}$:

- n odd (7, 9, ...): no inversion; the s orbitals are even and the pz
  orbitals odd under $\sigma_h$, so
  $\Gamma_s = A_1' + E_1' + \dots + E_{(n-1)/2}'$ and
  $\Gamma_\pi = A_2'' + E_1'' + \dots + E_{(n-1)/2}''$
  (C7H7(+): $a_2'' < e_1'' < e_2'' < e_3''$ for $\beta < 0$).
- n even (8, 10, ...): the inversion takes $j$ to $j + n/2$ and multiplies
  $|k\rangle$ by $(-1)^k$ (by $(-1)^{k+1}$ for pz, which it reverses), so
  $\Gamma_s = A_{1g} + E_{1u} + E_{2g} + E_{3u} + \dots + B$ with B gerade for
  even n/2 and ungerade for odd n/2, and $\Gamma_\pi = A_{2u} + E_{1g} +
  E_{2u} + E_{3g} + \dots + B$ with the opposite parities
  (C8H8(2-): $a_{2u} < e_{1g} < e_{2u} < e_{3g} < b_{2u}$).

Whether the one-dimensional B is $B_1$ or $B_2$ depends on which twofold
axes hold the atoms (the outer automorphism of the previous subsection). The
Hückel count $4N + 2$ fills the levels $k = 0, \dots, N$: six pi electrons
for C7H7(+) ($N = 1$), ten for C8H8(2-) and C9H9(-) ($N = 2$), the levels
that the MO diagrams of section 07-07 label $1a_2''$, $1e_1''$; $1a_{2u}$,
$1e_{1g}$, $1e_{2u}$; and $1a_2''$, $1e_1''$, $1e_2''$.

### Molecular vibrations: selection rules and symmetry coordinates (crystod-mol)

*Command:* `crystod-mol --vibration --xyz FILE.xyz` — [07-08. Molecular vibrations: irreps and IR / Raman activity](crystod-mol.md#07-08-molecular-vibrations-irreps-and-ir--raman-activity)

**The displacement representation.** Give each of the N atoms a small
displacement $\mathbf d_i$; the 3N numbers $(d_{1x}, d_{1y}, d_{1z}, \dots)$
carry a representation of the point group G. An operation R, a 3x3
orthogonal matrix, moves atom $i$ to the site of atom $\pi_R(i)$ and turns its
displacement, $\mathbf d'_{\pi_R(i)} = R\,\mathbf d_i$, so the representation
matrix is the permutation matrix of the sites times R,
$D(R) = P(R) \otimes R$, and its character is

$$
\chi_{\mathrm{total}}(R) = N_R\, \chi_{\mathrm{polar}}(R) ,
\qquad
\chi_{\mathrm{polar}}(R) = \operatorname{tr} R ,
$$

with $N_R = \chi_{\mathrm{perm}}(R)$ the number of atoms that R leaves in
place (only they contribute diagonal blocks). For a rotation $C(\theta)$ and
an improper operation $\sigma_h C(\theta)$ (the rotoreflection; a mirror is
$\theta = 0$, the inversion $\theta = \pi$)

$$
\chi_{\mathrm{polar}}\big(C(\theta)\big) = 1 + 2\cos\theta ,
\qquad
\chi_{\mathrm{polar}}\big(\sigma_h C(\theta)\big) = -1 + 2\cos\theta ,
$$

the l = 1 case of the shell characters of the previous subsection: 3 for E,
$-1$ for $C_2$, 0 for $C_3$, 1 for a mirror and $-3$ for the inversion.

**Translations, rotations, vibrations.** The three rigid translations
$\mathbf d_i = \mathbf t$ transform as the polar vector and the three
infinitesimal rotations $\mathbf d_i = \boldsymbol\omega \times \mathbf r_i$
as the axial vector $\boldsymbol\omega$, which an improper operation does
not reverse:

$$
\chi_{\mathrm{trans}}(R) = \chi_{\mathrm{polar}}(R) ,
\qquad
\chi_{\mathrm{rot}}(R) = \det(R)\, \chi_{\mathrm{polar}}(R) ,
\qquad
\chi_{\mathrm{vib}} = \chi_{\mathrm{total}} - \chi_{\mathrm{trans}}
- \chi_{\mathrm{rot}} .
$$

For a non-linear molecule the six are independent, so $\Gamma_{\mathrm{vib}}$
has dimension $3N - 6$ (a linear molecule has two rotations and $3N - 5$
vibrations, next subsection). Each row is reduced with the character table,

$$
n_\Gamma = \frac{1}{|G|} \sum_{R \in G} \chi_\Gamma(R)^*\, \chi(R) ,
$$

and every $n_\Gamma$ is a non-negative integer. For NH3 (C3v; classes E,
$2C_3$, $3\sigma_v$): $N_R = 4, 1, 2$ and $\chi_{\mathrm{polar}} = 3, 0, 1$
give $\chi_{\mathrm{total}} = 12, 0, 2$, $\chi_{\mathrm{rot}} = 3, 0, -1$ and
$\chi_{\mathrm{vib}} = 6, 0, 2$, that is
$\Gamma_{\mathrm{vib}} = 2A_1 + 2E$.

**Selection rules.** A fundamental $|0\rangle \to |1_\Gamma\rangle$ (one
quantum in a mode of irrep $\Gamma$, from the totally symmetric ground state)
absorbs in the infrared when the transition dipole
$\langle 0|\boldsymbol\mu|1_\Gamma\rangle$ is not zero by symmetry. The dipole
$\boldsymbol\mu$ is a polar vector, so the mode is **IR active** when

$$
\Gamma \subset \Gamma_{\mathrm{polar}} .
$$

Raman scattering goes through the polarizability $\alpha_{ij}$, a symmetric
second-rank tensor; it transforms as the symmetric square of the polar
vector, and the mode is **Raman active** when

$$
\Gamma \subset [\Gamma_{\mathrm{polar}} \otimes \Gamma_{\mathrm{polar}}]_{\mathrm{sym}} ,
\qquad
\chi_{\mathrm{sym}}(R) = \tfrac{1}{2}\big[\chi_{\mathrm{polar}}(R)^2
+ \chi_{\mathrm{polar}}(R^2)\big] .
$$

`crystod-mol` takes $\chi_{\mathrm{polar}}(R^2) = \operatorname{tr}(R^2)$ from
the 3x3 matrix of one representative of each class, not from a
class-multiplication table. An irrep in neither is **silent**. If G contains
the inversion, the polar vector is odd (u) and its symmetric square even (g),
so no irrep is both IR and Raman active (the rule of mutual exclusion: SF6,
C6H6, C60, staggered ferrocene). These are the rules of
`crystod-phonon` ([Spectroscopic activity of the Gamma phonons](#spectroscopic-activity-of-the-gamma-phonons-crystod-phonon)).

**Orbits.** The atoms split into orbits of symmetry-equivalent atoms, and
$D(R)$ is block diagonal over the orbits, so $\Gamma_{\mathrm{total}}$ is the
sum over the orbits of $N_R^{(\mathrm{orbit})}\,\chi_{\mathrm{polar}}(R)$.
An atom on every symmetry element (the central atom) contributes exactly
$\Gamma_{\mathrm{polar}}$.

**The Eckart conditions and the symmetry coordinates.** A displacement
pattern $\mathbf d = (\mathbf d_1, \dots, \mathbf d_N)$ belongs to the
vibrations when it moves neither the centre of mass nor, to first order, the
orientation of the molecule:

$$
\sum_{i=1}^{N} m_i\, \mathbf d_i = \mathbf 0 ,
\qquad
\sum_{i=1}^{N} m_i\, \mathbf r_i \times \mathbf d_i = \mathbf 0 ,
$$

with the atomic masses $m_i$ and the equilibrium positions $\mathbf r_i$
(centre of mass at the origin). These are six linear conditions of rank 6;
their solutions are exactly the patterns orthogonal, in the mass-weighted
scalar product, to the translations and rotations above, and they form a
space of dimension $3N - 6$ that the group leaves invariant (equivalent atoms
have equal masses and G permutes their positions). The isotypic projector

$$
P_\Gamma = \frac{d_\Gamma}{|G|} \sum_{R \in G} \chi_\Gamma(R)^*\, D(R)
$$

maps this space onto its part of irrep $\Gamma$, of dimension
$n_\Gamma^{\mathrm{vib}} d_\Gamma$; `crystod-mol` restricts $P_\Gamma$ to the
null space of the six conditions and prints a basis of its image: the
symmetry coordinates. The positions used are the input coordinates averaged
over the group (the symmetrized geometry of the SALC mode), so that the
conditions and the projectors are exactly invariant.

**Occurrences of a repeated irrep.** When $n_\Gamma^{\mathrm{vib}} > 1$ the
part of irrep $\Gamma$ is a sum of $n_\Gamma^{\mathrm{vib}}$ copies of
$\Gamma$, and symmetry alone does not fix which copies: any invertible mixing
of the copies (the same for all partners) gives another decomposition. The
true normal modes are fixed by the force constants. `crystod-mol` makes a
reproducible choice with a model force-constant matrix K of springs between
all pairs of atoms $i, j$, a central term
$(l/r_{ij})^2\, \mathbf u_{ij}\mathbf u_{ij}^{\mathsf T}$ plus an isotropic
term $0.3\,(l/r_{ij})^3\, \mathbb 1$ ($\mathbf u_{ij}$ the unit vector along
the pair, $l$ the mean nearest-neighbour distance). K commutes with every
$D(R)$, so the generalized eigenvectors of

$$
K \mathbf u = \lambda M \mathbf u ,
\qquad
M = \operatorname{diag}(m_1, m_1, m_1, m_2, \dots),
$$

restricted to the part of irrep $\Gamma$, come in groups of $d_\Gamma$
degenerate partners, one group per copy; the copies are listed in ascending
$\lambda$, each written in the echelon basis of the SALC mode (the partners).
The eigenvalues are those of the model, not frequencies, and the
decomposition, the activities and the space spanned by all copies do not
depend on the model. When two copies have (nearly) the same $\lambda$
(relative gap below $10^{-5}$: weakly coupled equivalent fragments, or a
nearly symmetric molecule analysed in a lower group), three more spring
models (exponents $(3,4)$, $(1,2)$, $(4,6)$) are tried, each of which must
separate all copies; if none does, the four models are applied in turn, each
only inside the groups of copies that the earlier ones left degenerate (the
order of the earlier $\lambda$ kept), and last the group average

$$
\bar K = \frac{1}{|G|} \sum_{R \in G} D(R)\, A\, D(R)^{\mathsf T}
$$

of a fixed generic symmetric matrix $A$, which commutes with every
$D(R)$ and generically separates all copies. $A$ is built from the geometry
alone: its $3 \times 3$ block of the atoms $i, j$ is
$c_0 \mathbb 1 + \sum_{p,q} c_{pq}\, \mathbf e_p \mathbf e_q^{\mathsf T}$
with $(\mathbf e_1, \mathbf e_2, \mathbf e_3) = (\mathbf r_i, \mathbf r_j,
\mathbf r_i \times \mathbf r_j)/l$ and coefficients $c = \cos(W s + \varphi)$
of the pair invariants $s = (|\mathbf r_i|, |\mathbf r_j|,
\mathbf r_i \cdot \mathbf r_j, r_{ij}, 1)$ (lengths in units of $l$; $W$ and
$\varphi$ fixed numbers), symmetrized as $(B_{ij} + B_{ji}^{\mathsf T})/2$.
Like the springs, $A$ follows a relabelling of the atoms, so the space of
every copy does not depend on the order of the atoms in the file.

**Relation to `crystod-phonon --vibration`.** For a crystal at Γ the same
construction runs over the atoms of the primitive cell with $N_R$ the number
of atoms that R leaves in place modulo a lattice translation, and the same
IR, Raman and silent rules apply. The differences are the rigid motions: a
crystal has the three translations (the acoustic modes, reported as
`acoustic`) but no free rotation, so only $\Gamma_{\mathrm{polar}}$ is
removed and $3N - 3$ optical modes remain, while a molecule loses the six
rigid motions of $\Gamma_{\mathrm{trans}} + \Gamma_{\mathrm{rot}}$. The
`* Orbit breakdown *` of `crystod-mol` is the analogue of the
`* Wyckoff-orbit breakdown (Gamma) *` of `crystod-phonon`
([Symmetry-only vibration patterns](#symmetry-only-vibration-patterns-crystod-phonon---vibration)).

### Linear molecules: characters of C-infinity-v and D-infinity-h (crystod-mol)

*Command:* `crystod-mol --symmetry`, `--xyz FILE.xyz --element EL --orbital L`, `--axial`, `--vibration` and `--diagram` on a linear molecule — [07-09. Linear molecules (C\*v and D\*h)](crystod-mol.md#07-09-linear-molecules-cv-and-dh); the Character Table: `crystod-group --table --pg D_infh` — [02-34. Point groups of linear molecules (C\*v, D\*h)](crystod-group-noncrystallographic.md#02-34-point-groups-of-linear-molecules-cv-dh)

**The groups.** Let the atoms lie on the z axis. Every rotation $C(\varphi)$
about z and every mirror $\sigma_v$ through z maps the molecule onto itself:
the group is $C_{\infty v}$ (printed `C*v`). If the molecule also has a
centre of inversion $i$, the group is
$D_{\infty h} = C_{\infty v} \times \{E, i\}$ (printed `D*h`), which adds
the rotoreflections $S(\varphi) = \sigma_h C(\varphi) = i\,C(\varphi + \pi)$
and the twofold axes $C_2' = i\,\sigma_v$ perpendicular to z. A rotation
$C(\varphi)$ is conjugate to $C(-\varphi)$ through a mirror, so the classes
are $E$, $2C(\varphi)$ for every $0 < \varphi < \pi$ and all mirrors
$\infty\sigma_v$, and in $D_{\infty h}$ also $i$, $2S(\varphi)$ and
$\infty C_2'$; the output writes them `E`, `2C(phi)`, `(inf)sgv`, `i`,
`2S(phi)`, `(inf)C2'`.

**The irreps and the link to |m_l|.** A function with the angular factor
$e^{\pm i\Lambda\phi}$ ($\phi$ the azimuth about z) is multiplied by
$e^{\mp i\Lambda\varphi}$ under $C(\varphi)$, and a mirror $\sigma_v$
exchanges $+\Lambda$ and $-\Lambda$. For $\Lambda \ge 1$ the pair is a
two-dimensional irrep, and for $\Lambda = 0$ there are two one-dimensional
ones, even and odd under $\sigma_v$:

$$
\begin{array}{c|ccc}
C_{\infty v} & E & 2C(\varphi) & \infty\sigma_v \\ \hline
\Sigma^+ & 1 & 1 & 1 \\
\Sigma^- & 1 & 1 & -1 \\
\Lambda \ge 1 & 2 & 2\cos\Lambda\varphi & 0
\end{array}
$$

The irreps with $\Lambda = 1, 2, 3$ are $\Pi$, $\Delta$, $\Phi$ (printed
`Pi`, `Delta`, `Phi`; `Lambda4`, `Lambda5`, ... above). $\Lambda$ is the
absolute value of the magnetic quantum number about the axis, $|m_l|$ for an
atomic orbital on the axis. In $D_{\infty h}$ every irrep $\Gamma$ of
$C_{\infty v}$ gives $\Gamma_g$ and $\Gamma_u$ with
$\chi(i\,R) = \pm\chi(R)$:

$$
\chi_{\Gamma_{g/u}}(i) = \pm\chi_\Gamma(E), \qquad
\chi_{\Gamma_{g/u}}\big(S(\varphi)\big) = \pm\chi_\Gamma\big(C(\varphi + \pi)\big), \qquad
\chi_{\Gamma_{g/u}}(C_2') = \pm\chi_\Gamma(\sigma_v) ,
$$

so $\chi(S(\varphi)) = \pm(-1)^\Lambda\, 2\cos\Lambda\varphi$ for
$\Lambda \ge 1$. The coordinates fall into $z \in \Sigma^+$
($\Sigma_u^+$), $(x, y) \in \Pi$ ($\Pi_u$), $R_z \in \Sigma^-$
($\Sigma_g^-$) and $(R_x, R_y) \in \Pi$ ($\Pi_g$); the quadratic forms
$x^2 + y^2$ and $z^2$ belong to $\Sigma^+$ ($\Sigma_g^+$), $(xz, yz)$ to
$\Pi$ ($\Pi_g$) and $(x^2 - y^2, xy)$ to $\Delta$ ($\Delta_g$).

**Two parities.** A name such as $\Sigma_u^+$ carries two independent
parities: the subscript g / u is the parity under the inversion $i$, the
superscript $\pm$ the parity under a mirror $\sigma_v$ through the axis.
Only $\Sigma$ has the second one, because for $\Lambda \ge 1$ the mirror
exchanges the components $+\Lambda$ and $-\Lambda$ and its character is 0.
The four one-dimensional rows of $D_{\infty h}$ are $\Sigma_g^+$
($x^2 + y^2$, $z^2$), $\Sigma_g^-$ ($R_z$), $\Sigma_u^+$ ($z$) and
$\Sigma_u^-$ ($z R_z$), with $\chi(C_2') = \chi(i)\,\chi(\sigma_v)$. The
printed Character Table, the reduction formula of a continuous group and a
hand check of the vibrations of CO2 are in
[section 02-34](crystod-group-noncrystallographic.md#02-34-point-groups-of-linear-molecules-cv-dh).

**Characters in the output.** The output writes
$c_k = 2\cos k\varphi$ (`ck = 2cos(k phi)`, the legend line under the
table). An $l$ shell has the characters of the subsection on the 7- to
18-fold axes with $\theta = \varphi$:

$$
\chi_l\big(C(\varphi)\big) = 1 + c_1 + \dots + c_l , \qquad
\chi_l(\sigma_v) = 1 , \qquad
\chi_l(i) = (-1)^l (2l + 1) ,
$$

$$
\chi_l\big(S(\varphi)\big) = (-1)^l \big[ 1 - c_1 + c_2 - \dots + (-1)^l c_l \big] ,
\qquad
\chi_l(C_2') = (-1)^l
$$

(p: `1+c1` and `c1-1`; d: `1+c1+c2` and `1+c2-c1`). A character over
$C(\varphi)$ is a polynomial in the $c_k$, and the multiplicities are read
from it directly:

$$
\chi\big(C(\varphi)\big) = n_{\Sigma^+} + n_{\Sigma^-} + \sum_{\Lambda \ge 1} n_\Lambda\, c_\Lambda ,
\qquad
\chi(\sigma_v) = n_{\Sigma^+} - n_{\Sigma^-} ,
$$

and in $D_{\infty h}$ the same with the $g$ and $u$ parts separated by
$\chi(i\,R)$. An $l$ shell on the axis therefore contains every $\Lambda$
from 0 to $l$ once, $\Sigma^+$ for $\Lambda = 0$, with the parity $(-1)^l$
at a centre of inversion: the f shell of the C atom of CO2 is
$\Sigma_u^+ + \Pi_u + \Delta_u + \Phi_u$. A set of atoms on the axis has
$\chi_{\mathrm{perm}} = N$ on $C(\varphi)$ and $\sigma_v$ (no operation of
$C_{\infty v}$ moves an atom) and the number of atoms at the centre on $i$,
$S(\varphi)$ and $C_2'$.

**The faithful finite subgroup.** The rotations by $\varphi = 2\pi k/n$ and
$n$ of the mirrors form $C_{nv} \subset C_{\infty v}$ (with the inversion,
$D_{nh} \subset D_{\infty h}$ for even $n$). On $C_{nv}$ the irrep $\Lambda$
has the characters $2\cos(2\pi k\Lambda/n)$, those of $E_\Lambda$, and
$E_\Lambda = E_{n-\Lambda}$: the restriction tells $\Lambda$ apart only for
$\Lambda < n/2$. `crystod-mol` computes in $C_{18v}$ and $D_{18h}$, where
$\Lambda = 0, 1, \dots, 8$ are all distinct and every function of an s, p,
d or f shell, of the axial vector and of the displacements ($\Lambda \le 3$)
is classified exactly; the names are mapped back as $A_1 \to \Sigma^+$,
$A_2 \to \Sigma^-$, $E_k \to \Lambda = k$, and in $D_{18h}$
$A_{1g} \to \Sigma_g^+$, $A_{2g} \to \Sigma_g^-$, $A_{2u} \to \Sigma_u^+$,
$A_{1u} \to \Sigma_u^-$, $E_{kg} \to \Lambda_g$, $E_{ku} \to \Lambda_u$.
$\Lambda = 9$ would appear as $B_1 + B_2$, so a $B$ irrep or a function with
$\Lambda > 8$ stops the run with an error message instead of a wrong label.
The class $2C(\varphi)$ is printed with the symbols $c_k$, which hold for
every angle, not only for the angles of $C_{18v}$.

**Two rotations and 3N - 5 vibrations.** The infinitesimal rotation about
the molecular axis, $\mathbf d_i = \omega\,\hat{\mathbf z} \times \mathbf r_i$,
vanishes for atoms on the axis. A linear molecule therefore has only the two
rotations $(R_x, R_y)$, and the characters of the previous subsection become

$$
\chi_{\mathrm{rot}}(R) = \det(R)\,\chi_{\mathrm{polar}}(R) - \chi_{\Sigma^-}(R) ,
\qquad
\Gamma_{\mathrm{rot}} = \Pi \ (C_{\infty v}), \quad \Pi_g \ (D_{\infty h}) ,
$$

($\chi_{\mathrm{rot}} = 2, c_1, 0$ and in $D_{\infty h}$ $2, -c_1, 0$ on
$i$, $S(\varphi)$, $C_2'$), so that $\Gamma_{\mathrm{vib}}$ has dimension
$3N - 5$. The Eckart conditions are the three of the translation,
$\sum_i m_i \mathbf d_i = 0$, and the two of the rotation,
$\sum_i m_i (\mathbf r_i \times \mathbf d_i)_{x,y} = 0$; the z component
of $\mathbf r_i \times \mathbf d_i$ vanishes identically. IR active are the
irreps of $(x, y, z)$, $\Sigma^+$ and $\Pi$ ($\Sigma_u^+$ and $\Pi_u$);
Raman active those of the quadratic forms, $\Sigma^+$, $\Pi$, $\Delta$
($\Sigma_g^+$, $\Pi_g$, $\Delta_g$). For CO2,
$\chi_{\mathrm{perm}} = 3, 3, 3, 1, 1, 1$ and

$$
\chi_{\mathrm{vib}} = 4,\ 2 + c_1,\ 2,\ -2,\ c_1,\ 0
\quad\Rightarrow\quad
\Gamma_{\mathrm{vib}} = \Sigma_g^+ + \Sigma_u^+ + \Pi_u ,
$$

the symmetric stretch (Raman), the antisymmetric stretch and the doubly
degenerate bend (IR): four vibrations at three frequencies.

**Level names of the MO diagrams.** A molecular orbital of a linear molecule
transforms as one of the irreps $\Sigma^+$, $\Pi$, $\Delta$, ... It is
never $\Sigma^-$ when it is built from atomic orbitals on the axis: its
$\Lambda = 0$ part is a combination of $m_l = 0$ functions, which no mirror
through the axis changes. The
diagrams name it with the lower-case letter $\sigma$, $\pi$, $\delta$,
$\varphi$, the parity in $D_{\infty h}$ and a running number counted from
the lowest level of that irrep, core levels included: the 16 valence
electrons of CO2 fill
$(3\sigma_g)^2 (2\sigma_u)^2 (4\sigma_g)^2 (1\pi_u)^4 (3\sigma_u)^2 (1\pi_g)^4$
after the cores $1\sigma_g$, $1\sigma_u$ (O 1s) and $2\sigma_g$ (C 1s).

## crystod-xrd: diffraction patterns

Background for the [crystod-xrd](crystod-xrd.md) page (sections 08-01 and 08-02).

### Superlattice reflections of a distorted structure (`crystod-xrd --parent`)

*Command:* `crystod-xrd --parent PARENT -c CHILD` — [08-02. Superlattice reflections and neutron patterns](crystod-xrd.md#08-02-superlattice-reflections-and-neutron-patterns---parent---radiation-neutron)

How `crystod-xrd --parent` decides which reflections of a distorted (child)
structure are new, at which k point of the parent Brillouin zone they sit, and
which parent irrep makes them appear.

#### Indexing child reflections on the parent lattice

The two structures (CIF or POSCAR, ordered) are paired by the symmetry-mode
analysis of `crystod-group --supergroup-cif`
([02-07. Symmetry-mode analysis](crystod-group.md#02-07-symmetry-mode-analysis---supergroup-cif)),
which also supplies the k stars that fold onto the child cell and the
displacement field of every irrep. Every reflection family of the child is
indexed on the parent lattice: integer parent indices make a **fundamental**
reflection (printed with the child intensity and that of the parent reference
structure on the same scale), fractional ones a **superlattice** reflection,
whose fractional part is the parent k point.

- `(h k l)_child` refers to the conventional cell of the child space group
  (spglib's standard setting) and comes with the multiplicity of the family
  (the orbit under the child point group plus Friedel partners).
  `(h k l)_parent` is the same reflection on the conventional cell of the
  parent, written with a common denominator. For a centred parent the
  conversion `h_conv = h_prim A^-T` is printed under `* Structures *`
  (Fm-3m ZrO<sub>2</sub> in the example directory: every fundamental has
  h, k, l all even or all odd, the superlattice reflections of the X point
  have mixed parity). Families that index to different parent k stars are
  never merged.
- The k vector printed in the summary is the star's representative; the
  reflections themselves sit on whichever arms the child's orientation
  selects.
- For a fundamental reflection the parent reference structure is evaluated at
  the same reflection with the same multiplicity and Lorentz factor and on
  the same scale (structure factors per parent primitive cell), so `I_parent`
  next to `I_child` measures how much the distortion changed it.

#### Complex-conjugate pairs across a k star and its -k star

In a parent with no operation taking k to -k (possible only in parents
without inversion), -k can be a star of its own; a complex-conjugate pair
then spans the two stars (`GP1GQ1` of a P1 parent tripled along a, the
families at GQ being the Friedel partners of those at GP). Both stars list
the pair with its one amplitude, their families are first order, and a note
under the summary says so. (The -k naming rules are those of
[k points: star arms, k + G, lines and -k](#k-points-star-arms-k--g-lines-and--k).)

#### Irrep shares of a superlattice reflection

The intensity of a superlattice reflection is split among the irreps of its
k star by evaluating the structure factor of the parent structure plus each
irrep's displacements alone. For a superlattice reflection the
`contributions` column gives the share of `|F_X|^2` of each irrep X of the
star, `F_X` the structure factor of the parent structure plus the
displacements of X alone (the parent itself contributes nothing). Shares are
exact for each irrep on its own; the interference between irreps of one star
is left out. Irreps of other stars contribute only through higher-order
terms and are not listed. A star along which the child is not distorted can
still carry intensity from such terms (harmonics of a modulation, couplings
of two stars): its reflections read `higher order`, and its summary says so.

A reflection carried by one irrep (share of at least 95 %) is **diagnostic**
for it, the one to look for in a measured pattern. A diagnostic family at
which its irrep is extinct at first order is marked `(higher order)`: it is
weak, carried by higher powers of the displacements of that irrep.

#### First-order extinction of superlattice reflections

A reflection is **extinct at first order** for an irrep X when the term of
`F_X` linear in the displacements of X vanishes at that reflection. When a
condition on the parent indices holds for exactly these families of the star
(`|h| = |k| = |l|`, `h = l`, `l = 0`, ...), it is printed; families that are
absent in the child altogether (systematic absences of the child space group,
not in the table) are counted. The extinction statements are first order in
the displacements: a reflection that is extinct at first order can still
have a share from higher orders. The `(3 3 3)/2`-type family of
CaTiO<sub>3</sub> is extinct at first order for R4+, yet its exact share is
28 % R4+, from the cubic term of the large R4+ tilt (1.25 Å).

#### Glazer rules for tilted perovskites from the structure factors

The antiphase octahedral tilt of I4/mcm SrTiO<sub>3</sub> doubles the cell
along all three cubic axes, and every superlattice reflection has half-odd
parent indices, `(o o o)/2`, at the R point. The irrep is R5- because the
parent CIF puts Sr at the origin; in the Ti-origin setting of the same
structure (as in the CaTiO<sub>3</sub> files) the same tilt is R4+.
The label is the one `--supergroup-cif` prints for the pair (see
[Irrep labels and the frame of a structure](#irrep-labels-and-the-frame-of-a-structure)).

Glazer classified the reflections of tilted perovskites by the parity of their
pseudocubic indices (A. M. Glazer, *Acta Cryst.* **A31**, 756 (1975)), and
Woodward and Reaney added the cation displacements (P. M. Woodward and
I. M. Reaney, *Acta Cryst.* **B61**, 387 (2005)): antiphase tilts give
`(o o o)/2` reflections at R, in-phase tilts `(o o e)/2` at M, antiparallel
A-cation shifts `(e e o)/2` at X, and a tilt about one axis is extinct for the
two indices across that axis being equal. The output of `crystod-xrd --parent`
reproduces these rules from the structure factors, in the axes of the
mapping: SrTiO<sub>3</sub> (a<sup>0</sup>a<sup>0</sup>c<sup>-</sup>) has its
R reflections extinct for `|h| = |k|`; in CaTiO<sub>3</sub> the in-phase axis
is the parent y axis (the doubled b axis of Pnma), so the M3+ reflections are
`(o e o)/2` and M3+ is extinct for `|h| = |l|` (all 24 such families are
absent in the child), the X5+ reflections are `(e o e)/2`, and the
a<sup>-</sup>a<sup>-</sup> tilt R4+ is extinct at first order for
`|h| = |k| = |l|`, which makes the `(1 1 1)/2`-type family at 20.05° a
diagnostic reflection of R5+ (99 %). R4+ dominates 34 of the 41 R families.

## crystod-slab: surface slabs

Background for the [crystod-slab](crystod-slab.md) page (section 09-01).

### Surface slabs: construction, polarity and Miller-index families (crystod-slab)

*Command:* `crystod-slab -c POSCAR --max-index 1` — [09-01. Surface slabs](crystod-slab.md#09-01-surface-slabs)

How `crystod-slab` builds a slab from a bulk structure, what its polar and
symmetric columns mean in terms of Tasker's classification of ionic surfaces,
and how the distinct Miller indices of `--max-index` follow from the Laue
group of the crystal. When you use `crystod-slab`, please cite
R. Kiribayashi *et al.*, *ACS Appl. Mater. Interfaces* **17**, 61872 (2025)
(the full citation is on the [command page](crystod-slab.md#09-01-surface-slabs)).

#### How pymatgen's SlabGenerator builds a slab

The slabs are built by pymatgen's `SlabGenerator`, as in the original
`script/slabkit.py`, in four steps for each Miller index `(h k l)`:

1. **Oriented unit cell.** A cell of the bulk lattice whose `a` and `b`
   vectors span the `(h k l)` plane and whose `c` vector is a lattice vector
   out of it (with `--max-normal-search N`, the combination of lattice vectors
   up to N that is closest to the surface normal).
2. **Terminations.** The atoms of the oriented cell are grouped into planes
   along `c` (atoms within 0.1 Å of each other along the normal share a
   plane), and a cut half-way between two neighbouring planes is a
   termination. Its position is the **shift**, in fractional `c` of the
   oriented cell. Terminations that give the same slab are merged, so each
   slab listed is distinct.
3. **Slab and vacuum.** Whole oriented cells are stacked along `c`: as many
   as it takes for their height to reach `--slab-size` (the minimum slab
   height, default 10 Å) hold the atoms, and as many as it takes to reach
   `--vacuum-size` (default 15 Å) are left empty. Both minima are thus
   rounded up to whole oriented cells, and the atoms span the stacked height
   less the gap at the cut, so the **thickness** of the table can come out
   below `--slab-size`.
4. **Reduction and centering.** The in-plane cell is reduced to a primitive
   one when pymatgen can (`--no-primitive` keeps that of the oriented cell),
   and the slab is moved so that its centre of mass sits at the middle of the
   cell (`c = 1/2`; `--no-center` keeps it where it was cut). pymatgen keeps
   the in-plane cell of the oriented unit cell when that cell cannot be
   reduced to the same `a` and `b`: the conventional NaCl (1 1 1) slab, for
   example, stays 2 x 2 (56.11 Å², 32 atoms), while the same surface cut from
   the primitive axes is 1 x 1 (14.03 Å², 8 atoms). `primitive in-plane cell:
   yes` in the settings block reports the setting, not the outcome.

In the SrTiO<sub>3</sub> run `crystod-slab -c
example/test_POSCARs/221_PPOSCAR_SrTiO3 --max-index 1`, every index has a
single termination: the two cuts of the (1 0 0) oriented cell, both between
an SrO and a TiO<sub>2</sub> plane, give the same slab, with an SrO face on
one side and a TiO<sub>2</sub> face on the other. Its columns work out as
follows:

- **thickness**: the distance between the outermost atoms along the surface
  normal. pymatgen counts the slab in whole oriented cells, here three cells
  of 3.945 Å (11.84 Å) for the minimum slab height of 10 Å, and the atoms
  span five of the six plane spacings of 1.97 Å in them, 9.86 Å; the
  thickness can therefore come out below `--slab-size`.
- **vacuum**: the rest of the cell height along the normal. Four cells
  (15.78 Å) were added for `--vacuum-size 15`, and the cell is 27.62 Å high,
  so 17.75 Å separate the slab from its periodic image.

The slabs of pymatgen `generate_all_slabs` with the same sizes, options and
indices are the same slabs.

`--lll-reduce` of `crystod-slab` keeps `a` and `b` in the surface, whereas
pymatgen's own `lll_reduce` LLL-reduces the whole slab cell and can tilt it
out of the surface: on SrTiO<sub>3</sub> (3 3 2) with `--slab-size 5
--vacuum-size 5` its area is 62.26 Å² against the 73.00 Å² of the surface
cell.

#### Tasker classification of polar slabs

In Tasker's classification of ionic surfaces (P. W. Tasker, *J. Phys. C* **12**,
4977 (1979)), a type I surface is a stack of neutral planes of the bulk
stoichiometry (NaCl (1 0 0) and (1 1 0)), a type II surface a stack of charged
planes whose repeat unit is symmetric and so carries no dipole (the F-Ca-F
unit of fluorite (1 1 1)), and a type III surface a stack of alternately
charged planes whose repeat unit has a dipole along the normal (NaCl (1 1 1),
ZnO (0 0 0 1)). A type III slab carries a dipole that grows with its
thickness, and its electrostatic energy diverges with it, so the surface as
cut is unstable: a real one reconstructs, is compensated or takes a
non-stoichiometric termination.

`crystod-slab` reports two properties of every slab, both as pymatgen defines
them: **polar** (a dipole per area along the normal above
10<sup>-3</sup> e/Å from the oxidation states, `Slab.is_polar`) and
**symmetric** (an operation of the slab turns the surface normal over, so the
two faces are equivalent, `Slab.is_symmetric`). The rock-salt cases come out
as in the textbook (`crystod-slab -c example/test_POSCARs/225_PPOSCAR_NaCl
--conventional --max-index 1 --no-files`: (1 1 1) polar, (1 1 0) and
(1 0 0) not polar and symmetric). The SrTiO<sub>3</sub> (1 1 0) and (1 1 1)
slabs of the `--max-index 1` run are polar (stacks of SrTiO/O<sub>2</sub> and
SrO<sub>3</sub>/Ti planes); the (1 0 0) slab, a stack of neutral SrO and
TiO<sub>2</sub> planes, is not, but its two faces differ.

#### Symmetrized slabs and their formal charge

`--symmetrize` removes atoms from one face of every asymmetric slab until the
two faces are equivalent, so the stoichiometry changes, and a slab with two
equivalent faces has no dipole. "Not polar" means no dipole about the slab
centre, not charge neutrality: the two symmetrized (1 0 0) slabs of
SrTiO<sub>3</sub> are neutral, but the symmetrized (1 1 0) slabs of
SrTiO<sub>3</sub>, Sr<sub>3</sub>Ti<sub>3</sub>O<sub>11</sub> and
Sr<sub>4</sub>Ti<sub>4</sub>O<sub>10</sub>, and the (1 1 1) slabs of NaCl,
Na<sub>12</sub>Cl<sub>16</sub> and Na<sub>16</sub>Cl<sub>12</sub>, carry
formal charges of -4 and +4 per cell: the Tasker type III dipole is traded
for a charged, non-stoichiometric slab. A run with a charged slab adds a
**charge** column (the net formal charge per cell from the oxidation states)
and a NOTE; the bundled `crystod-slab --example ScF3` gives
Sc<sub>2</sub>F<sub>7</sub> (-1) and Sc<sub>3</sub>F<sub>8</sub> (+1).

#### Distinct Miller indices under the Laue group of the crystal

The `--max-index N` list holds the indices with `|h|, |k|, |l| <= N` that are
distinct under the Laue group of the crystal: the rotations of its space
group (found by spglib at `--tolerance`, in the axes of the cell used) and
the inversion that turns a slab over, under which a Miller index `h` goes to
`h R` and `-h R`. Of the 26 indices with `|h|, |k|, |l| <= 1`, cubic symmetry
leaves three families for SrTiO<sub>3</sub>, the first of each in pymatgen's
order (low indices first).

The families of `--max-index` are found in the axes of the cell used, so
they hold for any setting. On the primitive rhombohedral cell of R-3c
AlF<sub>3</sub> the 3-fold axis permutes `h`, `k` and `l`, and the five
families are

```
 indices with |h|,|k|,|l| <= 1, distinct under the Laue group -3m: (1 1 1) (1 1 0) (1 1 -1) (1 0 0)
   (1 0 -1)
```

pymatgen's own `get_symmetrically_distinct_miller_indices` merges indices
under the symmetry of the lattice and, for a trigonal crystal, of its
hexagonal setting; on this cell it lists (1 1 0) and (1 0 1), which are the
same surface, and leaves out (1 1 -1), and on a cell whose lattice has more
symmetry than the crystal (a P1 cell, pyrite in Pa-3, a pseudo-cubic metric)
it leaves out surfaces. `crystod-slab` uses the crystal's own rotations
instead; for a crystal that is not trigonal and whose lattice has no more
symmetry than the crystal, such as cubic SrTiO<sub>3</sub>, the two lists
agree.
