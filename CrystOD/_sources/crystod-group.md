# crystod-group

Representation theory of point groups and space groups: one mode flag per
task. Find the task in the table and follow the link to its section. No
structure file is needed, except in the rows with `-c` or a CIF.

The point groups that are not crystallographic (icosahedral, pentagonal,
decagonal, octagonal, dodecagonal, axial of order 7 to 18, linear molecules)
have their own page:
[crystod-group: non-crystallographic point groups](crystod-group-noncrystallographic.md).

| Option | Value | Examples |
|---|---|---|
| `--pg` (`--pointgroup`, `--point-group`) | Hermann-Mauguin symbol of a point group ([list](crystod-group-noncrystallographic.md#point-groups)) | `m-3m`, `-43m`, `10/mmm` |
| `--sg` (`--spacegroup`, `--space-group`) | number or symbol of a space group; blanks, case and the `_` of a screw axis do not matter | `136`, `P4_2/mnm`, `P42/mnm`, `P 4_2/m n m` |
| `--kpoint` (`--qpoint`), in every `--sg` mode and with `--parent` | three coordinates in the primitive basis, or the name of a special point as `crystod-bz --show-kpoint --sg SG` prints it (any case) | `0 1/2 0`, `0,1/2,0`, `R`, `GM` (= `G`, `Gamma`) |
| `-o` (`--output`) | path of the file written by `--poscar2cif`, `--cif2poscar`, `--multiplet --visualize` and `--graph` | `-o SrTiO3.cif` |

:::{dropdown} Names of special points and k + G
A name stands for the ISO-IR vector that `crystod-bz --show-kpoint` prints.
`--table --sg` (and the other modes that took names before 0.5.1) print the
same vector reduced into [0, 1), which for 26 labels (groups 5, 8, 9, 12, 15:
Y, M; 38-41: S, R, Y, T) differs from it by a reciprocal-lattice vector: the
table is the same up to the order of its rows. Bloch basis functions at k and
k + G can belong to different irreps (39, 41: S, R):
`crystod-group --basis x y z --sg 39 --kpoint S` (the vector (0, 0, -1/2))
gives S1: [y, z], S2: [x], and `--kpoint 0 0 1/2` gives S2: [y, z], S1: [x].
:::

% Task table: one group of rows per mode flag (the bold rows). The order of the
% groups is the user's frequency of use, the most used first; the numbered
% sections follow the same order (a section of several modes stands at its most
% used mode; 02-28 is the command-line regression of the test suite and has no
% section; 02-30 to 02-33, 02-41 and 02-42 were added after the renumbering and
% take the next free numbers). Inside a group: the point-group form, then the
% space-group or structure-file form, then `--spinor`; one command per row.
% A new variant of a mode goes into the group of that mode and a new mode gets
% its own group. Do not add rows by feature or by date.
% The rows and the sections of the point groups that are not crystallographic
% (02-12, 02-22 to 02-27, 02-29, 02-34 to 02-40) are in
% crystod-group-noncrystallographic.md, which has its own task table in the
% same order of mode flags (split 2026-12-16).
% The page has no prose list of the modes and no prose description of this
% order (removed 2026-12-16: the table is the list). Keep the text above the
% table to a few lines.

| I want to ... | command | section |
|---|---|---|
| **`--product`: direct products of irreps** | | |
| multiply irreps of a point group | `crystod-group --product T2g T2g T1u --pg m-3m` | [02-01](#02-01-direct-products---product) |
| the same with the irreps typed in Bethe notation | `crystod-group --product GM4+ GM4+ --pg m-3m` | [02-13](#02-13-bethe-notation-for-point-group-irreps---pg) |
| multiply irreps of a space group (full irreps at the special k points) | `crystod-group --product R4+ X5+ --sg Pm-3m` | [02-01](#02-01-direct-products---product) |
| split a square into its symmetric and antisymmetric parts | `crystod-group --product T2g T2g --pg m-3m --symmetric --antisymmetric` | [02-02](#02-02-symmetrized-squares-and-jahn-teller-modes---symmetric---antisymmetric---jahn-teller) |
| the same for an irrep of a space group | `crystod-group --product R4+ R4+ --sg Pm-3m --symmetric --antisymmetric` | [02-02](#02-02-symmetrized-squares-and-jahn-teller-modes---symmetric---antisymmetric---jahn-teller) |
| multiply double-valued (spinor) irreps of a space group | `crystod-group --product -GM8- -GM7+ --sg Pm-3m` | [02-31](#02-31-direct-products-with-double-valued-irreps---product) |
| the same with the rows of a double point-group table | `crystod-group --product E1/2g G3/2u --pg m-3m` | [02-31](#02-31-direct-products-with-double-valued-irreps---product) |
| **`--parent`: isotropy subgroups of a space group** | | |
| know which subgroup a distortion gives | `crystod-group --parent Pm-3m --irrep R4+` | [02-03](#02-03-isotropy-subgroups---parent) |
| list the subgroups of every irrep at a k point | `crystod-group --parent Pm-3m --kpoint GM` | [02-03](#02-03-isotropy-subgroups---parent) |
| get the subgroups of several coupled irreps | `crystod-group --parent I4/mmm --irrep X3- X2+` | [02-03](#02-03-isotropy-subgroups---parent) |
| know which subgroups the bilinears of a double-valued (spinor) level give, structural and magnetic | `crystod-group --parent Pm-3m --irrep -GM8+` | [02-30](#02-30-isotropy-subgroups-of-the-bilinears-of-a-double-valued-irrep---parent) |
| **`--parent` with `--invariants` or `--secondary`: Landau free energy** | | |
| list the Landau free-energy terms of an irrep | `crystod-group --parent Pm-3m --irrep R4+ --invariants` | [02-04](#02-04-invariant-polynomials---invariants) |
| check whether a transition can be continuous (Landau and Lifshitz conditions) | `crystod-group --parent Pm-3m --irrep M1+ --invariants --degree 3` | [02-04](#02-04-invariant-polynomials---invariants) |
| get the free energy along one order-parameter direction | `crystod-group --parent Pm-3m --irrep R4+ --invariants --order-parameter a b 0` | [02-04](#02-04-invariant-polynomials---invariants) |
| find the coupling term of several order parameters | `crystod-group --parent I4/mmm --irrep X2+ X3- GM5- --invariants --degree 3` | [02-04](#02-04-invariant-polynomials---invariants) |
| list the secondary order parameters of a distortion | `crystod-group --parent Pm-3m --irrep R4+ --order-parameter a 0 0 --secondary` | [02-04](#02-04-invariant-polynomials---invariants) |
| **`--parent` with `--child`: irreps that give a known subgroup** | | |
| find the irreps that give a known subgroup | `crystod-group --parent Pm-3m --child I4/mcm` | [02-05](#02-05-reverse-lookup---child) |
| find the pairs of irreps that give a known subgroup | `crystod-group --parent Pm-3m --child Pnma --size 4 --coupled` | [02-05](#02-05-reverse-lookup---child) |
| **`--parent` with `--graph`: group-subgroup graph** | | |
| draw the group-subgroup graph of the isotropy subgroups | `crystod-group --parent Pm-3m --irrep R4+ M3+ --graph` | [02-06](#02-06-group-subgroup-graph---graph) |
| **`--supergroup-cif`: symmetry-mode analysis of an observed distortion** | | |
| decompose an observed distortion into the symmetry modes of the parent | `crystod-group --supergroup-cif HIGH.cif --subgroup-cif LOW.cif` | [02-07](#02-07-symmetry-mode-analysis---supergroup-cif) |
| **`--poscar2cif`: POSCAR to CIF** | | |
| convert a POSCAR into a CIF | `crystod-group --poscar2cif -c POSCAR` | [02-08](#02-08-poscar---cif---poscar2cif----cif2poscar) |
| **`--correlate`: correlation of the irreps of a group and a subgroup** | | |
| get the correlation table of a point group and a subgroup | `crystod-group --correlate --pg m-3m --subgroup 4/mmm` | [02-09](#02-09-correlation-and-compatibility---correlate---correlate-kpath) |
| the same for the double-valued (spin-orbit) rows of the double groups | `crystod-group --correlate --pg m-3m --subgroup 4/mmm --spinor` | [02-33](#02-33-compatibility-relations-of-double-valued-irreps---correlate---correlate-kpath---spinor) |
| see which irreps of a low-symmetry phase every irrep of the parent becomes, at every special k point (DCORREL) | `crystod-group --correlate --supergroup-poscar POSCAR_SrTiO3_Pm-3m --subgroup-poscar POSCAR_SrTiO3_I4mcm` | [02-09](#02-09-correlation-and-compatibility---correlate---correlate-kpath) |
| the same for the double-valued (spin-orbit) irreps | `crystod-group --correlate --supergroup-poscar POSCAR_SrTiO3_Pm-3m --subgroup-poscar POSCAR_SrTiO3_I4mcm --spinor` | [02-09](#02-09-correlation-and-compatibility---correlate---correlate-kpath) |
| **`--correlate-kpath`: compatibility relations along a line** | | |
| get the compatibility relations along a symmetry line | `crystod-group --correlate-kpath --sg Pm-3m --kpoint GM X` | [02-09](#02-09-correlation-and-compatibility---correlate---correlate-kpath) |
| the same for the double-valued (spin-orbit) small irreps | `crystod-group --correlate-kpath --sg Pm-3m --kpoint GM X --spinor` | [02-33](#02-33-compatibility-relations-of-double-valued-irreps---correlate---correlate-kpath---spinor) |
| **`--correlate-double-group`: band irreps with spin-orbit coupling** | | |
| see what each band irrep becomes with spin-orbit coupling (double-valued irreps) | `crystod-group --correlate-double-group --sg Pm-3m --kpoint R` | [02-10](#02-10-spin-orbit-compatibility---correlate-double-group) |
| **`--isotropy`: isotropy subgroups of a crystallographic point group** | | |
| know which symmetry an order parameter leaves in a crystallographic point group, with the point group and the space group of every isotropy subgroup | `crystod-group --isotropy --pg m-3m --irrep T2g` | [02-11](#02-11-isotropy-subgroups-of-the-crystallographic-point-groups---isotropy) |
| **`--cif2poscar`, `--cif-axis`: CIF to POSCAR and the axis setting** | | |
| convert a CIF into a POSCAR | `crystod-group --cif2poscar -c FILE.cif` | [02-08](#02-08-poscar---cif---poscar2cif----cif2poscar) |
| see which axis setting my CIF is in | `crystod-group --cif-axis -c FILE.cif` | [02-08](#02-08-poscar---cif---poscar2cif----cif2poscar) |
| rewrite it in another axis setting | `crystod-group --cif2poscar -c FILE.cif --spacegroup-set Amam` | [02-08](#02-08-poscar---cif---poscar2cif----cif2poscar) |
| **`--table`: character tables** | | |
| see the character table of a point group | `crystod-group --table --pg 3m` | [02-01](#02-01-direct-products---product) |
| see the characters of the small irreps of a space group at a k point | `crystod-group --table --space-group Pm-3m --kpoint 0 0.5 0.5` | [02-01](#02-01-direct-products---product) |
| see the double-group (spinor) character table of a point group | `crystod-group --table --pg m-3m --spinor` | [02-14](#02-14-double-group-tables-of-the-point-groups---table---spinor) |
| see the double-valued (spinor) characters of the little group of a k point, with the time-reversal degeneracies | `crystod-group --table --sg Pm-3m --kpoint R --spinor` | [02-32](#02-32-double-group-character-tables-of-the-little-group---table---sg---kpoint---spinor) |
| **`--basis`: irreps of given functions** | | |
| classify basis functions in a point group | `crystod-group --basis x y z --pg m-3m` | [02-15](#02-15-basis-functions---basis) |
| classify them in the little group of a k point of a space group | `crystod-group --basis x y z --sg Pm-3m --kpoint 0 0 0` | [02-15](#02-15-basis-functions---basis) |
| classify functions centred on the Wyckoff positions of a structure at every special k point, and see which atomic displacements transform as them (here the octahedral tilts of SrTiO3 as the axial vector centred on Ti) | `crystod-group --basis Rx Ry Rz -c POSCAR --element Ti --displacement O` | [02-41](#02-41-basis-functions-centred-on-the-wyckoff-positions-of-a-structure---basis--c-poscar) |
| **`--generate-basis`: basis functions of every irrep** | | |
| list the basis functions of every irrep of a point group, order by order | `crystod-group --generate-basis --point-group m-3m --order 2` | [02-16](#02-16-basis-function-generation---generate-basis) |
| the same for the little group of a k point of a space group | `crystod-group --generate-basis --sg Pm-3m --kpoint 0 0 0` | [02-16](#02-16-basis-function-generation---generate-basis) |
| the same centred on the Wyckoff positions of a structure, at every special k point (orders 1 to 3) | `crystod-group --generate-basis -c POSCAR --order 2` | [02-42](#02-42-basis-function-generation-on-the-wyckoff-positions-of-a-structure---generate-basis--c-poscar) |
| **`--ligand-field`: crystal-field splitting** | | |
| split an orbital in a crystal field | `crystod-group --ligand-field d --pg m-3m` | [02-17](#02-17-ligand-field-splitting---ligand-field) |
| the same in the double group (the levels with spin-orbit coupling) | `crystod-group --ligand-field d --pg m-3m --spinor` | [02-17](#02-17-ligand-field-splitting---ligand-field) |
| split the J multiplet of a rare-earth ion in a crystal field and list its allowed crystal-field parameters | `crystod-group --ligand-field J=15/2 --pg m-3m` | [02-17](#02-17-ligand-field-splitting---ligand-field) |
| the same from an f^n configuration (its Hund's-rule ground multiplet), here in the icosahedral group I_h | `crystod-group --ligand-field f9 --pg m-3-5` | [02-17](#02-17-ligand-field-splitting---ligand-field) |
| **`--multiplet`: multi-electron terms** | | |
| get the term symbols of a configuration | `crystod-group --multiplet T2g2 --pg m-3m --orbital d` | [02-18](#02-18-multi-electron-terms---multiplet) |
| draw the eigenstates of the terms (HTML viewer) | `crystod-group --multiplet "T2g^2" --pg m-3m --orbital d --visualize` | [02-18](#02-18-multi-electron-terms---multiplet) |
| **`--coset`: coset decomposition** | | |
| decompose a point group into the cosets of a subgroup | `crystod-group --coset --point-group m-3m --subgroup 4/mmm` | [02-19](#02-19-coset-decomposition---coset) |
| get the little co-group of a k point of a space group and one coset per arm of its star | `crystod-group --coset --sg Pm-3m --kpoint 0.5 0.5 0` | [02-19](#02-19-coset-decomposition---coset) |
| **`--jahn-teller`: Jahn-Teller active modes** | | |
| find the Jahn-Teller active modes of a degenerate level | `crystod-group --jahn-teller Eg --pg m-3m` | [02-02](#02-02-symmetrized-squares-and-jahn-teller-modes---symmetric---antisymmetric---jahn-teller) |
| find the pseudo-Jahn-Teller modes that couple two levels | `crystod-group --jahn-teller Eg T2g --pg m-3m` | [02-02](#02-02-symmetrized-squares-and-jahn-teller-modes---symmetric---antisymmetric---jahn-teller) |
| **`--decompose`: reduction of a representation** | | |
| decompose a representation into irreps from its characters | `crystod-group --decompose --point-group 3m --characters 3 0 1` | [02-20](#02-20-representation-decomposition---decompose) |
| **`--tensor`: allowed form of property tensors** | | |
| get the allowed form of a property tensor (piezoelectric, elastic, Raman, ...) of a point group | `crystod-group --tensor piezoelectric --pg 4mm` | [02-21](#02-21-property-tensors---tensor) |
| the same from a space group | `crystod-group --tensor elastic --sg P6_3mc` | [02-21](#02-21-property-tensors---tensor) |
| the same from a structure file | `crystod-group --tensor piezoelectric -c POSCAR` | [02-21](#02-21-property-tensors---tensor) |
| get the Raman tensor of every Raman-active irrep | `crystod-group --tensor raman --pg m-3m` | [02-21](#02-21-property-tensors---tensor) |

## 02-01. Direct products (`--product`)

*Example directory: `example/02-01_direct_product` (testsuite section 02-01); after pip install: `crystod-example 02-01`*

`--product` multiplies irreps and splits the product into irreps: of a point
group, or the full space-group irreps of the special k points with ISO-IR
labels. `--table` prints the character tables these products are worked out
with. Double-valued (spinor) irreps are factors too, with their bar labels or
the rows of `--table --spinor`
([section 02-31](#02-31-direct-products-with-double-valued-irreps---product)).

```{seealso}
**Theory:** [Direct products and character tables of space-group irreps](theory-representations.md#direct-products-and-character-tables-of-space-group-irreps-crystod-group---product---table) —
the wavevector selection rule and the line-by-line validation against
DIRPRO, why the space-group tables have one column per operation, and how
different spellings of a k point are labelled.
```

| Input | Command | Output |
|---|---|---|
| point group and irrep labels | `crystod-group --product T2g T2g T1u --point-group m-3m` | terminal: the product as a sum of irreps |
| space group and irreps of special k points | `crystod-group --product R4- R5+ --sg Pm-3m` | terminal: the product as a sum of full space-group irreps (ISO-IR labels), with a dimension check |
| point group | `crystod-group --table --point-group 3m` | terminal: the character table, one column per class |
| space group and a k point | `crystod-group --table --space-group Pm-3m --kpoint 0 0.5 0.5` | terminal: the characters of the small irreps of the little group at that k point |

### 02-01-A. Point-group irreps (`--pg`/`--point-group`)

```bash
crystod-group --product T2g T2g T1u --point-group m-3m
```

```
* Point group *
m-3m

* Direct product *
T2g*T2g*T1u

* Result *
 1(A1u) + 1(A2u) + 2(Eu) + 4(T1u) + 3(T2u)
```

- An irrep can also be typed in Bethe notation: `--product GM5+ GM5+ GM4-
  --point-group m-3m` prints the output above ([section 02-13](#02-13-bethe-notation-for-point-group-irreps---pg)).
- The other point-group families are listed in [Point groups](crystod-group-noncrystallographic.md#point-groups).

:::{dropdown} More examples
(`--product T2g T2g` alone gives `1(A1g) + 1(Eg) + 1(T1g) + 1(T2g)`; its
symmetric and antisymmetric parts are printed with `--symmetric` and
`--antisymmetric`, section 02-02, and are the singlet and triplet terms of
`--multiplet T2g2`, section 02-18.)

`--product E1 E2 --pg 5m` gives ` 1(E1) + 1(E2)`;
`--product E1 E1 --pg 1022` gives ` 1(A1) + 1(A2) + 1(E2)`;
`--product E2 E2 --pg 822` gives
` 1(A1) + 1(A2) + 1(B1) + 1(B2)`,
with exact characters.
:::

### 02-01-B. Space-group irreps (`--sg`/`--space-group`)

Decompose the direct product of **full space-group irreps** (the irreps at
high-symmetry k points, induced over their whole star) into full space-group
irreps with ISO-IR (ISOTROPY, Miller-Love) labels:

```bash
crystod-group --product R4- R5+ --sg Pm-3m
```

```
...
* Direct product (full space-group irreps) *
R4- x R5+ = GM2- + GM3- + GM4- + GM5-

* Dimension check (star size x small dim) *
3 x 3 = 9 -> 1 + 2 + 3 + 3 = 9
```

How to read the output:

- `* Dimension check *` verifies the reduction: star size x small dimension
  of each factor against the dimensions of the result.
- The k points of the factors may differ and three or more factors are
  accepted. The wavevector selection rule k1 + k2 = k3 (mod reciprocal
  lattice) over the star arms decides which stars appear.

:::{dropdown} Details of the output: non-tabulated stars and -k partners
* Products landing on symmetry lines outside the tabulated special points
  (DT, SM, LD, ...) are decomposed with on-the-fly `spgrep` small irreps and
  marked `[non-tabulated]`.
* When the stars of k and -k are distinct (a line that no symmetry element
  reverses), the star at the positive line parameter keeps the ISO-IR name
  and the other one carries the name ISOTROPY gives the -k partner, with the
  conjugate irreps (`P1 x X1 = LD1 + LD2 + LE1 + LE2` in I4: `LE1` is the
  conjugate of `LD1`). At a special point whose -k star is not tabulated (PA
  of I-4, KA and HA of P3) and on such lines `crystod`, `--atomic-orbital`,
  `crystod-phonon` and `crystod-mag` use the same names (`PA1` is the complex
  conjugate of `P1`); see
  [Irrep labels and the frame of a structure](theory-representations.md#irrep-labels-and-the-frame-of-a-structure).
:::

:::{dropdown} Citation
This is the offline counterpart of the **DIRPRO** program of the Bilbao
Crystallographic Server. If you use this feature in a publication, please
cite M. I. Aroyo, A. Kirov, C. Capillas, J. M. Perez-Mato and H. Wondratschek,
*Acta Cryst.* **A62**, 115-128 (2006), and the ISO-IR tables: H. T. Stokes,
B. J. Campbell and R. Cordes, *Acta Cryst.* **A69**, 388-395 (2013).
:::

### 02-01-C. Character tables for point groups (`--table --point-group`)

```bash
crystod-group --table --point-group 3m
```

```
* Character Table *
irrep      E(1)  C3(2)  sgv(3)
 A1 [GM1]     1      1       1
 A2 [GM2]     1      1      -1
 E  [GM3]     2     -1       0
```

How to read the output:

- The columns are the conjugacy classes with their sizes in parentheses.
- Every row has the Mulliken name and the Bethe notation in brackets: the Gamma
  label of the reference space group of the point group (P3m1 for 3m).

The groups that `--table` takes are listed in [Point groups](crystod-group-noncrystallographic.md#point-groups).

:::{dropdown} Details: conventions, other point groups, `--spinor`, `--show-irrep-table`
The characters of the 32 crystallographic point groups are computed with spgrep;
the class names, the matrices and the irrep names follow phonopy's convention
([Character tables of the 32 crystallographic point groups](theory-representations.md#character-tables-of-the-32-crystallographic-point-groups-in-bethe-notation)).
The Bethe notation is the label
that `--pg` also reads ([section 02-13](#02-13-bethe-notation-for-point-group-irreps---pg)). A
complex-conjugate pair, one row, carries its pair label (` E [GM3GM4]` in 4).
The other blocks of the point-group modes print the Mulliken names alone.
The icosahedral point groups `235` (= `532`) and `m-3-5` have exact tables with
tau = (1 + sqrt(5))/2, and their irreps can be multiplied in the same way.
The pentagonal and decagonal point groups have exact tables as well.
The tables of the 69 axial point groups with a principal axis of order 7 to 18
print the values that have no short closed form as `c1`,
`c2`, ... with a legend
([section 02-27](crystod-group-noncrystallographic.md#02-27-axial-point-groups-with-a-principal-axis-of-order-7-to-18---table---point-group-7--18mmm)).
With `--spinor` the character table of the double group (the double-valued
irreps E1/2, E3/2, ...) follows, for the 32 groups, the two icosahedral ones,
the seven pentagonal ones, the five decagonal ones, the fourteen
octagonal and dodecagonal ones
([section 02-14](#02-14-double-group-tables-of-the-point-groups---table---spinor))
and these 69 axial ones (section 02-37). The
same table is printed alongside a decomposition with `--show-irrep-table`:

```bash
crystod-group --product T2g T2g T1u --point-group m-3m --show-irrep-table
```
:::

### 02-01-D. Character tables for space groups (`--table --space-group`)

With `--space-group` and a `--kpoint`, the characters of the **small irreps of
the little group** at that k point are tabulated — the space-group counterpart
of the point-group table above:

```bash
crystod-group --table --space-group Pm-3m --kpoint 0 0.5 0.5
```

```
* Space group *
Pm-3m (221)

* k-point (primitive) *
 M [0.0, 0.5, 0.5]

* Character Table *
little group: P4/mmm (123)
table:
               irrep  1  2_100  2_010  2_001  4^+_100  4^-_100  2_011  2_01-1  -1  m_100  m_010  m_001  -4^+_100  -4^-_100  m_011  m_01-1
 irrep_1(1) = M1+(1)  1      1      1      1        1        1      1       1   1      1      1      1         1         1      1       1
 irrep_2(1) = M1-(1)  1      1      1      1        1        1      1       1  -1     -1     -1     -1        -1        -1     -1      -1
 irrep_3(1) = M3+(1)  1      1     -1     -1        1        1     -1      -1   1      1     -1     -1         1         1     -1      -1
 irrep_4(1) = M3-(1)  1      1     -1     -1        1        1     -1      -1  -1     -1      1      1        -1        -1      1       1
 irrep_5(2) = M5+(2)  2     -2      0      0        0        0      0       0   2     -2      0      0         0         0      0       0
 irrep_6(2) = M5-(2)  2     -2      0      0        0        0      0       0  -2      2      0      0         0         0      0       0
 irrep_7(1) = M2+(1)  1      1      1      1       -1       -1     -1      -1   1      1      1      1        -1        -1     -1      -1
 irrep_8(1) = M2-(1)  1      1      1      1       -1       -1     -1      -1  -1     -1     -1     -1         1         1      1       1
 irrep_9(1) = M4+(1)  1      1     -1     -1       -1       -1      1       1   1      1     -1     -1        -1        -1      1       1
irrep_10(1) = M4-(1)  1      1     -1     -1       -1       -1      1       1  -1     -1      1      1         1         1     -1      -1
```

How to read the output:

- The rows carry the ISO-IR labels (`irrep_N` is the internal `spgrep` name,
  `MN+/-` the physical label).
- The columns are individual symmetry operations in Seitz notation, not
  classes as in a point-group table.
- `--kpoint` also takes the name of a special point (`--kpoint R`).

:::{dropdown} Details of the output: k-point spellings, `--spinor`
The header names the k point (`M`) also for a non-representative arm such
as `(0, 1/2, 1/2)`; the rows carry the ISO-IR labels transported from the
tabulated arm. These are exactly the characters
against which the SALC, phonon, and spin analyses are reduced.

Any coordinates of a k point are accepted, and every spelling of one k
point gets the same labels. A k point whose star ISO-IR tabulates only
through -k (`PA`), and the -k partner on a line that no symmetry element
reverses (`DU`), carry ISOTROPY's partner name and the complex-conjugate
rows; see
[Irrep labels and the frame of a structure](theory-representations.md#irrep-labels-and-the-frame-of-a-structure)
and the examples in
[k-point spellings in the space-group character tables](theory-representations.md#k-point-spellings-in-the-space-group-character-tables).

With
`--spinor` the double-valued characters and the time-reversal cases
follow the table ([section 02-32](#02-32-double-group-character-tables-of-the-little-group---table---sg---kpoint---spinor)).
:::

## 02-02. Symmetrized squares and Jahn-Teller modes (`--symmetric`, `--antisymmetric`, `--jahn-teller`)

*Example directory: `example/02-02_symmetric_square` (testsuite section 02-02); after pip install: `crystod-example 02-02`*

`--symmetric` and `--antisymmetric` split the square of one irrep into its two
parts, and `--jahn-teller` reads the vibronic selection rules off them: which
quadratic forms, strains or two-electron terms an irrep carries, and which
vibrations can distort a degenerate electronic level.

:::{dropdown} Uses and double-valued irreps
They answer which quadratic forms, strains or two-electron terms an irrep
carries, and which vibrations can distort a degenerate electronic level: questions of
ligand-field, Jahn-Teller and Landau analyses. The squares of a
double-valued irrep (`--product -GM8+ -GM8+ --sg Pm-3m --symmetric
--antisymmetric`) are in [section 02-31](#02-31-direct-products-with-double-valued-irreps---product).
:::

```{seealso}
**Theory:** [Symmetrized squares and vibronic selection rules](theory-representations.md#symmetrized-squares-and-vibronic-selection-rules-crystod-group---symmetric---antisymmetric---jahn-teller) —
the characters of the two parts of a square and why the Jahn-Teller modes are
read off them, with worked physical examples.
```

| Input | Command | Output |
|---|---|---|
| point group and one irrep | `crystod-group --product T2g T2g --pg m-3m --symmetric --antisymmetric` | terminal: the product, its symmetric part `[T2g x T2g]` and its antisymmetric part `{T2g x T2g}` |
| point group and a degenerate level | `crystod-group --jahn-teller Eg --pg m-3m` | terminal: the Jahn-Teller active modes |
| point group and two levels | `crystod-group --jahn-teller Eg T2g --pg m-3m` | terminal: the symmetry-allowed pseudo-Jahn-Teller coupling modes |
| space group and an irrep of a special k point | `crystod-group --product R4+ R4+ --sg Pm-3m --symmetric --antisymmetric` | terminal: the two parts as full space-group irreps at the stars of k_a + k_b |

### 02-02-A. Point groups

```bash
crystod-group --product T2g T2g --pg m-3m --symmetric --antisymmetric
```

```
* Point group *
m-3m

* Direct product *
T2g*T2g

* Result *
 1(A1g) + 1(Eg) + 1(T1g) + 1(T2g)

* Symmetric square *
[T2g x T2g] = A1g + Eg + T2g
dimension: 6 = 1 + 2 + 3

* Antisymmetric square *
{T2g x T2g} = T1g
dimension: 3 = 3
```

How to read the output:

- `* Result *` is the plain product of section 02-01-A; the two irreps given
  to `--product` must be the same.
- `[T2g x T2g]` and `{T2g x T2g}` are the symmetric and antisymmetric parts;
  `dimension:` checks n(n+1)/2 and n(n-1)/2.
- The symmetric part holds the two-electron singlets, the antisymmetric part
  the triplets (`--multiplet T2g2`, section 02-18).

:::{dropdown} Details of the output
* `* Result *` is the plain product of section 02-01-A; each flag adds one block.
  The two irreps given to `--product` must be the same.
* `[T2g x T2g]` and `{T2g x T2g}` are the symmetric and antisymmetric parts;
  the `dimension:` line checks that they add up to n(n+1)/2 and n(n-1)/2.
* The symmetric part holds the quadratic forms of the components, the
  vibronic couplings and the orbital parts of two-electron singlets; the
  antisymmetric part holds the two-electron triplets. They are the spin
  singlets and triplets of two electrons in the level: `--multiplet T2g2`
  (section 02-18) gives `^3T1g` from the antisymmetric square and
  `^1A1g + ^1Eg + ^1T2g` from the symmetric one.
* For a vector irrep such as T1u the symmetric part is the scalar product and
  the quadrupole (`[T1u x T1u] = A1g + Eg + T2g`) and the antisymmetric part
  the vector product, an axial vector (`{T1u x T1u} = T1g`); see
  [The square of a vector](theory-representations.md#the-square-of-a-vector-scalar-product-quadrupole-and-vector-product).
* The point-group tables list a pair of complex-conjugate irreps as one real
  irrep (`E` of 3, 4, 6, `Eg` of m-3, ...), counted once per real copy:
  `--product E E --pg 3` gives `2(A) + 1(E)`, with `[E x E] = A + E` and
  `{E x E} = A`.
* An irrep can also be typed in Bethe notation: `--product GM5+ GM5+ --pg m-3m
  --symmetric --antisymmetric` prints the output above, `--jahn-teller GM3+
  --pg m-3m` is `--jahn-teller Eg --pg m-3m`, and a complex-conjugate pair is
  typed as its pair label (`GM2GM3` for E of 3;
  [section 02-13](#02-13-bethe-notation-for-point-group-irreps---pg)).
:::

### 02-02-B. Jahn-Teller and pseudo-Jahn-Teller modes

With one degenerate level, `--jahn-teller` lists the **Jahn-Teller active**
modes; with two levels, the **symmetry-allowed pseudo-Jahn-Teller coupling
modes** that can mix them:

```bash
crystod-group --jahn-teller Eg --pg m-3m
```

```
* Point group *
m-3m

* Jahn-Teller active modes *
[Eg x Eg] = A1g + Eg
JT-active: Eg
  (linear vibronic coupling allowed by symmetry; the Jahn-Teller theorem)
```

With two irreps:

```bash
crystod-group --jahn-teller Eg T2g --pg m-3m
```

```
* Point group *
m-3m

* Pseudo-Jahn-Teller coupling *
Eg x T2g = T1g + T2g
symmetry-allowed coupling modes: T1g + T2g
  (necessary condition only: a mode Q can mix the two levels when Gamma_Q
   occurs in the product; whether the mixing destabilizes the high-symmetry
   structure depends on the energy gap and the coupling strength, which
   symmetry does not give)
```

How to read the output:

- `JT-active` (one irrep) is `[Gamma x Gamma]` without the identity irrep.
- `symmetry-allowed coupling modes` (two irreps) are the non-totally-symmetric
  irreps of the plain product: a necessary condition only.

:::{dropdown} Details of the output and limits
With one degenerate level, `--jahn-teller` lists the **Jahn-Teller active**
modes, the vibrations that couple linearly to the level.

* `JT-active` (one irrep) is `[Gamma x Gamma]` without the identity irrep:
  the modes that couple linearly to the degenerate level. For `Eg` this is
  the E x e problem of an octahedral Eg level (the Q2, Q3 modes);
  `--jahn-teller T1u --pg m-3m` gives `JT-active: Eg + T2g`, and a
  nondegenerate level prints `JT-active: none`.
* `symmetry-allowed coupling modes` (two irreps) are the non-totally-symmetric
  irreps of the plain product: the modes that can mix the two levels. This is
  a necessary condition only; whether the mixing makes the high-symmetry
  structure unstable depends on the energy gap and the vibronic coupling
  constant, which symmetry does not give (I. B. Bersuker, *The Jahn-Teller
  Effect*, Cambridge University Press, 2006).
* With two identical labels (`--jahn-teller T1u T1u --pg m-3m`) an extra line
  gives the first-order Jahn-Teller modes of that level,
  `same degenerate level (first-order Jahn-Teller): [T1u x T1u] - A1g = Eg + T2g`,
  and the allowed-modes line is labelled `two different levels of symmetry
  T1u, ...`: the antisymmetric part (T1g here) can couple two distinct levels
  of that symmetry but never a level with itself.

`--jahn-teller` works with point groups (the local symmetry of a site or a
molecule) and with spinless levels. Whether a mode of the listed symmetry
exists depends on the structure: `crystod-phonon --vibration` gives the
vibrational irreps of a crystal (section 04-08 of
[crystod-phonon](crystod-phonon.md)).
:::

### 02-02-C. Space groups

With `--sg`, the squares of a full space-group irrep are reduced into the full
irreps at the stars of `k_a + k_b`, with the ISO-IR labels of section 02-01-B:

```bash
crystod-group --product R4+ R4+ --sg Pm-3m --symmetric --antisymmetric
```

```
* Space group *
Pm-3m (No. 221)

* K points (primitive basis) *
R: (1/2, 1/2, 1/2)   star of 1 arm(s)
GM: (0, 0, 0)   star of 1 arm(s)

* Direct product (full space-group irreps) *
R4+ x R4+ = GM1+ + GM3+ + GM4+ + GM5+
...
* Symmetric square (full space-group irreps) *
[R4+ x R4+] = GM1+ + GM3+ + GM5+
dimension: 6 = 1 + 2 + 3

* Antisymmetric square (full space-group irreps) *
{R4+ x R4+} = GM4+
dimension: 3 = 3
...
```

How to read the output:

- For R, `2k` is a reciprocal-lattice vector, so every term is at Gamma.
- For a star of several arms the square also has terms at the sums of two
  arms.

:::{dropdown} Details of the output
`k_a + k_b` are sums of two arms of the star.

* For R, `2k` is a reciprocal-lattice vector, so every term is at Gamma: the
  strains the octahedral tilt drives (GM3+ and GM5+, see `--secondary` in
  section 02-04) and the single quadratic invariant (GM1+, `I2_1` of section 02-04).
* For a star of several arms the square also has terms at the sums of two
  arms: `[X5+ x X5+]` of Pm-3m has `GM1+ + GM2+ + 2GM3+ + GM5+` at Gamma and
  `M1+ + M4+ + M5+` at M (X + X' = M).
* A complex-type irrep is squared in its physically irreducible real form
  `D + D*`, which a `note:` line names (`--product P1 P1 --sg I4/mcm
  --symmetric` squares `P1P3`, dimension 4). The identity irrep then also
  occurs in the antisymmetric square.
:::

:::{dropdown} Limits
`--jahn-teller` takes point groups only, and both modes treat
spinless (single-valued) irreps. With `--sg` the squared irrep must be a
tabulated irrep of a special k point. Both modes also take the other
point-group families ([Point groups](crystod-group-noncrystallographic.md#point-groups)):
`--jahn-teller E1 --pg 5m` gives `JT-active: E2`,
`--jahn-teller E3g --pg 10/mmm` gives `JT-active: E4g` and
`--jahn-teller E2 --pg 8mm` gives `JT-active: B1 + B2`.
:::

:::{dropdown} From Python

**Python API.** The point-group squares are `{irrep: multiplicity}`
dictionaries (zeros included), the space-group square a
`SquareDecomposition`; there is no MCP tool for this section:

```python
from crystod import group

ct = group.get_character_table("m-3m")
group.symmetric_square(ct, "m-3m", "T2g")       # {'A1g': 1, ..., 'Eg': 1, 'T2g': 1, ...}
group.antisymmetric_square(ct, "m-3m", "T2g")   # {..., 'T1g': 1, ...}
group.jahn_teller_modes("m-3m", "Eg")            # JahnTellerModes(active={'Eg': 1}, ...)
group.SpaceGroupIrrepAlgebra("Pm-3m").decompose_square("R4+")   # SquareDecomposition
```
:::

## 02-03. Isotropy subgroups (`--parent`)

*Example directory: `example/02-03_isotropy_subgroup` (testsuite section 02-03); after pip install: `crystod-example 02-03`*

`--parent` answers which space group a distortion produces. When a distortion
transforming as an irrep of the parent space group condenses, the symmetry
drops to its **isotropy subgroup**, which depends on the direction of the
order parameter. The value the flag takes is the **parent** group.

```{seealso}
**Theory:** [Isotropy subgroup of an order-parameter direction](theory-isotropy-subgroups.md#isotropy-subgroup-of-an-order-parameter-direction-crystod-group---parent) —
the definition H(eta) = {g : D(g) eta = eta}; [Complex- and pseudoreal-type irreps](theory-isotropy-subgroups.md#complex--and-pseudoreal-type-irreps-doubled-real-form) —
the doubled real form behind the pair labels.
```

| Input | Command | Output |
|---|---|---|
| parent space group and an irrep | `crystod-group --parent Pm-3m --irrep R4+` | terminal: every order-parameter direction type with its isotropy subgroup, cell size and index |
| the same and a direction | `crystod-group --parent Pm-3m --irrep GM4- --order-parameter 0 0 a` | terminal: that subgroup in full (cell relation, basis, origin), with the Landau and Lifshitz conditions |
| parent and a special k point | `crystod-group --parent Pm-3m --kpoint GM` | terminal: the tables of all irreps of the k point as one table |
| parent and several irreps | `crystod-group --parent I4/mmm --irrep X3- X2+` | terminal: the single-irrep tables and the table of the coupled order parameters |
| parent and a double-valued irrep | `crystod-group --parent Pm-3m --irrep -GM8+` | terminal: the bilinears of the spinor level split by time reversal and their isotropy subgroups ([section 02-30](#02-30-isotropy-subgroups-of-the-bilinears-of-a-double-valued-irrep---parent)) |

Omit `--order-parameter` to enumerate every direction type:

```bash
crystod-group --parent Pm-3m --irrep R4+
```

```
...
* Irrep *
R4+: order parameter dimension 3

* Order parameter directions and isotropy subgroups *
irrep                subgroup           size  index
R4+(0,0,a)           140 I4/mcm         2     6    
R4+(a,a,a)           167 R-3c           2     8    
R4+(0,a,a)           74 Imma            2     12   
R4+(0,a,b)           12 C2/m            2     24   
R4+(a,a,b)           15 C2/c            2     24   
R4+(a,b,c)           2 P-1              2     48   
...
```

With a direction, that subgroup is printed in full with its cell relation,
and three lines under the irrep give the Landau and Lifshitz conditions for a
continuous transition ([section 02-04](#02-04-invariant-polynomials---invariants)):

```bash
crystod-group --parent Pm-3m --irrep GM4- --order-parameter 0 0 a
```

```
...
* Irrep *
GM4-: order parameter dimension 3
  Landau condition: satisfied (no cubic invariant)
  Lifshitz condition: satisfied (no Lifshitz invariant)
  -> a continuous transition is allowed

* Isotropy subgroup *
GM4-(0,0,a) -> P4mm (No. 99)
cell size 1, index 6
sublattice basis (parent primitive units): (1,0,0), (0,1,0), (0,0,1)
conventional basis (parent conventional units): (0,0,1), (1,0,0), (0,1,0)
origin: (0,0,0)
...
```

How to read the output:

- `irrep`: the irrep with the order-parameter direction; `subgroup`: number
  and symbol; `size`: the cell size; `index`: [G:H].
- Zone-boundary irreps carry their full star: `;` separates the star arms and
  `,` the components within one arm.
- A complex- or pseudoreal-type irrep is reported in its doubled real form
  under a pair label (`P1P2`).

:::{dropdown} Details of the output
The R4+ table above is the complete Howard-Stokes octahedral-tilt
classification of perovskites, in one command. Give a direction to get that subgroup in full, with the cell
relation you need to build it. With a direction (and with `--invariants`,
`--degree` and `--secondary`), three lines under the irrep give the two
symmetry conditions for a continuous (second-order) transition: the
**Landau condition** (no cubic invariant of the order parameter) and the
**Lifshitz condition** (no invariant of the form Q_i dQ_j/dx - Q_j dQ_i/dx,
which would make the order parameter modulate away from its k point); both
are explained in [section 02-04](#02-04-invariant-polynomials---invariants).

* `irrep`: the irrep with the order-parameter direction; `subgroup`: the
  number and symbol of the isotropy subgroup; `size`: the cell size; `index`:
  the index [G:H].
* Zone-boundary irreps carry their full star (order-parameter dimension =
  arms x small dimension) and the cell enlargement is detected automatically.
* Following ISOTROPY, the order-parameter components are grouped arm by
  arm: `;` separates the star arms and `,` the components within one arm
  (R4+ of Pm-3m: one arm x small dim 3 -> `(a,a,b)`; M3+: three arms x small
  dim 1 -> `(a;b;c)`; X5+: three arms x small dim 2 -> `(a,b;0,0;0,0)`).
* A decimal is printed with as many digits as it takes not to read as an
  exact fraction it is not (`0.7504a`, never `0.75a` = 3/4 a), and a ratio is
  printed as small integers only when it is exactly that ratio, so every
  direction a table prints either reads back to its own subgroup or is
  refused.
* When the induced irrep is of complex or pseudoreal type (Frobenius-Schur
  indicator 0 or -1), the order parameter lives in the physically
  irreducible **doubled real form**: the order-parameter dimension doubles
  and the irrep is reported under an ISOTROPY-style pair label
  (`crystod-group --parent Ia-3d --irrep P2` prints `P1P2`, order-parameter
  dimension 8). Separately tabulated +k/-k stars pair across the stars in the
  same way (`P1` of I-42d -> `P1PA1`, `H1` of P3 -> `H1HA1`); the pair labels
  are those of the ISOSUBGROUP tables (`K2KA2` and `K3KA3` at K of P3, `H3H6`
  and `H4H5` at H of P6_3/m).
:::

:::{dropdown} Giving a direction and a pair label

Giving a direction (`--order-parameter`) and a pair label (`--irrep`):

- Letters in `--order-parameter` are free parameters.
- A direction read off a table can be passed back as it is printed:
  `--order-parameter a -a 0`, `--order-parameter "a;-a;0"` and
  `--order-parameter "(a;-a;0)"` are the same direction (`M3+(a;-a;0) ->
  I4/mmm (No. 139)` for M3+ of Pm-3m).
- Every token after `--order-parameter` up to the next `--option` is a
  component, so a leading minus sign is never taken for an option.
- A component may carry an exact factor (`2a`, `-0.5a`, `1/2a`) or be a sum
  of such terms (`a+b-c-d`, `2a-1/2b`), as the tables print them:
  `--parent Ia-3d --irrep P1 --order-parameter 2a 2b 2c 2d a+b-c-d -a+b-c+d
  a+b+c+d a-b-c+d` gives C2 (No. 5), index 96.
- The decimals the tables print for irrational factors (`0.282a` at K of
  P6_3/mmc, `-0.3999b+0.917c` at W of Fm-3m) are rounded, so they are
  refused, alone or inside a sum: read those entries from the listing
  instead.
- `--irrep` takes a pair label as `--kpoint` prints it (`--parent P6_3/m
  --irrep H1H2 H3H6` is `--irrep H1 H3`): the order parameter is built from
  the member listed first in the tables, the member the `--kpoint` table
  uses, so its components read the same; two irreps that are not a
  complex-conjugate pair are refused with the pair of the first one (`H1H3`:
  the order parameter of H1 is H1H2).
:::

### Every irrep of a k point (`--kpoint`)

With `--kpoint` in place of `--irrep`, the tables of **all irreps of one
special k point** are printed as a single table: the survey to start from
when the irrep of the distortion is not known yet.

| Input | Command | Output |
|---|---|---|
| parent and a special k point (name or coordinates) | `crystod-group --parent Pm-3m --kpoint GM` | terminal: the `--irrep` tables of every irrep of the k point, as one table |

```bash
crystod-group --parent Pm-3m --kpoint GM
```

```
* Supergroup *
Pm-3m (No. 221)

* Kpoint *
GM
k = (0, 0, 0) in the primitive basis, star of 1 arm(s)

* Order parameter directions and isotropy subgroups *
irrep                subgroup           size  index
GM1+(a)              221 Pm-3m          1     1    
GM2+(a)              200 Pm-3           1     2    
GM3+(a,0)            123 P4/mmm         1     3    
GM3+(a,b)            47 Pmmm            1     6    
GM4+(0,0,a)          83 P4/m            1     6    
GM4+(a,a,a)          148 R-3            1     8    
GM4+(0,a,a)          12 C2/m            1     12   
GM4+(a,b,c)          2 P-1              1     24   
GM5+(a,a,a)          166 R-3m           1     4    
GM5+(0,0,a)          65 Cmmm            1     6    
GM5+(a,a,b)          12 C2/m            1     12   
GM5+(a,b,c)          2 P-1              1     24   
GM1-(a)              207 P432           1     2    
GM2-(a)              215 P-43m          1     2    
GM3-(a,0)            89 P422            1     6    
GM3-(0,a)            111 P-42m          1     6    
GM3-(a,b)            16 P222            1     12   
GM4-(0,0,a)          99 P4mm            1     6    
GM4-(a,a,a)          160 R3m            1     8    
GM4-(0,a,a)          38 Amm2            1     12   
GM4-(0,a,b)          6 Pm               1     24   
GM4-(a,a,b)          8 Cm               1     24   
GM4-(a,b,c)          1 P1               1     48   
GM5-(0,0,a)          115 P-4m2          1     6    
GM5-(a,a,a)          155 R32            1     8    
GM5-(0,a,a)          38 Amm2            1     12   
GM5-(a,a,b)          5 C2               1     24   
GM5-(0,a,b)          6 Pm               1     24   
GM5-(a,b,c)          1 P1               1     48   
...
```

How to read the output:

- Each irrep contributes exactly the rows of its own `--irrep` table (`GM4-`:
  the ferroelectric one; `GM3+`: the Jahn-Teller one).
- A complex-conjugate pair is listed once, under its pair label
  (`--parent Pm-3 --kpoint GM` lists `GM2+GM3+`).

:::{dropdown} Details of the output
The tables are printed in the order of the ISO-IR tables.

* Each irrep contributes exactly the rows of its own `--irrep` table, so
  `GM4-` above is the ferroelectric table (P4mm, R3m, Amm2, ...) and `GM3+`
  the Jahn-Teller one.
* The second line of the `* Kpoint *` block gives the tabulated arm and the
  number of arms of the star.
* The two members of a complex-conjugate pair share one physically
  irreducible order parameter and are listed once, under their pair label
  (`--parent Pm-3 --kpoint GM` lists `GM2+GM3+`, not `GM2+` and `GM3+`). The
  block of a pair is the `--irrep` table of its first member (`GM2+`), and the
  order-parameter components refer to the basis built from that member: to
  resolve a direction read off the table, pass that label (`--irrep GM2+
  --order-parameter ...`). The partner (`--irrep GM3+`) reaches the same
  subgroups, but its components may refer to a different basis of the same
  order parameter. A pair whose partner sits at the -k point (`K2KA2` at K of
  P3) has a single member at the k point and is listed under the pair label
  as well.
* The label column is as wide as the longest label of the k point. The notes
  of the single-irrep mode are collected under the table. If the enumeration
  of one irrep fails, the others are still printed and the failed irrep is
  named in a `note: LABEL: not enumerated (...)` line; the command exits with
  an error only when no irrep of the k point could be enumerated.
:::

:::{dropdown} Giving the k point

Giving the k point:

- By its ISO-IR name (`GM`, `R`, `X`, `M`, ...; the case is ignored, and
  `G`/`Gamma` are read as `GM`) or by three coordinates in the primitive
  reciprocal basis, fractions allowed (write thirds as `1/3`, or with three
  decimals, `0.333`).
- Coordinates may be those of any arm of the star and may differ from it by a
  reciprocal lattice vector: `--kpoint 0.5 0.5 0.5`, `--kpoint -1/2 1/2 1/2`
  and `--kpoint R` print the same table, and `--kpoint 0 0.5 0.5` is the M
  table.
- Only the tabulated special points can be listed: a name the space group
  does not have, or coordinates on a symmetry line or plane or at a general
  point, stop with an error that lists the available k points with their
  coordinates (so does `--parent SG` with neither `--irrep` nor `--kpoint`);
  an irrep label given to `--kpoint` is answered with its k point and the
  `--irrep` form.
- `--kpoint` cannot be combined with `--irrep` or `--order-parameter`.
:::

:::{dropdown} Run time and the Python call

Run time: most k points take a few seconds. The W point of the F-centred
cubic groups (Fm-3m, Fd-3m, Fm-3c, Fd-3c), with order parameters of up to 12
dimensions, takes 20 to 40 seconds. On an Apple M3 Ultra, `--kpoint W` took
21 s for Fm-3c, 22 s for Fd-3m, 28 s for Fm-3m and 37 s for Fd-3c, and the
12-dimensional `--irrep W5` of Fm-3m alone took 19 s. Nothing is printed
until the table is complete.
From Python, `crystod.group.isotropy_subgroups_at_kpoint("Pm-3m", "GM")`
returns the same table as data ([Python API](python-api.md)).
:::

### Coupled order parameters (several irreps)

Giving `--irrep` **several labels** enumerates the isotropy subgroups of the
**coupled** order parameters: the space groups reached when several
distortions condense simultaneously.

| Input | Command | Output |
|---|---|---|
| parent and several irreps | `crystod-group --parent I4/mmm --irrep X3- X2+` | terminal: the single-irrep table of every irrep, then the table of the coupled order parameters |
| the same and a coupled direction | add `--order-parameter 0 a 0 c` (the concatenated components) | terminal: that coupled subgroup in full (here Cmc2_1) |

```bash
crystod-group --parent I4/mmm --irrep X3- X2+
```

```
...
* Order parameter directions and isotropy subgroups (X3- alone) *
irrep                subgroup           size  index
X3-(0;a)             63 Cmcm            2     4
X3-(a;a)             136 P4_2/mnm       4     4
X3-(a;b)             58 Pnnm            4     8

* Order parameter directions and isotropy subgroups (X2+ alone) *
irrep                subgroup           size  index
X2+(0;c)             64 Cmce            2     4
X2+(c;c)             127 P4/mbm         4     4
X2+(c;d)             55 Pbam            4     8

* Order parameter directions and isotropy subgroups (coupled) *
irrep                subgroup           size  index
X3-(0;a) X2+(0;c)    36 Cmc2_1          2     8
X3-(0;a) X2+(c;0)    62 Pnma            4     8
X3-(a;a) X2+(c;c)    38 Amm2            4     16
X3-(0;a) X2+(c;d)    26 Pmc2_1          4     16
X3-(a;b) X2+(0;c)    31 Pmn2_1          4     16
X3-(a;b) X2+(c;d)    6 Pm               4     32
...
```

How to read the output:

- The single-irrep tables come first, then the coupled table; every irrep
  keeps its own free-parameter letters.
- X2+ and X3- at the *same* X arm give polar `Cmc2_1`, *crossed* arms give
  nonpolar `Pnma`.

:::{dropdown} Details of the output and more examples
The coupled order parameters are the stabilizers on the direct sum of the
irreps.

* The single-irrep tables of every given irrep are printed first, then the
  coupled table.
* The first column of the coupled table groups the components irrep by
  irrep, and every irrep keeps its own free-parameter letters (X3-: a, b;
  X2+: c, d -- the amplitudes of different irreps are always independent).
* Every coupled direction condenses *all* the irreps with nonzero amplitude
  (a zero irrep would just reproduce the single-irrep tables above).
* The arm combinations matter: for the n = 2 Ruddlesden-Popper structure
  above, condensing the octahedral rotation (X2+) and tilt (X3-) at the
  *same* X arm gives the polar hybrid-improper ferroelectric ground state
  `Cmc2_1` (= A2_1am, as in Ca3Ti2O7), while *crossed* arms give nonpolar
  `Pnma`.

`--order-parameter` then takes the concatenated components
(`--order-parameter 0 a 0 c` above resolves to Cmc2_1), and
`--parent Pm-3m --irrep R4+ M3+` reproduces the full Howard-Stokes table of
*mixed* perovskite tilt systems (a-a-c+ = `R4+(0,a,a) M3+(a;0;0)` -> Pnma,
a+a+c- -> P4_2/nmc, a0b-c+ -> Cmcm, ...).
:::

:::{dropdown} Validation and citation
`--parent` is the offline counterpart of **ISOSUBGROUP** of the ISOTROPY
Software Suite (https://iso.byu.edu) and reproduces its published strata
tables. Where a stratum's enantiomorphic partner differs from the ISOTROPY
software, a note is printed under the output.

```{seealso}
**Theory:** [Validation against ISOSUBGROUP](theory-isotropy-subgroups.md#validation-of-crystod-group---parent-against-isosubgroup) — the exhaustive validation sweep, the known exceptions, and the citation to give if you use this feature.
```
:::

## 02-04. Invariant polynomials (`--invariants`)

*Example directory: `example/02-04_invariants` (testsuite section 02-04); after pip install: `crystod-example 02-04`*

`--invariants` writes down the Landau free energy of an order parameter: the
invariant polynomials of its components degree by degree, up to `--degree N`
(default 4), whether a continuous transition is possible, how several order
parameters couple and which secondary distortions a direction drives.

```{seealso}
**Theory:** [Landau free-energy invariants and the Landau and Lifshitz conditions](theory-representations.md#landau-free-energy-invariants-and-the-landau-and-lifshitz-conditions-crystod-group---invariants) —
how the invariants are found, counted and checked against the Molien series.
```

| Input | Command | Output |
|---|---|---|
| parent and an irrep | `crystod-group --parent Pm-3m --irrep R4+ --invariants --degree 4` | terminal: the Landau and Lifshitz conditions and the invariant polynomials degree by degree |
| parent and several irreps | `crystod-group --parent I4/mmm --irrep X2+ X3- GM5- --invariants --degree 3` | terminal: the invariants of the direct sum by multidegree, and the lowest coupling term |
| an irrep and a direction | `crystod-group --parent Pm-3m --irrep R4+ --invariants --order-parameter a b 0` | also the free energy restricted to that direction |
| an irrep and a direction | `crystod-group --parent Pm-3m --irrep R4+ --order-parameter a 0 0 --secondary` | terminal: the isotropy subgroup and its secondary order parameters |

```bash
crystod-group --parent Pm-3m --irrep R4+ --invariants --degree 4
```

```
* Supergroup *
Pm-3m (No. 221)

* Irrep *
R4+: order parameter dimension 3
  Landau condition: satisfied (no cubic invariant)
  Lifshitz condition: satisfied (no Lifshitz invariant)
  -> a continuous transition is allowed

* Invariant polynomials (degree <= 4) *
Order-parameter components: (Q1, Q2, Q3), in the order of the direction patterns (a, b, c)
degree 2: 1 invariant
  I2_1 = Q1^2 + Q2^2 + Q3^2
degree 3: none
degree 4: 2 invariants (1 from lower degrees, 1 new)
  I2_1^2
  I4_1 = Q1^2*Q2^2 + Q1^2*Q3^2 + Q2^2*Q3^2
Numbers of invariants checked against the Molien series.

Conventions and validation: ISOTROPY INVARIANTS (https://iso.byu.edu):
D. M. Hatch and H. T. Stokes, J. Appl. Cryst. 36, 951-952 (2003).
```

How to read the output:

- `Q1, Q2, ...` are the components in the real basis of the direction
  patterns of `--parent` (`Q1` is the letter `a` of the first slot).
- Products of lower-degree invariants (`I2_1^2`) are listed by name; the new
  invariants are named `I<degree>_<n>`.
- `degree 3: none` is the **Landau condition**; the last line before the
  references checks the counts against the Molien series.
- Coefficients printed with six decimals are not exact and depend on the
  real basis chosen for the irrep.

:::{dropdown} Details of the output
`--invariants` writes down the Landau free energy of a structural (or any
other) order parameter: the terms allowed in the expansion, whether a
continuous transition is possible, how several order parameters couple and
which secondary distortions a given direction drives. It is meant for anyone
who models a phase transition or interprets a distortion found by a
calculation or a refinement. The command lists a basis of the **invariant
polynomials** of the order-parameter components degree by degree, up to
`--degree N` (default 4), in place of the isotropy-subgroup table.

* `Q1, Q2, ...` are the order-parameter components in the real basis of the
  direction patterns of `--parent` (component `Q1` is the letter `a` of the
  first slot, and so on, arm by arm; a complex-type pair such as `R4R5` of
  P-43n has its real and imaginary components arm by arm).
* For every degree the number of linearly independent invariants is given.
  Products of lower-degree invariants (`I2_1^2`) are listed by name; the
  remaining **new** invariants are named `I<degree>_<n>` and written out in
  reduced row-echelon form (graded lexicographic order, `Q1^n` first), with
  exact coefficients (fractions, multiples of `sqrt(2)`, `sqrt(3)`,
  `sqrt(6)`) where they exist and six decimals otherwise.
* The number of invariants at every degree is checked against the **Molien
  series** (the line `Numbers of invariants checked against the Molien
  series.`); a mismatch stops the command with an error.
* `degree 3: none` is the **Landau condition**, one of the two symmetry
  requirements for a continuous transition; it is necessary but not
  sufficient. The other is the **Lifshitz condition** (below). The three-arm
  M1+ of Pm-3m, for instance, has the cubic invariant `I3_1 = Q1*Q2*Q3`
  (`example/02-04_invariants`), while the in-phase tilt M3+ has none.
* Coefficients printed with six decimals are not exact: they appear when the
  real basis chosen for the irrep (at the W points of Fm-3m, for example)
  makes the coefficients irrational, so they depend on that basis. The
  Python objects keep the full-precision values.
* The last two lines name the conventions and validation reference, ISOTROPY
  INVARIANTS. Its polynomials can look different (permuted or rotated
  components), while the numbers of invariants agree.
:::

:::{dropdown} Limits
`--invariants` takes the tabulated irreps of the special k points
(not `--kpoint` and not the symmetry lines). A degree whose linear problem
has more than 20000 monomials (a 12-component irrep at degree 8, for
example) is refused before any work with `ERROR: ... lower --degree`; above
5000 a warning is printed.
:::

### Landau and Lifshitz conditions

The runs with `--invariants`, `--order-parameter`, `--degree` or
`--secondary` print both conditions under the irrep. The breathing irrep M1+
of Pm-3m fails the Landau condition:

```bash
crystod-group --parent Pm-3m --irrep M1+ --invariants --degree 3
```

```
* Supergroup *
Pm-3m (No. 221)

* Irrep *
M1+: order parameter dimension 3 (star of 3 arm(s) x small dim 1)
  Landau condition: violated (1 cubic invariant)
  Lifshitz condition: satisfied (no Lifshitz invariant)
  -> a continuous transition is forbidden (Landau)

* Invariant polynomials (degree <= 3) *
Order-parameter components: (Q1, Q2, Q3), in the order of the direction patterns (a; b; c)
degree 2: 1 invariant
  I2_1 = Q1^2 + Q2^2 + Q3^2
degree 3: 1 invariant
  I3_1 = Q1*Q2*Q3
...
```

How to read the output:

- **Landau condition**: the number of cubic invariants; a cubic term makes
  the transition first order.
- **Lifshitz condition**: the number of Lifshitz invariants
  Q_i dQ_j/dx - Q_j dQ_i/dx.
- The verdict line names the condition that forbids a continuous transition.

:::{dropdown} Details of the output
The plain enumeration
`--parent SG --irrep IR [IR2 ...]` and the `--parent SG --kpoint K` table
leave them out.

* **Landau condition**: the number of cubic invariants (the `degree 3`
  count above). A cubic term makes the transition first order.
* **Lifshitz condition**: the number of independent Lifshitz invariants
  Q_i dQ_j/dx - Q_j dQ_i/dx. A Lifshitz term makes a modulated
  (incommensurate) phase near the k point more favourable than the
  commensurate one; at W of Fm-3m, for example, W5 has one.
* The verdict line says whether a continuous transition is allowed, or
  which condition forbids it (`(Landau)`, `(Lifshitz)`, `(Landau and
  Lifshitz)`).
* Both conditions are symmetry requirements: necessary, not sufficient. A
  transition that satisfies both can still be first order.
:::

### Direct sums and coupling terms

Several `--irrep` labels give the invariants of the **direct sum**, listed by
**multidegree**; the lowest **coupling term** is named after the list. With
two octahedral modes and a polar mode of the n = 2 Ruddlesden-Popper parent,
this is the trilinear term of hybrid improper ferroelectricity:

```bash
crystod-group --parent I4/mmm --irrep X2+ X3- GM5- --invariants --degree 3
```

```
...
* Invariant polynomials (degree <= 3) *
Order-parameter components: (X2+_1, X2+_2, X3-_1, X3-_2, GM5-_1, GM5-_2), in the order of the direction patterns (a; b | c; d | e, f)
degree (2, 0, 0): 1 invariant
  I(2,0,0)_1 = X2+_1^2 + X2+_2^2
degree (1, 1, 0): none
degree (1, 0, 1): none
degree (0, 2, 0): 1 invariant
  I(0,2,0)_1 = X3-_1^2 + X3-_2^2
...
degree (1, 1, 1): 1 invariant
  I(1,1,1)_1 = X2+_1*X3-_1*GM5-_1 + X2+_1*X3-_1*GM5-_2 + X2+_2*X3-_2*GM5-_1 - X2+_2*X3-_2*GM5-_2
...
Lowest-order coupling term: degree (1, 1, 1), 1 invariant
Numbers of invariants checked against the Molien series.
...
```

How to read the output:

- The components line separates the irreps with ` | `.
- A multidegree whose every entry is at least 1 is a coupling term.

:::{dropdown} Details of the output
Several `--irrep` labels give the invariants of the **direct sum**: the
variables are named `<label>_<n>`, and the invariants are listed by
**multidegree** (the degree in the components of every irrep), in the order
of total degree and then from the first irrep to the last. A multidegree
whose every entry is at least 1 is a **coupling term**; the lowest one is
named after the list. With two octahedral modes and a polar mode of the
n = 2 Ruddlesden-Popper parent, this is the trilinear term of hybrid improper
ferroelectricity (Benedek and Fennie, Phys. Rev. Lett. 106, 107204 (2011)).

The components line separates the irreps with ` | `. The coupling term
counts every invariant of its multidegree, products of lower-degree
invariants included: for the two perovskite tilts `--irrep R4+ M3+` the
lowest coupling is the biquadratic `degree (2, 2), 2 invariants`, and up to
degree 3 the line reads `No coupling term up to total degree 3`. A coupling
invariant may still vanish for a particular order-parameter direction (the
amplitudes may sit on star arms that the term does not connect);
`--secondary` below tests the coupling in a given direction.
:::

### Free energy along a direction

With `--order-parameter`, `--invariants` also prints the free energy
restricted to that direction, per degree (separated by `; `):

```bash
crystod-group --parent Pm-3m --irrep R4+ --invariants --order-parameter a b 0
```

```
...
Restricted to (a,b,0) [C2/m (12)]:
degree 2: a^2 + b^2
degree 4: a^4 + b^4; a^2*b^2
...
```

The bracket names the isotropy subgroup of the direction.

:::{dropdown} Details of the output
With `--order-parameter`, `--invariants` also prints the free energy
restricted to that direction: every invariant is evaluated on the direction
pattern, polynomials that vanish or depend linearly on the others are
dropped, and the rest is given per degree (separated by `; `).

`(a,0,0)` [I4/mcm] and `(a,a,a)` [R-3c] both reduce to `a^2` and `a^4`: a
one-parameter direction has a single term per even degree. The bracket names
the isotropy subgroup of the direction.
:::

### Secondary order parameters (`--secondary`)

`--secondary` (with `--order-parameter`) lists the **secondary order
parameters**: the other irreps with a component fixed by the isotropy
subgroup H, driven by a coupling term `Q^m eta`.

| Input | Command | Output |
|---|---|---|
| parent, irrep(s) and a direction | `crystod-group --parent Pm-3m --irrep R4+ --order-parameter a 0 0 --secondary` | terminal: the isotropy subgroup, then the irreps it allows to appear, with their coupling term and type |

```bash
crystod-group --parent Pm-3m --irrep R4+ --order-parameter a 0 0 --secondary
```

```
...
* Isotropy subgroup *
R4+(a,0,0) -> I4/mcm (No. 140)
cell size 2, index 6
...

* Secondary order parameters *
H = I4/mcm (140), index 6
irrep  k              dim  n_free  direction   coupling  type
GM1+   (0,0,0)        1    1       (a)         Q^2 eta   strain
GM3+   (0,0,0)        2    1       (0.577a,a)  Q^2 eta   strain
R4+    (1/2,1/2,1/2)  3    1       (a,0,0)     -         primary
coupling: lowest invariant Q^m eta (Q primary, eta this irrep) that does not vanish on the fixed space of H, total degree <= 4
...
```

How to read the output:

- `n_free` and `direction`: the dimension and the pattern of the fixed space
  of the irrep under H.
- `coupling`: the lowest term `Q^m eta` that does not vanish on the fixed
  space of H; `type`: `primary`, `polar`, `strain` or `other`.
- A listed irrep is *allowed* to appear; the table does not say how large.

:::{dropdown} Details of the output and more examples
When an order parameter condenses along a direction, every other irrep with
a component fixed by the isotropy subgroup H may appear as well, driven by a
coupling term `Q^m eta`. `--secondary` (with `--order-parameter`) lists these
**secondary order parameters** after the isotropy subgroup.

* `irrep`, `k`, `dim`: the ISO-IR label (pair label for a complex pair), the
  tabulated k vector of its star (primitive basis) and the order-parameter
  dimension.
* `n_free`: the number of free parameters of the irrep fixed by H, i.e. the
  dimension of its fixed space.
* `direction`: that fixed space as a direction pattern of the irrep (its own
  letters, starting from `a`).
* `coupling`: the lowest coupling term to the primary order parameter Q that
  does not vanish when Q lies in the fixed space of H (the stratum of the
  direction, which is the direction itself unless it is non-generic, such as
  Fm-3m W1 `(a;0;0;0;0;0)` whose fixed space is `(a;b;0;0;0;0)`),
  `Q^m eta` (`Q1^i Q2^j eta` for two primary irreps; equally low terms are
  separated by `, `); `> N` when there is none up to total degree N
  (`--degree`, default 4), and `> N (monomial limit)` when the search stopped
  because the next degree has more than 20000 monomials. It is `-` for the
  primary irreps.
* `type`: `primary` (a given irrep), `polar` (a Gamma irrep other than the
  identity in the polar vector representation: the subgroup is polar),
  `strain` (the identity irrep, or a Gamma irrep in the symmetric square of
  the vector representation: a spontaneous strain), `other`.
* A listed irrep is *allowed* to appear: its component is not forbidden by
  the symmetry of H, and the coupling term says at which order in Q it is
  driven. The table does not say how large it is; that needs the coupling
  coefficients of the free energy.

The I4/mcm tilt phase thus has a volume strain (GM1+) and a tetragonal
strain (GM3+) and nothing polar. For the hybrid improper ferroelectric,
`--parent I4/mmm --irrep X2+ X3- --order-parameter 0 a 0 c --secondary`
(H = Cmc2_1) lists `GM5-` as `polar` with the coupling `Q1^1 Q2^1 eta`, and
for the a-a-c+ perovskite tilts, `--parent Pm-3m --irrep R4+ M3+
--order-parameter 0 a a d 0 0 --secondary` (H = Pnma) lists X5+ (`Q1^1 Q2^1
eta`), R5+ and M2+ besides the Gamma strains: the standard secondary modes of
Pnma perovskites.
:::

:::{dropdown} Limits
The candidates are the irreps of the Gamma point and of the tabulated special
k points with a star arm in the reciprocal lattice of the subgroup's
translations (the others average to zero over those translations). Points of
that reciprocal lattice on symmetry lines or planes have no tabulated irreps
and are not covered; when there are any, a `not covered` line lists them.
:::

:::{dropdown} From Python

**Python API.** The invariants come as an `InvariantBasis`, the Landau and
Lifshitz conditions as a `LandauLifshitz` record, the lowest coupling term as
a `CouplingTerm` (`None` when there is none up to `max_degree`), and the
secondary order parameters as a list of `SecondaryOrderParameter` records.
The MCP tool is `crystod_invariants` (`space_group`, `irreps`, `degree`, and
an optional `direction` that adds the restricted free energy and the
secondary order parameters):

```python
from crystod import group

basis = group.invariant_polynomials("Pm-3m", ["R4+"], degree=4)
print(basis.counts)                         # {1: 0, 2: 1, 3: 0, 4: 2}
print(basis.polynomials[4][0].expression)   # Q1^2*Q2^2 + Q1^2*Q3^2 + Q2^2*Q3^2
print(group.landau_lifshitz("Pm-3m", "R4+"))
# LandauLifshitz(n_cubic=0, n_lifshitz=0, continuous_allowed=True)
term = group.coupling_terms("I4/mmm", ["X2+", "X3-", "GM5-"], max_degree=3)
print(term.multidegree, term.trilinear)     # (1, 1, 1) True
for row in group.secondary_order_parameters("Pm-3m", "R4+", "a 0 0"):
    print(row.label, row.n_free, row.direction_pattern, row.coupling, row.kind)
```

`crystod.invariants.invariants_of_matrices(matrices, parts, degree)` takes any
finite group of real orthogonal matrices (one per element), e.g. a point-group
representation.
:::

## 02-05. Reverse lookup (`--child`)

*Example directory: `example/02-05_child_lookup` (testsuite section 02-05); after pip install: `crystod-example 02-05`*

`--child` goes the other way from section 02-03: given the parent G and the
space-group type H of an observed low-symmetry phase (symbol or number), it
lists every irrep direction at the special k points of G whose isotropy
subgroup has type H. It answers "which distortion of the parent can produce
this phase?", the offline counterpart of the reverse search of ISOSUBGROUP.

```{seealso}
**Theory:** [Reverse lookup of isotropy subgroups: coupled pairs and enantiomorphs](theory-isotropy-subgroups.md#reverse-lookup-of-isotropy-subgroups-coupled-pairs-and-enantiomorphs-crystod-group---child) —
how the coupled pairs are searched, and when an enantiomorphic partner counts.
```

| Input | Command | Output |
|---|---|---|
| parent and the type of the observed phase | `crystod-group --parent Pm-3m --child I4/mcm` | terminal: every stratum (irrep, k point, direction) whose isotropy subgroup has that type, with cell size, index and setting |
| the same with filters | `crystod-group --parent Pm-3m --child 140 --index 12 --kpoint M` | the same, restricted by index, cell size or k point |
| pairs of irreps | `crystod-group --parent Pm-3m --child Pnma --size 4 --coupled --kpoint R M` | also the coupled pairs of irreps that give the type only together |

The single-irrep form:

```bash
crystod-group --parent Pm-3m --child I4/mcm
```

```
building the isotropy table of Pm-3m: GM (1 of 4) ...
building the isotropy table of Pm-3m: R (2 of 4) ...
building the isotropy table of Pm-3m: X (3 of 4) ...
building the isotropy table of Pm-3m: M (4 of 4) ...

* Supergroup *
Pm-3m (No. 221)

* Subgroup *
I4/mcm (No. 140)

* Isotropy table *
40 irreps at the special k points GM, R, X, M; 243 strata
cache: ~/.cache/crystod/isotropy/221_0.5.1.json.gz (written)

* Isotropy subgroups of type I4/mcm *
irrep  k  direction      size  index  conventional basis         origin
R3+    R  (0,a)          2     6      (0,-1,1),(0,1,1),(-2,0,0)  (0,1/2,1/2)
R4+    R  (0,0,a)        2     6      (-1,0,1),(1,0,1),(0,2,0)   (0,0,0)
R3-    R  (a,0)          2     6      (0,-1,1),(0,1,1),(-2,0,0)  (1/2,0,0)
R5-    R  (0,0,a)        2     6      (-1,0,1),(1,0,1),(0,2,0)   (1/2,1/2,1/2)
M5+    M  (0,0;0,a;a,0)  4     12     (2,0,0),(0,2,0),(0,0,2)    (0,0,0)
M5+    M  (0,0;a,0;0,a)  4     12     (2,0,0),(0,2,0),(0,0,2)    (1/2,1/2,1/2)
M1-    M  (0;a;a)        4     12     (2,0,0),(0,2,0),(0,0,2)    (0,0,1/2)
M2-    M  (0;a;a)        4     12     (2,0,0),(0,2,0),(0,0,2)    (0,0,1/2)
M3-    M  (0;a;a)        4     12     (2,0,0),(0,2,0),(0,0,2)    (1/2,1/2,0)
M4-    M  (0;a;a)        4     12     (2,0,0),(0,2,0),(0,0,2)    (1/2,1/2,0)
...
```

How to read the output:

- Each row is a stratum: the order-parameter directions with one isotropy
  subgroup, up to conjugacy in G.
- `irrep`, `k`, `direction`: the stratum as `--parent Pm-3m --kpoint K` lists
  it; the octahedral tilt `R4+(0,0,a)` is the second row.
- `size`, `index`: the cell size and [G:H]; `conventional basis`, `origin`:
  the setting of the subgroup.
- The progress lines and `* Isotropy table *` report the cached table.

:::{dropdown} Details of the output and limits
With `--coupled` the command also lists the pairs of irreps that give H
together.

* Each row is a stratum: the set of order-parameter directions with one
  isotropy subgroup, up to conjugacy in G.
* `irrep`, `k`, `direction`: the stratum, exactly as
  `--parent Pm-3m --kpoint K` lists it; `--parent SG --irrep IR
  --order-parameter ...` with that direction reproduces the row. The
  octahedral tilt `R4+(0,0,a)` of the perovskites is the second row.
* `size`, `index`: the cell size (primitive volume ratio) and the index
  [G:H].
* `conventional basis`, `origin`: the setting of the subgroup (rows in
  parent conventional units), as `--order-parameter` prints it; the origin is
  reduced into [0,1) by a parent lattice translation, so `--order-parameter`
  may print it shifted by whole cell vectors.
* The progress lines and the `* Isotropy table *` block report the cached
  table the lookup reads (below).

**Limits.** Only the special k points of the ISO-IR tables are covered (no
symmetry lines or planes), and `--coupled` searches pairs of two distinct
irreps (not three or more order parameters, and not two copies of one
irrep).
:::

:::{dropdown} The isotropy table

**The isotropy table.** The first `--child` run for a parent enumerates all
strata of all irreps at all special k points of the ISO-IR tables (one
progress line per k point on stderr) and writes them, with their settings,
a generic order-parameter vector and the projector onto every stratum, to

```
$CRYSTOD_CACHE_DIR/isotropy/<number>_<version>.json.gz
```

where `CRYSTOD_CACHE_DIR` defaults to `~/.cache/crystod` and `<version>` is
the installed CrystOD version (the table follows the label and setting
conventions of that version, so no table is shipped with the package). Later
runs read the file (the `(read)` state), so a lookup takes about a second;
`--no-cache` rebuilds the table and rewrites the file. The file also records
a fingerprint of the CrystOD sources it was built with (the enumeration,
label and setting code and the ISO-IR data); a file with another fingerprint
is rebuilt, so an updated installation never reads a stale table. Building takes a few
seconds for most parents (Pm-3m 5 s, I4/mmm 2 s) and about a minute for the
large W stars of the face-centred cubic groups.
:::

:::{dropdown} Several rows of one type

**Several rows of one type.** A subgroup type can be embedded in G in several
ways (orientations of the subgroup axes, origins of its cell); each embedding
is its own stratum and its own row, told apart by the conventional basis and
origin: the two `M5+` rows above are I4/mcm cells with their origins at
different points of the parent cell. Different irreps of one type (`R4+` and `R5-`) also give
different embeddings. A complex-type pair whose partner sits at the -k star
(`H1HA1` of P3_1 spans H and HA) is one order parameter and is listed once,
at the first of the two stars; `--kpoint HA` selects the same rows.
:::

:::{dropdown} Filters

**Filters.** `--size N` and `--index N` keep the strata with that cell size or
index [G:H]; `--kpoint K [K ...]` keeps those k points (names, or three
coordinates of any arm of one point). The filters are listed on a `selected:`
line:

```bash
crystod-group --parent Pm-3m --child 140 --index 12 --kpoint M
```
:::

:::{dropdown} No single irrep

**No single irrep.** A subgroup that needs two coupled order parameters is not
in the table. The perovskite Pnma tilt system (a-b+a-, cell size 4) is the
coupled R4+ + M3+ result of section 02-03; a single irrep gives Pnma only with
cell size 8 (`X5+`, `X5-`, as in ISOSUBGROUP):

```bash
crystod-group --parent Pm-3m --child Pnma --size 4
```

```
...
* Isotropy subgroups of type Pnma *
no single-irrep stratum of type Pnma (No. 62) with size 4;
the subgroup may need two coupled irreps (--coupled)
...
```
:::

:::{dropdown} Coupled pairs (`--coupled`)

**Coupled pairs (`--coupled`).** `--coupled` searches the pairs of irreps,
first the pairs of two irreps at the same k point, then the pairs at
different k points, and lists every coupled stratum (both amplitudes
nonzero) whose isotropy subgroup has type H, in a block after the
single-irrep one:

```bash
crystod-group --parent Pm-3m --child Pnma --size 4 --coupled --kpoint R M
```

```
...
* Coupled isotropy subgroups of type Pnma *
20 irreps pass the point-group filter; 190 pairs searched
(90 at the same k point, 100 at different k points)
irrep1  dir1     irrep2  dir2     size  index  conventional basis           origin
R4+     (0,a,a)  M2+     (d;0;0)  4     24     (-1,-1,0),(0,0,-2),(1,-1,0)  (0,0,0)
R4+     (0,a,a)  M3+     (d;0;0)  4     24     (-1,-1,0),(0,0,-2),(1,-1,0)  (0,0,0)
R4+     (0,a,a)  M2-     (d;0;0)  4     24     (0,0,2),(-1,-1,0),(1,-1,0)   (0,1/2,1/2)
...
R5-     (0,a,a)  M3-     (d;0;0)  4     24     (0,0,2),(-1,-1,0),(1,-1,0)   (0,1/2,0)
every row needs both irreps: neither irrep alone has this isotropy subgroup
...
```

The second row is the tilt system a-b+a- of section 02-03 (`R4+(0,a,a)
M3+(d;0;0)`), with the setting `--order-parameter 0 a a d 0 0` prints; the
other rows are the same space-group type from other pairs (other atoms
moving, or the cell shifted). Without `--kpoint` all 780 pairs of the 40
irreps of Pm-3m are searched (32 rows of size 4, about 10 s). The directions
use the letters of `--parent SG --irrep IR1 IR2` (the second irrep's letters
continue after the first one's), and a row is listed only when both irreps
are needed: a pair in which one irrep alone already has the subgroup (the
other one being one of its secondary order parameters) is left out. Other
known cases: `--parent I4/mmm --child Cmc2_1 --coupled` gives the hybrid
improper ferroelectric `X2+ (0;a)` + `X3- (0;c)` (size 2, index 8) among
others, and `--parent Cmcm --child Pna2_1 --coupled` the pair `Y4+ (a)` +
`Y2- (b)`.

One progress line per pair of k points goes to stderr once the search has run
for a few seconds. `--secondary` adds, for every row, the secondary order
parameters of [section 02-04](#secondary-order-parameters---secondary)
(`* Secondary order parameters *` blocks, as `--parent SG --irrep IR1 IR2
--order-parameter ... --secondary` prints them; `--degree N` sets the highest
coupling degree).
:::

:::{dropdown} Enantiomorphic partners

**Enantiomorphic partners.** In a parent with improper operations, a stratum
whose listed type is the enantiomorphic partner of H (P4_122/P4_322,
P4_132/P4_332, ...) counts as a match, and a `note:` names those rows:

```bash
crystod-group --parent P4_2/mcm --child P4_322
```

```
...
* Isotropy subgroups of type P4_322 *
irrep  k  direction  size  index  conventional basis       origin
Z3     Z  (0,a)      2     4      (1,0,0),(0,1,0),(0,0,2)  (0,0,3/4)
Z4     Z  (0,a)      2     4      (1,0,0),(0,1,0),(0,0,2)  (0,0,1/4)

note: 95 <-> 91 (P4_322 <-> P4_122) are enantiomorphic partner types: an
improper operation of the parent maps the order parameter of such a stratum to
another one of the same stratum whose stabilizer is the partner. The rows
Z3(0,a) at Z, Z4(0,a) at Z are listed with a stabilizer of type P4_122
(No. 91).
...
```

A Sohncke parent (no improper operation, e.g. P4_222 or P3_1) lists only rows
of type H itself and prints no note (`--parent P4_222 --child P4_122` gives
`Z1` and `Z3`, while `Z2` and `Z4` give P4_322, as in ISOSUBGROUP).
:::

:::{dropdown} From Python

**Python API.** The matches come as a list of `IsotropyMatch` records, the
coupled ones as `CoupledIsotropyMatch` records and the whole table as an
`IsotropyTable`:

```python
from crystod import group

for match in group.find_isotropy_irreps("Pm-3m", "R-3c", size=2):
    print(match)        # R4+(a,a,a) (R) -> R-3c (No. 167), size 2, index 8 ...
for match in group.find_coupled_isotropy_irreps("Pm-3m", "Pnma", size=4):
    print(match)        # R4+(0,a,a) X5+(0,0;d,d;0,0) -> Pnma (No. 62), size 4, index 24 ...
table = group.isotropy_table("Pm-3m")       # cached as above
for stratum in table.select([140], kpoints=["R"]):
    print(stratum.label, stratum.direction, stratum.basis, stratum.vector)
```

`find_isotropy_irreps(..., coupled=True)` returns both kinds in one list.
The MCP tool is `crystod_find_isotropy_irreps` (`parent`, `child`, the
optional filters `size`, `index`, `kpoints`, and `coupled`), which reads the
same cached table.
:::

## 02-06. Group-subgroup graph (`--graph`)

*Example directory: `example/02-06_subgroup_graph` (testsuite section 02-06); after pip install: `crystod-example 02-06`*

`--graph` draws the isotropy subgroups of one irrep, or of the direct sum of
several, as a group-subgroup lattice in layers by index. It shows at a glance
which phases a set of order parameters can produce and which of them are
group-subgroup related.

```{seealso}
**Theory:** [Group-subgroup graphs of isotropy subgroups](theory-isotropy-subgroups.md#group-subgroup-graphs-of-isotropy-subgroups-crystod-group---graph) —
when two nodes are joined, and how the graph of R4+ and M3+ reproduces the
group-subgroup relations of the Howard-Stokes tilt systems.
```

| Input | Command | Output |
|---|---|---|
| parent and one or more irreps | `crystod-group --parent Pm-3m --irrep R4+ M3+ --graph` | terminal: the subgroups layer by layer and the node table; file `SUBGROUP_Pm-3m_R4+_M3+.html`, the graph as an interactive page |
| the same | add `--graph-dot` | also `SUBGROUP_Pm-3m_R4+_M3+.dot` (Graphviz DOT) |

For the two perovskite tilts:

```bash
crystod-group --parent Pm-3m --irrep R4+ M3+ --graph --graph-dot
```

```
...
* Group-subgroup graph *
25 nodes (the parent and 24 strata), 56 edges (0 dashed)
  index 1: Pm-3m (221)
  index 6: P4/mbm (127), I4/mcm (140)
  index 8: R-3c (167), Im-3 (204)
  index 12: Imma (74), I4/mmm (139), P4/mbm (127)
  index 24: C2/m (12), C2/c (15), Pnma (62), Cmcm (63), P4_2/nmc (137),
    Immm (71)
  index 48: Cmcm (63), P-1 (2), P2_1/m (11), C2/m (12), P2_1/c (14), Pmmn (59)
  index 64: R-3 (148)
  index 96: C2/c (15), P-1 (2), P2_1/m (11)
  index 192: P-1 (2)

* Nodes *
node  subgroup        size  index  direction              maximal in   from parent
1     Pm-3m (221)     1     1      -                      -            -
2     P4/mbm (127)    2     6      M3+(0;0;d)             1            solid
3     I4/mcm (140)    2     6      R4+(0,0,a)             1            solid
...
11    Pnma (62)       4     24     R4+(0,a,a) M3+(d;0;0)  2,6          -
...
25    P-1 (2)         8     192    R4+(a,b,c) M3+(d;e;f)  21,22,23,24  -
maximal in: the nodes in which this subgroup is maximal (among the nodes)
from parent: the line from the parent; dashed when the Landau or the
Lifshitz condition of its irrep fails (no continuous transition)

* Output files *
  SUBGROUP_Pm-3m_R4+_M3+.html
  SUBGROUP_Pm-3m_R4+_M3+.dot
...
```

```{raw} html
<iframe src="_static/embed/SUBGROUP_Pm-3m_R4+_M3+.html" width="100%" height="985" loading="lazy" style="border:1px solid #8884; border-radius:8px; background:#fff;"></iframe>
<p style="margin-top:0.3em"><a href="_static/embed/SUBGROUP_Pm-3m_R4+_M3+.html" target="_blank">Open the R4+ + M3+ subgroup graph full-screen</a></p>
```

The page above is `SUBGROUP_Pm-3m_R4+_M3+.html`, the live output of the
command; hover a node for its direction, cell and origin.

How to read the output:

- `* Group-subgroup graph *` lists the subgroups layer by layer (index
  [G:H]); `dashed` counts the lines from the parent that cannot be continuous.
- `* Nodes *` has one row per stratum, including those in which only some of
  the irreps condense.
- `maximal in` lists the nodes a node hangs from; `from parent` is `solid`,
  `dashed` or `-`.

:::{dropdown} Details of the output and limits
`--graph` draws the isotropy subgroups of one irrep, or of the direct sum of
several, as a group-subgroup lattice: the parent at the top, every stratum,
and the kernel (the subgroup of the generic order parameter) at the bottom,
in layers by index. It shows at a glance which phases a set of order
parameters can produce and which of them are group-subgroup related (a
requirement for a continuous transition between two of them), the picture
behind tilt classifications such as that of Howard and Stokes.

* `* Group-subgroup graph *` lists the subgroups layer by layer (index
  [G:H]); `edges` counts the lines, `dashed` those from the parent that
  cannot be continuous (below).
* `* Nodes *` has one row per stratum: every stratum of the representation,
  including those in which only some of the irreps condense (the
  single-irrep tables of section 02-03, `R4+(0,0,a)` = I4/mcm, `M3+(0;0;d)` =
  P4/mbm, ...). Two nodes of one type (P4/mbm with cell size 2 and 4) are
  different embeddings, told apart by their directions.
* `maximal in` lists the nodes a node hangs from: B lies below A when some
  parent image of the fixed space of A lies inside the fixed space of B (for
  isotropy subgroups, H_B is a subgroup of a conjugate of H_A); the inclusion
  is transitively reduced.
* `from parent` is `solid` or `dashed` for a line from the parent and `-`
  for a node that does not hang from it.

For R4+ and M3+ the 15 tilt systems of Howard and Stokes are 15 of the 25
nodes; [Group-subgroup graphs of isotropy subgroups](theory-isotropy-subgroups.md#group-subgroup-graphs-of-isotropy-subgroups-crystod-group---graph)
compares the graph with their classification.

```{seealso}
C. J. Howard and H. T. Stokes, "Group-Theoretical Analysis of Octahedral
Tilting in Perovskites", Acta Cryst. B54, 782-789 (1998).
```

**Limits.** The nodes are the strata of the irreps given (special k points
only), not every subgroup of G; lines between two strata are not tested for
continuity.
:::

:::{dropdown} Dashed lines

**Dashed lines.** A line from the parent is dashed when the irrep that alone
gives the stratum violates the Landau condition (a cubic invariant) or the
Lifshitz condition (a Lifshitz invariant) of section 02-04, so that the
transition from the parent cannot be continuous; it is also dashed when the
stratum needs several irreps at once. R4+ and M3+ have neither invariant, so
every line above is solid; the breathing irrep M1+ has the cubic invariant
`Q1*Q2*Q3`:

```bash
crystod-group --parent Pm-3m --irrep M1+ --graph
```

```
...
* Nodes *
node  subgroup      size  index  direction   maximal in  from parent
1     Pm-3m (221)   1     1      -           -           -
2     Im-3m (229)   4     4      M1+(a;a;a)  1           dashed
3     P4/mmm (123)  2     6      M1+(0;0;a)  1           dashed
4     I4/mmm (139)  4     12     M1+(a;a;b)  2,3         -
5     Immm (71)     4     24     M1+(a;b;c)  4           -
maximal in: the nodes in which this subgroup is maximal (among the nodes)
from parent: the line from the parent; dashed when the Landau or the
Lifshitz condition of its irrep fails (no continuous transition)
...
```

Lines between two strata are drawn solid: whether the transition between two
low-symmetry phases can be continuous (the cubic terms of the free energy
restricted to the smaller fixed space) is not tested.
:::

:::{dropdown} Files

**Files.** The HTML page `SUBGROUP_<SG>_<irreps>.html` (the symbol without
`/`, e.g. `SUBGROUP_I4mmm_X2+_X3-.html`; `--output FILE` renames it) holds
the graph as an inline SVG, about 20 kB, with no external libraries;
hovering a node shows its direction, the condensing and the primary irreps,
the cell size, the index, the number of free parameters, the conventional
basis and the origin, and highlights its lines. `--graph-dot` also writes
the graph in the Graphviz DOT language next to it (`.dot`, the layers as
`rank=same`), for `dot -Tpdf`.
:::

:::{dropdown} From Python
**Python API.** `group.subgroup_graph("Pm-3m", ["R4+", "M3+"])` returns a
`SubgroupGraph` with the `GraphNode` and `GraphEdge` records, the full
inclusion relation (`inclusions`, `contains(a, b)`) and the Landau and
Lifshitz records of the irreps; `subgroup_graph.format_html` and
`format_dot` render it. The MCP tool is `crystod_subgroup_graph` (`parent`,
`irreps`; the nodes by index layer and the solid or dashed edge list, as
text).
:::

## 02-07. Symmetry-mode analysis (`--supergroup-cif`)

*Example directory: `example/02-07_symmetry_mode` (testsuite section 02-07); after pip install: `crystod-example 02-07`*

Decompose the distortion from a high-symmetry parent to a low-symmetry child
structure of the same compound into symmetry-adapted modes of the parent space
group: the active irreps, their amplitudes and isotropy subgroups. It is the
offline counterpart of **AMPLIMODES** of the Bilbao Crystallographic Server.

```{seealso}
**Theory:** [Symmetry-mode analysis internals](theory-isotropy-subgroups.md#symmetry-mode-analysis-algorithm-internals-and-amplimodes-validation) (mapping, checks, AMPLIMODES validation, citation);
[Symmetry-mode analysis: settings, domains and comparison with AMPLIMODES](theory-isotropy-subgroups.md#symmetry-mode-analysis-settings-domains-and-comparison-with-amplimodes-crystod-group---supergroup-cif) (setting, direction, conventions).
```

| Input | Command | Output |
|---|---|---|
| the parent and the distorted structure (CIF or POSCAR) | `crystod-group --supergroup-cif 221_PPOSCAR_SrTiO3.cif --subgroup-cif 140_PPOSCAR_SrTiO3.cif` | terminal: the cell relation, the atom displacements, the transformation matrix and the mode table (k vector, irrep, direction, isotropy subgroup, number of modes, amplitude); files `sym_mode_<formula>` (the whole report, word for word what is printed) and one VESTA file per active irrep |
| the same | add `--conventional` | the VESTA files in the parent conventional basis (`_conv.vesta`) |
| the same | add `--output-dir DIR` or `--no-files` | the files written into `DIR`, or no files |

```bash
crystod-group --supergroup-cif 221_PPOSCAR_SrTiO3.cif --subgroup-cif 140_PPOSCAR_SrTiO3.cif
```

```
* Symmetry-mode decomposition *
k-vector         irrep   direction    isotropy subgroup   dim  amplitude (A)
(1/2,1/2,1/2)    R5-     (0,0,a)      140 I4/mcm          1    0.3303
(direction: R5- sits on its ISOTROPY representative as listed by
 crystod-group --parent 221 --irrep R5-; the input child as given sits on the
 domain-equivalent direction R5- (a,0,0))
```

How to read the output:

- One line per active irrep: k vector (parent primitive basis), the
  order-parameter direction, the isotropy subgroup, `dim` (the number of
  independent modes of the irrep) and the amplitude.
- `direction`: the ISOTROPY representative of the stratum, the row of
  `crystod-group --parent SG --irrep IR` (section 02-03).
- `(direction: ...)` note: the domain-equivalent direction that the child file
  itself describes.

:::{dropdown} Details of the output: the direction column

The direction column names the order parameter as ISOTROPY does: `R5-(0,0,a)`
is the I4/mcm row of `crystod-group --parent Pm-3m --irrep R5-` (section 02-03),
and the note under the table gives the domain-equivalent direction that the
child file itself describes.

How to read the output:

- `* Symmetry-mode decomposition *`: one line per active irrep, with its k
  vector (parent primitive basis), the order-parameter direction, the
  isotropy subgroup, `dim` (the number of independent modes of the irrep) and
  the amplitude. Multi-irrep distortions decompose completely — the Pbnm
  perovskite gives R4+ -> Imma and M3+ -> P4/mbm plus the inactive
  secondaries X5+/M2+/R5+.
- `direction`: each order parameter by the ISOTROPY representative of its
  stratum, the row that `crystod-group --parent SG --irrep IR` (section 02-03)
  and ISOSUBGROUP list for that isotropy subgroup, whichever of the
  domain-equivalent orientations the child file describes. When the child as
  given sits on another direction of the same stratum, a `(direction: ...)`
  note under the table names it; the note is saved in `sym_mode_<formula>`
  with the rest of the report. Only the label is moved to the representative: the cell
  relation, the transformation matrix, the displacement table, the normalized
  mode components and the VESTA files keep describing the child as given, and
  the number of modes and the amplitude are the same for every domain.
:::

:::{dropdown} The full output: La3Ni2O7 (I4/mmm -> Cmcm) with `--conventional`

A second example, the n = 2 Ruddlesden-Popper nickelate La3Ni2O7
(I4/mmm -> Cmcm), with `--conventional`:

```bash
crystod-group --supergroup-cif 139_PPOSCAR_La3Ni2O7.cif --subgroup-cif 63_PPOSCAR_La3Ni2O7.cif --conventional
```

```
* Supergroup (parent) structure *
I4/mmm (No. 139)

* Subgroup (distorted) structure *
Cmcm (No. 63)

* Cell relation *
child primitive basis in parent primitive units (rows):
  (0, 0, -1)
  (1, 1, 1)
  (1, -1, 0)
origin shift (parent primitive fractional): (1/2, 0, 1/2)
primitive cell multiplication: 2
(setting: of 8 equivalent sublattice bases the one closest to the orientation of the
 input files; the child axes are rotated 98.4 deg against the parent axes)

* Atom pairings and displacements (parent primitive setting) *
...

* Distortion amplitude *
maximum atomic displacement: 0.4097 A
total distortion amplitude : 1.1489 A
(normalized within the primitive cell of the distorted structure)

* Transformation matrix (parent -> child) *
I4/mmm (No. 139) -> Cmcm (No. 63), conventional settings of the input files
  [     0     1    -1 ] [   1/2 ]
  [     0     1     1 ] [     0 ]
  [     1     0     0 ] [   1/2 ]
(columns of P: the child basis vectors a', b', c' in parent units, (a', b', c') = (a, b, c) P;
 last column: the child origin p in parent fractional coordinates, x_parent = P x_child + p;
 the AMPLIMODES / Bilbao convention)

* Symmetry-mode decomposition *
k-vector         irrep   direction    isotropy subgroup   dim  amplitude (A)
(0,0,0)          GM1+    (a)          139 I4/mmm          4    0.1313
(0,0,1/2)        X3-     (0;a)        63 Cmcm             6    1.1413

* Normalized mode components (parent primitive fractional, per 1 A) *
...

* Output files *
  Report written to: sym_mode_La3Ni2O7 (this output)
  Mode displacement VESTA files (parent conventional basis):
    display cell in parent primitive units (rows):
      (0, 2, 2)
      (2, 0, 2)
      (1, 1, 0)
    139_PPOSCAR_La3Ni2O7_GM1+_conv.vesta  (amplitude 0.1313 A)
    139_PPOSCAR_La3Ni2O7_X3-_conv.vesta  (amplitude 1.1413 A)
  Arrows are scaled so the largest displacement is 1.5 A per file; adjust in VESTA via Edit > Vectors if needed.
```

The distortion is dominated by the zone-boundary octahedral-tilt mode
`X3-(0;a)`, whose isotropy subgroup is exactly the observed Cmcm — the same
entry as in the single-irrep table of section 02-03, on which the child file
already sits, so that no note follows the table — while the totally
symmetric `GM1+` is only a small secondary relaxation of the free
coordinates within I4/mmm. `--conventional` writes the per-mode displacement
VESTA files in the **parent conventional basis** (the `_conv` suffix; the
body-centred I lattice makes the conventional cell twice the primitive one,
hence the printed display-cell rows), so the arrows can be inspected in the
familiar tetragonal setting instead of the primitive one.
:::

:::{dropdown} More on reading the output

- `* Cell relation *`: the automatically determined cell relation (sublattice
  basis + origin shift in the parent primitive setting); a residual rotation
  of the child axes against the parent axes is printed with it.
- `* Atom pairings and displacements *` and `* Distortion amplitude *`: the
  atom-by-atom displacement table, the maximum displacement and the total
  distortion. Amplitudes follow the AMPLIMODES normalization (within the
  primitive cell of the distorted structure).
- `* Transformation matrix (parent -> child) *`: `P` and the child origin
  `p` in the convention of AMPLIMODES and of the International Tables, as the
  lines under the block state (`x_parent = P x_child + p`). Both cells are the
  conventional settings of the input files (when spglib cannot relate an
  input cell to its standard setting, the block says that it uses the
  standard settings instead).
- With several irreps the rows describe one domain together: the largest mode
  that has domain-equivalent directions is put on its `--parent` row, and each
  smaller mode, in order of decreasing amplitude, on the simplest direction
  left to it in that domain, so a secondary mode can read differently from
  its own `--parent` row; the note then names the deciding mode and the
  representatives of the other strata on their own.
- `isotropy subgroup`: that of the direction the child as given sits on in
  that irrep (74 Imma for R4+ of a Pnma child), of the same type and index as
  the subgroup of the direction shown, except for a child on the mirror-image
  domain of a stratum of an enantiomorphic type, whose partner type the note
  names.
- `* Normalized mode components *`: the normalized polarization vectors of
  the modes (parent primitive fractional, per 1 A).
- Of the equivalent sublattice settings of a symmetric parent, the one closest
  to the orientation of the input files is reported, so the displacement table
  and the per-irrep VESTA files follow the axes of the subgroup file. Irrep,
  isotropy subgroup, number of modes and amplitude do not depend on the
  setting, and neither does the direction column.
:::

:::{dropdown} Inputs, files and options

Inputs, files and options:

- Inputs may be CIFs or POSCARs, whose space groups spglib identifies at the
  tolerance `--tolerance` (in Å, default 0.01).
- Every run writes its whole terminal report, word for word (the cell
  relation, the displacements, the amplitude, the transformation block, the
  decomposition table, the normalized mode components and the
  `* Output files *` block with the line `Report written to: sym_mode_<formula>
  (this output)`), to the text file `sym_mode_<formula>`, named by the parent
  composition in the
  conventional chemical order of the `_chemical_formula_sum` rule of section
  02-08 (`sym_mode_K2SeO4`, `sym_mode_SrTiO3`, `sym_mode_La3Ni2O7`, ...), so a
  batch of analyses leaves one report per compound, and one VESTA file per
  activated irrep, `<parent file>_<irrep>.vesta` (`_conv.vesta` with
  `--conventional`), into the current directory, and prints the path of each
  file. Two parents of the same composition therefore write the same file,
  and the second run replaces the report of the first.
- `--output-dir DIR` writes the files into `DIR` instead (created if missing;
  the printed paths then start with `DIR`), which keeps such runs apart, and
  `--no-files` writes nothing and prints the analysis only, which suits batch
  runs over many structure pairs. The two options exclude each other, and
  both are refused outside `--supergroup-cif`.

```bash
crystod-group --supergroup-cif parent.cif --subgroup-cif child.cif --output-dir modes/child
crystod-group --supergroup-cif parent.cif --subgroup-cif child.cif --no-files
```

The README of `example/02-07_symmetry_mode` uses `--output-dir` for its second
La3Ni2O7 pair, the I4/mmm -> Cmcm distortion above with the structures in
another description (`--supergroup-cif POSCAR_La3Ni2O7_I4mmm.cif
--subgroup-cif POSCAR_La3Ni2O7_Cmcm.cif --output-dir La3Ni2O7_I4mmm_Cmcm`:
GM1+ 0.1313, X3- 1.1414 Å, total 1.1489 Å), so that the `sym_mode_La3Ni2O7`
of the run above stays as it is.
:::

:::{dropdown} Comparing with the Bilbao and ISOTROPY web tools

The physically meaningful columns — which irreps are active, their k-vectors,
isotropy subgroups, dimensions and amplitudes — reproduce AMPLIMODES and
ISODISTORT case for case. Four things can legitimately read differently, and
none of them is a disagreement about the distortion: the amplitude of a polar
irrep (the origin of a polar subgroup is free; CrystOD places it at the
minimum of the total distortion, the AMPLIMODES convention, and prints a
`note: the subgroup is polar` line when it does), the parity superscripts of
a k ≠ 0 irrep (they depend on the parent's origin), the k-vector (printed in
the parent's primitive basis, while Bilbao quotes the conventional one) and
the letter pattern of the direction (the ISOTROPY representative here). The
isotropy subgroup column, which is basis-independent, is the one to compare.

Two differences are *not* conventions and mean the input needs attention:

- If the reported distortion is far larger than expected, check that the
  reference cell the other program used really is the strain-free parent
  supercell — a transformation matrix that misplaces it by a fraction of a
  cell dumps the whole rigid offset into the fully symmetric mode.
- If the analysis reports no distortion at all, the child was probably
  symmetrized away during `--poscar2cif`: displacements below the tolerance
  are averaged out (the conversion warns about this), so pass a smaller
  `--tolerance`.

A symmetry lowering can also be **purely a spontaneous strain**: in
La₃Ni₂O₇ I4/mmm → Fmmm the atoms keep every parent operation exactly and only
the orthorhombic metric breaks the four-fold axis. The displacive
decomposition then holds a single fully symmetric mode, and the report says
which part of the symmetry lowering it is not carrying.
:::

:::{dropdown} Python

In Python, `crystod.group.SymmetryModeAnalysis` returns the same
decomposition and writes no files. Each entry of
`SymmetryModeAnalysis(...).modes` returns the printed direction, subgroup and
index from `label_info()`; `domain_label` is the direction of the child as
given and `representative_label` the representative of its stratum on its
own.
:::

### Order parameters at non-special k points

Modes at k points on symmetry lines with a fractional free parameter are
decomposed too. Example: the PbZrO3 antiferroelectric, Pbam (8x the cubic
primitive cell) with the Sigma point (1/4,1/4,0) and the S point
(1/4,1/2,1/4); its structures are in `debug2_PbZrO3/` of the example
directory, which is not in the pip package.

```bash
crystod-group --supergroup-cif debug2_PbZrO3/POSCAR_PbZrO3_Pm-3m.cif --subgroup-cif debug2_PbZrO3/POSCAR_PbZrO3_Pbam.cif
```

```
* Transformation matrix (parent -> child) *
Pm-3m (No. 221) -> Pbam (No. 55), conventional settings of the input files
  [     1    -2     0 ] [     0 ]
  [     1     2     0 ] [   1/2 ]
  [     0     0     2 ] [   1/2 ]
(columns of P: the child basis vectors a', b', c' in parent units, (a', b', c') = (a, b, c) P;
 last column: the child origin p in parent fractional coordinates, x_parent = P x_child + p;
 the AMPLIMODES / Bilbao convention)

* Symmetry-mode decomposition *
k-vector         irrep   direction                      isotropy subgroup   dim  amplitude (A)
(0,1/2,0)        X3-     (0;a;0)                        123 P4/mmm          2    0.0374
(1/4,1/4,0)      SM2     (0;0;a;0.332a;0;0;0;0;0;0;0;0) 55 Pbam             5    1.2871
(1/2,1/2,0)      M5-     (a,-a;0,0;0,0)                 51 Pmma             3    0.0473
(1/4,1/2,1/4)    S4      (0;0;0;0;0;0;0;0;0;0;a;0.332a) 64 Cmce             3    0.4470
(1/2,1/2,1/2)    R4+     (0,a,a)                        74 Imma             1    1.5232
(1/2,1/2,1/2)    R5+     (0,a,-a)                       74 Imma             2    0.0810
(non-special k points: the order-parameter components are expressed in the bundled
 ISO-IR matrix basis, whose phase gauge may differ from the ISOTROPY web tables;
 the isotropy subgroup, dimension and amplitude are gauge-independent)
(direction: the rows describe one domain of the child: the largest mode, R4+,
 sits on its ISOTROPY representative as listed by
 crystod-group --parent 221 --irrep R4+, and the smaller modes on the simplest
 directions left in that domain; listed on their own, the other strata read
 X3- (0;0;a), SM2 (0;0;0;0;0;0;0;0;0;0;a;0.332a), M5- (0,0;0,0;a,a) and
 R5+ (0,a,a))
```

How to read the output:

- SM2 and S4 are computed with spgrep at the exact k and named through the
  bundled ISO-IR tables.
- `(non-special k points: ...)`: the direction pattern of a line mode may
  differ from ISOSUBGROUP's; subgroup, `dim` and amplitude do not.
- `(direction: ...)`: R4+, the largest mode, fixes the domain of the other rows.

:::{dropdown} Details of the output

A few materials condense modes at k points that are **not special points**
of the parent — points on symmetry lines with a fractional free parameter.
The classic case is the PbZrO3 antiferroelectric, whose Pbam ground state
(8x the cubic primitive cell) involves the Sigma point (1/4,1/4,0) and the
S point (1/4,1/2,1/4). Its two structures are in `debug2_PbZrO3/` of the
example directory, which is not in the pip package (it stays in the CrystOD
development tree):

- The k-vectors (1/4,1/4,0) and (1/4,1/2,1/4) are not special points. Small
  irreps at such points are computed with spgrep at the exact k and
  named/represented through the bundled ISO-IR tables (SM2, S4, ...).
- The `(non-special k points: ...)` note: the order-parameter components of
  such a mode are expressed in the bundled ISO-IR matrix basis, so the
  direction *pattern* of a line mode may differ from ISOSUBGROUP's; the
  isotropy subgroup, dimension and amplitude are gauge-independent.
- The `(direction: ...)` note: R4+, the largest mode, sits on its
  `--parent Pm-3m --irrep R4+` row and fixes the domain in which the other
  rows are written.
- The dominant modes are the antipolar Pb mode `SM2` (1.2871 Å) and the
  octahedral tilt `R4+` (1.5232 Å), with the secondary `S4`, `R5+`, `X3-` and
  `M5-`.
:::

:::{dropdown} A second line-point case: K2SeO4

A second line-point case, the K2SeO4 lock-in ferroelectric
(Pnma -> Pna2₁ at 3x the cell along *a*, SM = (1/3,0,0)):

```bash
crystod-group --supergroup-cif POSCAR_K2SeO4_Pnma.cif --subgroup-cif POSCAR_K2SeO4_Pna21.cif
```

```
* Transformation matrix (parent -> child) *
Pnma (No. 62) -> Pna21 (No. 33), conventional settings of the input files
  [     3     0     0 ] [   1/2 ]
  [     0     0    -1 ] [ 0.9986 ]
  [     0     1     0 ] [   1/2 ]
(columns of P: the child basis vectors a', b', c' in parent units, (a', b', c') = (a, b, c) P;
 last column: the child origin p in parent fractional coordinates, x_parent = P x_child + p;
 the AMPLIMODES / Bilbao convention)

* Symmetry-mode decomposition *
k-vector         irrep   direction    isotropy subgroup   dim  amplitude (A)
(0,0,0)          GM1+    (a)          62 Pnma             13   0.9467
(0,0,0)          GM4-    (a)          33 Pna2_1           8    0.4230
(1/3,0,0)        SM2     (a;0.974a)   33 Pna2_1           16   1.2885
(1/3,0,0)        SM3     (a;0.974a)   62 Pnma             26   0.1727
(non-special k points: the order-parameter components are expressed in the bundled
 ISO-IR matrix basis, whose phase gauge may differ from the ISOTROPY web tables;
 the isotropy subgroup, dimension and amplitude are gauge-independent)
...

* Output files *
  Report written to: sym_mode_K2SeO4 (this output)
  ...
```

The polar `GM4-` carries the spontaneous polarization of the lock-in phase.
:::

### Complex-type irreps: one line per conjugate pair

A complex-type irrep and its complex conjugate form one order parameter and are
listed on one line with both names, as ISODISTORT does (`GM2+GM3+`, `R1+R3+`,
`B1BA1` when the conjugate lives on the -k star). Example: pyrite-type FeS2
(Pa-3) with small random displacements in the fcc-type double cell:

```bash
crystod-group --supergroup-cif POSCAR_FeS2_Pa-3 --subgroup-cif POSCAR_FeS2_P1_fcc2
```

```
* Transformation matrix (parent -> child) *
Pa-3 (No. 205) -> P1 (No. 1), conventional settings of the input files
  [     0     1     1 ] [     0 ]
  [     1     0     1 ] [     0 ]
  [     1     1     0 ] [     0 ]
(columns of P: the child basis vectors a', b', c' in parent units, (a', b', c') = (a, b, c) P;
 last column: the child origin p in parent fractional coordinates, x_parent = P x_child + p;
 the AMPLIMODES / Bilbao convention)

* Symmetry-mode decomposition *
k-vector         irrep    direction    isotropy subgroup   dim  amplitude (A)
(0,0,0)          GM1+     (a)          205 Pa-3            1    0.0163
(0,0,0)          GM2+GM3+ (a,b)        61 Pbca             2    0.0245
(0,0,0)          GM4+     (a,b,c)      2 P-1               9    0.1407
(0,0,0)          GM1-     (a)          198 P2_13           2    0.0277
(0,0,0)          GM2-GM3- (a,b)        19 P2_12_12_1       4    0.0308
(0,0,0)          GM4-     (a,b,c)      1 P1                18   0.1011
(1/2,1/2,1/2)    R1+R3+   (a,b,c,d)    2 P-1               8    0.0881
(1/2,1/2,1/2)    R2+      (a,b,c,d)    2 P-1               4    0.0992
(1/2,1/2,1/2)    R1-R3-   (a,b,c,d)    2 P-1               16   0.1059
(1/2,1/2,1/2)    R2-      (a,b,c,d)    2 P-1               8    0.0554
```

How to read the output:

- The amplitude of a pair line is that of the projection onto the pair;
  `dim` counts the independent modes of the pair.
- A pseudoreal irrep keeps its single name.
- The squared amplitudes add up to the squared total distortion (0.2540 Å).

:::{dropdown} Details of the output

At zone-boundary points of non-symmorphic groups, and at Γ of groups whose
point group has complex irreps (3, -3, 4, -4, 4/m, 6, -6, 6/m, 23, m-3), an
irrep can be of **complex type**: its characters are not real, and its
complex conjugate is another tabulated irrep; the two form one physically
irreducible order parameter. The decomposition lists such a pair on **one
line**, labelled by both names as ISODISTORT does (`GM2+GM3+`, `R1+R3+`,
`B1BA1` when the conjugate lives on the -k star). Pyrite-type FeS2 (Pa-3) with
small random displacements in the fcc-type double cell, whose folding stars Γ
and R carry both kinds (`example/02-07_symmetry_mode`):

- The amplitude of a pair line is that of the projection onto the pair, and
  `dim` counts the independent modes of the pair.
- A **pseudoreal** irrep (Frobenius-Schur indicator -1) is already the real
  form of itself and keeps its single name.
- The squared amplitudes add up to the squared total distortion (0.2540 Å).
- A folding star that carries a complex-type irrep is analysed as one pair
  line, whether the irrep is active or not.
- When the conjugate lives on the -k star (a parent with no operation taking
  k to -k), the line carries the k vector of the first of the two stars and
  its amplitude covers both; in Python the mode entry names the -k star in
  `partner_kname` and `partner_kvec` (None for every other entry), and
  `crystod-xrd --parent` assigns the reflections of both stars to the pair.
:::

### When the mapping is redone in a group-subgroup setting (the NOTE line)

When the least-distortion cell relation is a twin setting, in which some
operation of the child is not a parent operation, the atoms are re-paired in a
group-subgroup setting and the cell relation carries a NOTE. The NOTE needs no
action.

:::{dropdown} Example and details

The cell relation is first chosen by the least total distortion. For a
pseudo-symmetric parent that minimum can be a **twin setting**: a slightly
strained sublattice or a shifted origin pairs the atoms marginally better,
although some operation of the child is not a parent operation in it. Such a
mapping is redone in a setting in which every operation of the child space
group is a parent operation, and the cell relation then carries a NOTE:

```bash
crystod-group --supergroup-cif POSCAR_KGeCl3_P4mmm_pseudo --subgroup-cif POSCAR_KGeCl3_Cm
```

```
* Cell relation *
child primitive basis in parent primitive units (rows):
  (1, 0, 0)
  (0, 1, 0)
  (0, 0, 1)
origin shift (parent primitive fractional): (0.5015, 0.5015, 0.9873)
primitive cell multiplication: 1
NOTE: the minimum-distortion atom mapping is not a group-subgroup setting (only
1 of the 2 operations of the child is a parent operation in it; the next one is
broken by 1.07e-01 A); the atoms were re-paired in a setting in which every
operation of the child space group Cm is a parent operation (maximum
displacement 0.1876 A -> 0.1876 A).
...
* Transformation matrix (parent -> child) *
P4/mmm (No. 123) -> Cm (No. 8), conventional settings of the input files
  [     1    -1     0 ] [ 0.5015 ]
  [     1     1     0 ] [ 0.5015 ]
  [     0     0     1 ] [ 0.9873 ]
(columns of P: the child basis vectors a', b', c' in parent units, (a', b', c') = (a, b, c) P;
 last column: the child origin p in parent fractional coordinates, x_parent = P x_child + p;
 the AMPLIMODES / Bilbao convention)

* Symmetry-mode decomposition *
k-vector         irrep   direction    isotropy subgroup   dim  amplitude (A)
(0,0,0)          GM3-    (a)          99 P4mm             4    0.1702
(0,0,0)          GM5-    (a,a)        38 Amm2             5    0.2482
```

How to read the output:

- The NOTE needs no action: it says that the table belongs to the redone
  mapping, and gives the largest atomic displacement before and after. In a
  twin setting the two are often equal (here the twin and the group-subgroup
  setting pair the atoms equally well); a larger value after the redo means
  the least-distortion pairing had moved some atom to a site the child
  symmetry does not allow.
- Cm is polar, so symmetry leaves the origin free within the mirror plane; it
  is placed at the minimum of the total distortion, (0.5015, 0.5015, 0.9873)
  here, and each component is printed as the nearest fraction with a
  denominator of at most 24, hence `1` for 0.9873.

:::

:::{dropdown} Error messages of the mapping stage

When no group-subgroup setting can be found, the run stops with one of four
messages, each followed by the reason the least-distortion mapping was
rejected:

- **`the child space group ... is not a subgroup of the parent ... in any of
  the N sublattice setting(s)`**: no sublattice of the right multiplicity
  carries the point group of the child onto parent operations. The two
  files are different structure types, the cell multiplication is not the
  one expected, or spglib reads the parent in a higher group than intended
  at this `--tolerance` (the message prints the groups spglib found).
- **`... is not a subgroup of the parent ...: its point group embeds in ...,
  but in none of them does an origin shift turn the translation parts ...`**:
  the rotations fit, but the screw axes, glide planes or centring of the
  child are not those of any parent operation, so the parent is not a
  supergroup of the child (a Pbam pseudo-parent of a Pna2₁ child is a
  typical case).
- **`the child is not a displacive distortion of this parent ... the Wyckoff
  splitting disagrees`**: a parent operation kept by the child fixes a
  different number of sites of one element in the parent-derived reference
  than in the child (for example 8 O sites against 4 O atoms), so no atom
  pairing can respect the child symmetry at any distance.
- **`no atom pairing consistent with it keeps every atom within 1.8 A`**: a
  group-subgroup setting exists, but in it some atom would have to move more
  than 1.8 Å — a different polymorph or stacking sequence (CdI2 polytypes),
  a large rigid shift, or a wrong parent.

Before the mapping, a file with a partially occupied or mixed site (a
disordered CIF) is refused with `ERROR: FILE has N partially occupied or
mixed site(s) (first: ...)`: the analysis pairs one atom per site and does
not choose a species for you; give an ordered model of the structure.

`--tolerance` (the spglib symmetry tolerance in Å, default 0.01 for
`--supergroup-cif`) enters these checks only through the space groups spglib
identifies in the two files; it is not a threshold of the mapping. Two further
messages, `not fully captured by the listed modes` and `the group-subgroup
consistent atom mapping leaves a symmetry violation`, are internal
consistency checks that the mapping stage rules out; they ask for the case to
be reported.
:::

### Strain-mode decomposition and the pure-strain case

Every run also prints `* Strain-mode decomposition *`: the homogeneous strain
of the child lattice, which the displacive table leaves out, with its volume
change and its split into the Gamma irreps of the parent. NiO (rocksalt Fm-3m
-> R-3m, inputs in `example/05-02_spin_basis/NiO_Fm-3m/`) is the pure-strain
case:

```bash
crystod-group --supergroup-cif POSCAR_NiO_Fm-3m.cif --subgroup-cif POSCAR_NiO_R-3m.cif --tolerance 0.001
```

```
* Symmetry-mode decomposition *
k-vector         irrep   direction    isotropy subgroup   dim  amplitude (A)
(none: the symmetry of the child allows no atomic displacement from the
 parent-derived reference positions; the symmetry lowering is carried by the
 strain (GM5+), see * Strain-mode decomposition *)

* Normalized mode components (parent primitive fractional, per 1 A) *
(none: no displacive mode)
...
* Strain-mode decomposition *
e = U - 1 (F = R U maps the strain-free reference lattice onto the child lattice);
Cartesian axes of the standardized parent conventional cell (a along x, b in xy)
component           xx         yy         zz         yz         zx         xy
total        -0.011169  -0.011169  -0.011169  -0.000609  -0.000609  -0.000609
volume change: -3.3136 %
k-vector         irrep   direction    isotropy subgroup   dim  amplitude (dimensionless)
(0,0,0)          GM1+    (a)          225 Fm-3m           1    0.019346
(0,0,0)          GM5+    (a,a,a)      166 R-3m            1    0.001491
(amplitude: Frobenius norm of the irrep-projected strain (a pure number, not in A);
 dim: independent strain parameters of the irrep allowed by the point operations
 of the child; irreps below 1e-06 are not listed)
irrep-projected strain (signed components; they sum to the total):
GM1+         -0.011169  -0.011169  -0.011169  +0.000000  +0.000000  +0.000000
GM5+         +0.000000  +0.000000  +0.000000  -0.000609  -0.000609  -0.000609

* Output files *
  Report written to: sym_mode_NiO (this output)
  No mode VESTA file written: there is no displacive mode.
```

How to read the output:

- No displacive mode: the symmetry lowering is carried by the strain (GM5+).
- Strain `amplitude`: the Frobenius norm of the irrep-projected tensor, a pure
  number; `dim`: the strain parameters of the irrep that the child allows.

:::{dropdown} How the strain is computed

The displacive modes are measured in the strain-free reference lattice built
from the parent (the AMPLIMODES convention), so the homogeneous strain of the
child lattice is not part of the table. Every run prints it in a block of its
own, `* Strain-mode decomposition *`, after the mode components. With F
the deformation that maps the reference lattice (the child cell of the cell
relation, built from the parent lattice) onto the child lattice and F = R U
its polar decomposition, the strain is the rotation-free stretch

$$
e = U - 1, \qquad U = \sqrt{F^{T} F},
$$

which depends on the two metrics only. Its components are given in the
Cartesian axes of the standardized parent conventional cell (a along x, b in
the xy plane), the axes in which the analysis holds the parent operations;
the same idealized cells as the rest of the report are used, so no new
tolerance enters. The block prints the total tensor (xx, yy, zz, yz, zx, xy),
the volume change det U - 1, and the decomposition of e into the Gamma irreps
of the parent under e -> R e R^T: one row per irrep with an amplitude of at
least 1e-6, with the irrep labels of `crystod-group --parent` (complex pairs
on one line, as in the displacive table), the direction and isotropy
subgroup, `dim` (the number of independent strain parameters of that irrep
that the point operations of the child allow) and the amplitude (the
Frobenius norm of the irrep-projected tensor; a strain is a pure number, so
this column has no unit, unlike the amplitudes in A of the displacive table).
The signed components of each
projected tensor follow the table; they sum to the total. The direction
column takes part in the single-domain rule of the displacive table: the
displacive rows choose the domain first, then the strain rows, largest first,
each on the simplest direction left (with no displacive mode the largest
strain irrep sits on its `--parent` row); a `(direction: ...)` note names the
input domain when it differs. The components themselves follow the input
child, as the displacements do.

NiO is the pure-strain case: rocksalt Fm-3m and its rhombohedrally strained
R-3m form (inputs in `example/05-02_spin_basis/NiO_Fm-3m/`) have no free
atomic coordinate, and the Gamma displacement representation of rocksalt
(2 GM4-) contains no GM5+, so the symmetry lowering lives in the lattice
alone:

The distortion is a uniform contraction (GM1+) plus a GM5+ shear strain along
(a,a,a), whose isotropy subgroup is R-3m; no atom moves away from its
reference position. When no displacive mode is listed and the lattice carries
no symmetry-breaking strain either, the line in the displacive table says so
instead. At the default `--tolerance 0.01` spglib reads this child as Fm-3m
(the 0.06 % shear lies within the tolerance and the idealization removes it),
and a NOTE under the subgroup line says so and points to a smaller
tolerance:

```
NOTE: the child is detected in the same space-group type as the parent (Fm-3m,
No. 225) at --tolerance 0.01; the input child lattice carries a
symmetry-breaking strain (GM5+ 0.001491, Frobenius norm) within this tolerance,
which spglib's idealization of the child removes before the analysis; a smaller
--tolerance (e.g. --tolerance 0.001) may resolve the lower symmetry.
```

In Python, `SymmetryModeAnalysis.strain_decomposition()` returns the total
strain, the volume change and one entry per strain irrep (`irrep_name`,
`tensor`, `amplitude`, `dim`, `label_info()`); `strain_modes` keeps the
listed ones.
:::

## 02-08. POSCAR <-> CIF (`--poscar2cif` / `--cif2poscar`)

*Example directory: `example/02-08_poscar2cif` (testsuite section 02-08); after pip install: `crystod-example 02-08`*

Convert a POSCAR into a CIF laid out like the files of the Bilbao
Crystallographic Server, and back.

```{seealso}
**Theory:** [Validation of the Bilbao-style CIF writer](theory-representations.md#validation-of-the-bilbao-style-cif-writer) (reference files and round trips).
```

| Input | Command | Output |
|---|---|---|
| POSCAR | `crystod-group --poscar2cif -c 221_PPOSCAR_SrTiO3` | file `221_PPOSCAR_SrTiO3.cif`, a Bilbao-style CIF of the conventional cell |
| CIF (Bilbao or pymatgen) | `crystod-group --cif2poscar -c 221_PPOSCAR_SrTiO3.cif` | POSCAR `221_PPOSCAR_SrTiO3` of the primitive cell (`--conventional`: the conventional cell) |

```bash
crystod-group --poscar2cif -c 221_PPOSCAR_SrTiO3 [--tolerance 0.01]
```

```
* Structure *
input      : 221_PPOSCAR_SrTiO3
space group: Pm-3m (No. 221), tolerance 0.01
48 symmetry operations, 3 independent sites

* Output files *
  Bilbao-style CIF written to: 221_PPOSCAR_SrTiO3.cif
```

```
data_221_PPOSCAR_SrTiO3
_chemical_formula_sum              "Sr Ti O3"
_symmetry_Int_Tables_number        221
_symmetry_space_group_name_H-M     "Pm-3m"
_cell_length_a                     3.9451
...
loop_
_symmetry_equiv_pos_site_id
_symmetry_equiv_pos_as_xyz
   1   x,y,z
...
O1 O 0.50000 0.00000 0.50000 1.0000
Sr1 Sr 0.00000 0.00000 0.00000 1.0000
Ti1 Ti 0.50000 0.50000 0.50000 1.0000
```

and back:

```bash
crystod-group --cif2poscar -c 221_PPOSCAR_SrTiO3.cif [--conventional]
# -> 221_PPOSCAR_SrTiO3 (primitive cell; --conventional for the conventional cell)
```

:::{dropdown} What is written

What is written:

- `--poscar2cif` brings the structure to the spglib-standardized conventional
  cell (the ITA setting and origin, as used by Bilbao); the CIF lists the
  space-group number, the quoted Hermann-Mauguin symbol, 4-decimal cell
  parameters, the full conventional-cell symmetry operations as compact
  `x+1/2,-y,z` strings (proper operations first, centring translations
  included — 192 for Fm-3m), and one representative site per Wyckoff orbit
  (5-decimal coordinates, occupancy 1.0000). This differs from the pymatgen
  `CifWriter` layout; `--output` overrides the default `<POSCAR>.cif` path.
- `--cif2poscar` accepts any CIF flavour (Bilbao or pymatgen), expands the
  symmetry operations, and writes the spglib-standardized primitive cell —
  the working format of the other crystod commands — as a POSCAR in the
  crystod test-file style (6-decimal `direct` coordinates with element tags)
  to the input path without `.cif` (F-centred NaCl: 2-atom primitive by
  default, 8-atom conventional with `--conventional`).
:::

:::{dropdown} The `_chemical_formula_sum` field

The [`_chemical_formula_sum`](https://www.iucr.org/__data/iucr/cifdic_html/1/cif_core.dic/Cchemical_formula.html)
field carries the reduced formula in the conventional chemical order —
cations before anions; among the cations, the element on the most special
Wyckoff site (the letter closest to *a*) first, then increasing valence.
That is what makes SrTiO3, KNbO3 and PbZrO3 come out in the familiar
order (site tie broken by valence — electronegativity alone would write
ZrPbO3), and La3Ni2O7 keep La first (the 2-fold site beats Ni's 4-fold
one even though Ni carries the lower valence). Valences are
oxidation-state guesses; electronegativity is the fallback.
:::

### Axis settings (`--cif-axis`, `--spacegroup-set`)

`--cif-axis` lists every setting of the space group of a CIF or POSCAR (axis
choice, unique axis, cell choice, origin, rhombohedral/hexagonal axes) with the
lattice parameters of the file's own cell in each; `--cif2poscar
--spacegroup-set` writes the structure in one of them.

```{seealso}
**Theory:** [How the axis settings of `crystod-group --cif-axis` are derived](theory-representations.md#how-the-axis-settings-of-crystod-group---cif-axis-are-derived) (transformation of coordinates and lattice vectors).
```

| Input | Command | Output |
|---|---|---|
| CIF or POSCAR | `crystod-group --cif-axis -c POSCAR_La3Ni2O7_Cmcm.cif` | terminal: every setting of the space group with the cell parameters of the input cell in it; `<- input` marks the setting of the file; the report also saved, word for word, as `CIFAXIS_<formula>` (`CIFAXIS_La3Ni2O7`; `--no-files`: print only) |
| CIF or POSCAR and a setting | `crystod-group --cif2poscar -c POSCAR_La3Ni2O7_Cmcm.cif --spacegroup-set Amam` | POSCAR `POSCAR_La3Ni2O7_Cmcm_Amam`, the conventional cell in that setting |

```bash
crystod-group --cif-axis -c POSCAR_La3Ni2O7_Cmcm.cif [--tolerance 0.01]
```

```
* Structure *
input      : POSCAR_La3Ni2O7_Cmcm.cif
space group: Cmcm (No. 63), tolerance 0.01
input cell : a = 20.31300, b = 5.60630, c = 5.45710 A, alpha = 90.0000, beta = 90.0000, gamma = 90.0000 deg

* CIF axis settings *
No.  setting              a (A)       b (A)       c (A)     alpha      beta     gamma
1    Cmcm (a, b, c)    20.31300     5.60630     5.45710   90.0000   90.0000   90.0000   <- input
2    Ccmm (b, a, -c)    5.60630    20.31300     5.45710   90.0000   90.0000   90.0000
3    Amma (c, a, b)     5.45710    20.31300     5.60630   90.0000   90.0000   90.0000
4    Amam (-c, b, a)    5.45710     5.60630    20.31300   90.0000   90.0000   90.0000
5    Bbmm (b, c, a)     5.60630     5.45710    20.31300   90.0000   90.0000   90.0000
6    Bmmb (a, -c, b)   20.31300     5.45710     5.60630   90.0000   90.0000   90.0000
(the Hall-symbol settings of spglib, in the order of VESTA and the International Tables;
 lengths and angles of the input cell in the axes of each setting, x_setting = P x_input + p;
 write one with --cif2poscar -c FILE --spacegroup-set <symbol | No. | choice>)

* Output files *
  Report written to: CIFAXIS_La3Ni2O7 (this output)
```

How to read the output:

- Lengths and angles are those of the input cell itself in the axes of each
  setting (not idealized); coordinates transform as `x_setting = P x_input + p`.
- The axes column spells out spglib's choice, for example `(-c, b, a)`
  (a' = -c, b' = b, c' = a).
- `<- input` marks the setting the file is in.

:::{dropdown} Details of the output

A CIF or POSCAR is usually written in the default setting of its space
group, but a space group with a choice of axes, unique axis, cell choice,
origin or rhombohedral/hexagonal axes has several settings, the Hall-symbol
entries of the International Tables (90 of the 230 groups, up to 18 for the
monoclinic ones). `--cif-axis` lists every setting of the space group of a
CIF or POSCAR, in the order of VESTA's "Setting" list and the International
Tables, with the lattice parameters the file's own cell has in each of them;
`--cif2poscar --spacegroup-set` writes the structure in one of them.

How to read the output:

- The listed lengths and angles are those of the input cell itself in the
  axes of each setting (not idealized), so the table answers "which axis is
  the long one in Amam?" directly; fractional coordinates transform as
  `x_setting = P x_input + p`.
- The axes column spells out spglib's choice: an axis permutation
  `(-c, b, a)` (a' = -c, b' = b, c' = a), a unique axis and cell choice
  `(unique axis b, cell choice 2)`, an origin choice `(origin choice 2)`, both
  `(b, a, -c; origin choice 1)`, or `(hexagonal axes)` / `(rhombohedral
  axes)`.
- The setting symbol is spglib's, except that a monoclinic symbol drops the
  `1` axes of the full symbol (`P 1 2_1/n 1` -> `P2_1/n`, where spglib writes
  `P2_1/c` for all nine settings of No. 14) and an orthorhombic symbol is
  read from the full symbol (the `B 2/b 2/e 2/b` setting of No. 68 is
  `Bbeb`).
- `<- input` marks the setting the file is in; its row then has `P` = 1 and
  `p` = 0. In No. 68 (Ccce, Aeaa, Bbeb) the origin-choice-1 settings share
  their Hall symbols in pairs (`1` and `1ba-c`, `1cab` and `1-cba`, `1bca` and
  `1a-cb`), so a file in one of them marks both rows of the pair; the second
  row lists the permuted lengths of the same cell.
- A primitive cell of a centred lattice, a supercell or a cell with a shifted
  origin is the conventional cell of no listed setting; the table then gives
  the parameters of the conventional cell of every setting and ends with the
  line `input cell : not the conventional cell of a listed setting`.

:::

`SETTING` of `--spacegroup-set` is the symbol (`Amam`), the No. of the table
(`4`) or spglib's choice string:

```bash
crystod-group --cif2poscar -c POSCAR_La3Ni2O7_Cmcm.cif --spacegroup-set Amam
```

```
* Structure *
input      : POSCAR_La3Ni2O7_Cmcm.cif
space group: Cmcm (No. 63), tolerance 0.01
setting    : Amam (-c, b, a), No. 4 of 6
transform  : x_Amam = P x_input + p, P rows (0, 0, -1), (0, 1, 0), (1, 0, 0); p = (0, 0, 0)
conventional cell (Amam setting), 48 atoms: a = 5.45710, b = 5.60630, c = 20.31300 A, alpha = 90.0000, beta = 90.0000, gamma = 90.0000 deg

* Output files *
  POSCAR written to: POSCAR_La3Ni2O7_Cmcm_Amam
```

:::{dropdown} Forms of `SETTING`

`--cif2poscar --spacegroup-set SETTING` writes the structure in one of the
listed settings. `SETTING` is the symbol (spaces, `/` and `_` may be left
out: `Amam`, `'A m a m'`, `P21n`), the No. of the table (`4`) or spglib's
choice string (`-cba`, `b2`, `2`, `R`, `2ba-c`); the input may be a CIF or a
POSCAR.
:::

:::{dropdown} The POSCAR written

The POSCAR is the conventional cell of that setting (so `--conventional` is
implied): spglib's idealized conventional cell of the first setting, the
same standardization `--cif2poscar --conventional` writes, carried into the
chosen setting by the transformation of the table and rotated so that a lies
along x and b in the xy plane; here c = 20.313 A is the third axis and the
atoms sit at `P x_input + p`. Re-reading it, spglib still reports Cmcm
(No. 63) in its default setting, and the file has exactly the symmetry
operations of the Amam Hall symbol (Hall number 301), so `--cif-axis` marks
row 4 as its setting.
:::

:::{dropdown} File names, and settings that share a symbol

The output is the input path without `.cif` plus `_<setting>`, the symbol
without `/` and `_` (`_Amam`, `_Pbnm`, `_Fd-3m`); `--output` overrides it.
Several settings can share one symbol: the cell choices of P2_1/n (`b2`,
`c2`, `a2`), the two origin choices of Fd-3m and of the other
centrosymmetric groups with two origins, and the hexagonal and rhombohedral
axes of the R groups. Such a symbol is refused with the list of the settings
that carry it ("give the No. or the choice"), and the file name gets the
choice as well: `14_PPOSCAR_ZrO2_P21n_b2`, `227_PPOSCAR_Si_Fd-3m_2`,
`167_PPOSCAR_AlF3_R-3c_R`. An unknown setting is refused with the list of
all settings. In Python, `crystod.group.list_space_group_settings(cell)`
returns the table (a `SettingTable` of `SpaceGroupSetting` records),
`resolve_setting(table, spec)` one setting and
`transform_to_setting(cell, spec)` its conventional cell.
:::

## 02-09. Correlation and compatibility (`--correlate`, `--correlate-kpath`)

*Example directory: `example/02-09_correlate` (testsuite section 02-09); after pip install: `crystod-example 02-09`*

`--correlate` answers what becomes of a level or a mode when the symmetry is
lowered: how an orbital level splits under a site distortion, which Gamma
modes of a low-symmetry phase a parent mode turns into (the Raman lines that
appear below a transition), and how band or phonon labels connect along a
symmetry line.

```{seealso}
**Theory:** [Subduction: correlation tables and compatibility relations](theory-representations.md#subduction-correlation-tables-and-compatibility-relations-crystod-group---correlate---correlate-kpath) (the subduction, the checks,
the comparison with the Delta labels of Bouckaert, Smoluchowski and Wigner).
```

| Input | Command | Output |
|---|---|---|
| point group and a subgroup type | `crystod-group --correlate --pg m-3m --subgroup 4/mmm` | terminal: the **correlation table**, every irrep of G restricted to each inequivalent orientation of the subgroup type H (the counterpart of CORREL of the Bilbao Crystallographic Server) |
| two POSCARs: the high-symmetry phase and a low-symmetry phase | `crystod-group --correlate --supergroup-poscar POSCAR_SrTiO3_Pm-3m --subgroup-poscar POSCAR_SrTiO3_I4mcm` | terminal: the **correlation of a group-subgroup pair**, for every special k point of the space group G of the first file, the small irreps of the space group H of the second that every irrep of G becomes (for example, which Raman-active modes a zone-boundary soft mode turns into; the counterpart of DCORREL); the same text saved as `CORREL_<formula>_<G>_<H>` (here `CORREL_SrTiO3_Pm-3m_I4mcm`) |
| the same | add `--spinor` | also the double-valued (spin-orbit) irreps; saved as `CORREL_<formula>_<G>_<H>_spinor` |
| space group and two special points | `crystod-group --correlate-kpath --sg Pm-3m --kpoint GM X` | terminal: the **compatibility relations** of the small irreps at the two points along the symmetry line joining them (the counterpart of COMPATIBILITY RELATIONS) |
| point group, or space group and special points | add `--spinor` to `--correlate --pg` or `--correlate-kpath` | also the double-valued irreps ([section 02-33](#02-33-compatibility-relations-of-double-valued-irreps---correlate---correlate-kpath---spinor)) |

### Point-group correlation tables

```bash
crystod-group --correlate --pg m-3m --subgroup 4/mmm
```

```
* Point group *
m-3m (order 48)

* Subgroup *
4/mmm (order 16, index 3): 1 inequivalent orientation
  4/mmm (4 || z): 3 conjugate subgroups; C2' = 2_x, 2_y; C2'' = 2_[110], 2_[1-10]

* Correlation table *
irrep  4/mmm (4 || z)
A1g    A1g
A2g    B1g
Eg     A1g + B1g
T1g    A2g + Eg
T2g    B2g + Eg
A1u    A1u
A2u    B1u
Eu     A1u + B1u
T1u    A2u + Eu
T2u    B2u + Eu

note: x, y, z are the axes [100], [010], [001] of the table of m-3m; 2_d is
      the twofold rotation about d, m_d the mirror normal to d; the symbols of
      H are those of phonopy's table of H with its classes as listed under
      * Subgroup * (B1/B2/B3 follow them).
```

A tetragonal elongation of an octahedral site splits T2g into B2g + Eg and Eg
into A1g + B1g. Other point-group families can be G as well
([Point groups](crystod-group-noncrystallographic.md#point-groups)).

How to read the output:

- Each column is one orientation of H (one conjugacy class of subgroups of
  type H); its header names the principal axis of H in the axes of G.
- The symbols of H are those of phonopy's table of H with its classes as
  listed under `* Subgroup *`: B1 of 4/mmm is symmetric under C2' = 2_x, 2_y.

:::{dropdown} Details of the output

- Each column is one orientation of H that no operation of G turns into
  another (one conjugacy class of subgroups of type H). Its header names the
  principal axis of H in the axes of G; `* Subgroup *` gives the number of
  conjugate subgroups in the class and the classes of H that fix its
  orientation about that axis (`2_d` is the twofold rotation about the
  direction d, `m_d` the mirror normal to d).
- The symbols of H are those of the character table of H (computed with
  spgrep; class and irrep names in phonopy's convention, which the note calls
  "phonopy's table of H"), with its classes placed as listed. B1/B2 (and
  B1/B2/B3) therefore follow those classes: B1 of 4/mmm is the irrep that is
  symmetric under C2' = 2_x, 2_y. For -42m, 3m, -3m and -6m2, the tables have
  two settings, as phonopy's (-42m and -4m2, 3m1
  and 31m, -3m1 and -31m, -6m2 and -62m); when the axes of G match one of
  them, the header names it (`3m (3 || [001], 31m setting)` in 6/mmm). Off
  the axes of G (3m along [111] of m-3m) the two settings give the same
  labels and no setting is named.
- Directions are x, y, z for the cubic, tetragonal, orthorhombic and
  monoclinic groups, and [uvw] in the hexagonal axes a, b, c for the trigonal
  and hexagonal groups (`--pg 6/mmm --subgroup mmm` gives the column
  `mmm (2 || [001])` with C2x = 2_[100] and C2y = 2_[120]).
- A complex-conjugate pair that the tables merge into one real E (point groups
  3, 4, 6, -3, -4, -6, 4/m, 6/m, 23, m-3) keeps that symbol: E of 4 becomes
  2 B of 2.

:::

:::{dropdown} Several orientations of the subgroup

When H occurs in several orientations, the table has one column per
orientation. The mirror-plane subgroups mm2 of m-3m come in three:

```bash
crystod-group --correlate --pg m-3m --subgroup mm2
```

```
...
* Subgroup *
mm2 (order 4, index 12): 3 inequivalent orientations
  mm2 (2 || z, m_y): 3 conjugate subgroups; sgvxz = m_y; sgvyz = m_x
  mm2 (2 || z, m_[110]): 3 conjugate subgroups; sgvxz = m_[110]; sgvyz = m_[1-10]
  mm2 (2 || [110]): 6 conjugate subgroups; sgvxz = m_[1-10]; sgvyz = m_z

* Correlation table *
irrep  mm2 (2 || z, m_y)  mm2 (2 || z, m_[110])  mm2 (2 || [110])
A1g    A1                 A1                     A1
A2g    A1                 A2                     B2
Eg     2 A1               A1 + A2                A1 + B2
T1g    A2 + B1 + B2       A2 + B1 + B2           A2 + B1 + B2
T2g    A2 + B1 + B2       A1 + B1 + B2           A1 + A2 + B1
A1u    A2                 A2                     A2
A2u    A2                 A1                     B1
Eu     2 A2               A1 + A2                A2 + B1
T1u    A1 + B1 + B2       A1 + B1 + B2           A1 + B1 + B2
T2u    A1 + B1 + B2       A2 + B1 + B2           A1 + A2 + B2
...
```

The twofold axis along z goes with either the axial mirrors (m_x, m_y) or the
diagonal ones (m_[110], m_[1-10]); a third class has it along a face diagonal.
Columns with the same principal axis add the first element of the first class
that fixes the orientation to the header. Likewise, 4/mmm has three classes of
2/m (twofold axis along z, along x or y, along a diagonal). A type that is not
a subgroup of G gives an error that lists the subgroup types of G.
:::

### Correlation of a group-subgroup pair (`--supergroup-poscar`, `--subgroup-poscar`)

Given the structure files of a high-symmetry and a low-symmetry phase, this
form lists the small irreps of H that every irrep of G becomes, at every
special k point of G.

```{seealso}
**Theory:** [Wave-vector sectors in the group-subgroup correlation](theory-representations.md#wave-vector-sectors-in-the-group-subgroup-correlation)
and the sections after it (arms, checks, label frame, comparison with DCORREL).
```

```bash
crystod-group --correlate --supergroup-poscar POSCAR_SrTiO3_Pm-3m \
    --subgroup-poscar POSCAR_SrTiO3_I4mcm
```

```
* Supergroup *
Pm-3m (No. 221): POSCAR_SrTiO3_Pm-3m

* Subgroup *
I4/mcm (No. 140): POSCAR_SrTiO3_I4mcm
cell size 2, index 6
sublattice basis (parent primitive units): (0,1,1), (0,-1,1), (1,0,-1)
labels of I4/mcm in its ISO-IR frame (that of the subgroup structure file):
basis (parent conventional units): (1,-1,0), (1,1,0), (0,0,2)
origin: (0,0,0)

* Transformation matrix (parent -> child) *
Pm-3m (No. 221) -> I4/mcm (No. 140), conventional settings of the input files
  [     1     1     0 ] [     0 ]
  [    -1     1     0 ] [     0 ]
  [     0     0     2 ] [     0 ]
(columns of P: the child basis vectors a', b', c' in parent units, (a', b', c') = (a, b, c) P;
 last column: the child origin p in parent fractional coordinates, x_parent = P x_child + p;
 the AMPLIMODES / Bilbao convention)

* Correlation of the irreps at the special k points *
GM (0, 0, 0) of Pm-3m -> GM (0, 0, 0) of I4/mcm
  GM1+(1) [A1g] -> GM1+(1) [A1g]
  GM2+(1) [A2g] -> GM4+(1) [B2g]
  GM3+(2) [Eg]  -> GM1+(1) [A1g] + GM4+(1) [B2g]
  GM4+(3) [T1g] -> GM3+(1) [A2g] + GM5+(2) [Eg]
  GM5+(3) [T2g] -> GM2+(1) [B1g] + GM5+(2) [Eg]
  GM1-(1) [A1u] -> GM1-(1) [A1u]
  GM2-(1) [A2u] -> GM4-(1) [B2u]
  GM3-(2) [Eu]  -> GM1-(1) [A1u] + GM4-(1) [B2u]
  GM4-(3) [T1u] -> GM3-(1) [A2u] + GM5-(2) [Eu]
  GM5-(3) [T2u] -> GM2-(1) [B1u] + GM5-(2) [Eu]

R (1/2, 1/2, 1/2) of Pm-3m -> GM (0, 0, 0) of I4/mcm
  R1+(1) -> GM3+(1) [A2g]
  R2+(1) -> GM2+(1) [B1g]
  R3+(2) -> GM2+(1) [B1g] + GM3+(1) [A2g]
  R4+(3) -> GM1+(1) [A1g] + GM5+(2) [Eg]
  R5+(3) -> GM4+(1) [B2g] + GM5+(2) [Eg]
  R1-(1) -> GM3-(1) [A2u]
  R2-(1) -> GM2-(1) [B1u]
  R3-(2) -> GM2-(1) [B1u] + GM3-(1) [A2u]
  R4-(3) -> GM1-(1) [A1u] + GM5-(2) [Eu]
  R5-(3) -> GM4-(1) [B2u] + GM5-(2) [Eu]

X (1/2, 0, 0) of Pm-3m, 2 of 3 arms -> X (0, 0, 1/2) [conventional (1/2, 1/2, 0)] of I4/mcm, 2 arms
  X1+(1) -> X1+(1)
  X2+(1) -> X1+(1)
  X3+(1) -> X4+(1)
  X4+(1) -> X4+(1)
  X5+(2) -> X2+(1) + X3+(1)
  ...

X (0, 0, 1/2) of Pm-3m, 1 of 3 arms -> M (1/2, 1/2, 1/2) [conventional (1, 1, 1)] of I4/mcm, 1 arm
  X1+(1) -> M3+(1)
  X2+(1) -> M2+(1)
  X3+(1) -> M1+(1)
  X4+(1) -> M4+(1)
  X5+(2) -> M5+(2)
  ...

M (0, 1/2, 1/2) of Pm-3m, 2 of 3 arms ->
    X (0, 0, 1/2) [conventional (1/2, 1/2, 0)] of I4/mcm, 2 arms
  M1+(1) -> X2+(1)
  M2+(1) -> X2+(1)
  M3+(1) -> X3+(1)
  M4+(1) -> X3+(1)
  M5+(2) -> X1+(1) + X4+(1)
  ...

M (1/2, 1/2, 0) of Pm-3m, 1 of 3 arms -> M (1/2, 1/2, 1/2) [conventional (1, 1, 1)] of I4/mcm, 1 arm
  M1+(1) -> M1+(1)
  M2+(1) -> M4+(1)
  M3+(1) -> M3+(1)
  M4+(1) -> M2+(1)
  M5+(2) -> M5+(2)
  ...

LD (1/4, -1/4, 1/4) of Pm-3m (symmetry line), 8 arms ->
    N (0, 1/2, 0) [conventional (1/2, 0, 1/2)] of I4/mcm, 4 arms (2 arms of Pm-3m per arm of I4/mcm)
  2 x LD1(1) -> N1(2)
  2 x LD2(1) -> N1(2)
  2 x LD3(2) -> 2 N1(2)

Z (1/2, 0, 1/4) of Pm-3m (symmetry line), 4 of 12 arms ->
    P (1/4, 1/4, 1/4) [conventional (1/2, 1/2, 1/2)] of I4/mcm, 2 arms
    (2 arms of Pm-3m per arm of I4/mcm)
  2 x Z1(1) -> P5(2)
  2 x Z2(1) -> P5(2)
  2 x Z3(1) -> P1P3(2)
  2 x Z4(1) -> P2P4(2)

note: the labels of I4/mcm refer to its ISO-IR frame printed under * Subgroup *; [..] is the
      Mulliken symbol of an irrep at GM; m x: m arms of Pm-3m fall onto one arm of I4/mcm.

* Output files *
  Report written to: CORREL_SrTiO3_Pm-3m_I4mcm (this output)
```

The octahedral tilt R4+ of SrTiO3 becomes A1g + Eg of I4/mcm: the soft mode
of the 105 K transition is Raman active below it.

How to read the output:

- Each block is one star of H: the parent arm, the arm of H and how many
  parent arms fall onto it (`2 of 3 arms`).
- Each row restricts a parent irrep to one arm of H; `(n)` is the dimension
  of each small irrep, and `m x` means m parent arms fall onto one arm of H.
- The labels of H are ISO-IR labels in the frame printed under `* Subgroup *`.

:::{dropdown} Details of the output

Given the structure files of a high-symmetry phase and of a low-symmetry
phase, this form lists, for every special k point of the parent space group
G, the small irreps of the space group H of the low-symmetry phase that every
irrep of G becomes; `--spinor` adds the double-valued irreps.

How to read the output:

- The two structures are mapped onto each other as by `--supergroup-cif`
  (section 02-07): `* Subgroup *` gives the sublattice basis of H (the primitive
  basis of the subgroup structure, rows in parent primitive units) and the
  ISO-IR frame of H (a basis and an origin in parent conventional units); the
  operations of the subgroup structure are taken as parent operations, and
  the transformation block is that of `--supergroup-cif`, in the convention
  of DCORREL's input. H is the space group of the subgroup file itself. When
  only the lattice of the subgroup structure breaks some parent operations (a
  pure spontaneous strain), a NOTE says that the displacements keep more
  parent operations and that H is still the group of the file.
- Each block is one star of H. The block header names the parent arm and the
  arm of H shown (the arm `crystod-bz --show-kpoint` lists for a special
  point of H, with the conventional coordinates in brackets for a centred H),
  and how many of the parent arms fall onto that star (`2 of 3 arms`: the X
  arm along the fourfold axis of I4/mcm goes to M, the two others to X).
- Each row is the restriction of the parent irrep to one arm of H, decomposed
  into the small irreps of H there; the number in parentheses is the
  dimension of each small irrep.
- When m parent arms fall onto one arm of H, the row starts with `m x` and the
  header says so: `2 x LD1(1) -> N1(2)` reads "the two LD1 components of the
  two parent arms at one N arm form the two-dimensional N1".
- The special points of H that no special point of G reaches (here N and P)
  come from parent symmetry lines (the line LD at (1/4, 1/4, 1/4), the line Z
  at (1/2, 0, 1/4)); those blocks follow the special-point blocks, with the
  ISO-IR line labels of G. A special point of H that cannot be reached that
  way is named in a closing NOTE together with its parent k point.
- Two small irreps of H that time reversal pairs into one physically
  irreducible representation are printed as one term with the pair label and
  the dimension of the pair (`P1P3(2)`, as DCORREL prints it).
- The labels of H are ISO-IR labels in the ISO-IR frame of the subgroup
  structure file (the frame in which every other command names the irreps of
  that structure); labels at zone-boundary points depend on its origin. The
  Mulliken symbols in brackets (at GM, on both sides) come from the
  point-group tables (computed with spgrep; names in phonopy's convention).
- ISO-IR (Miller-Love, ISOTROPY) and CDML (Bilbao) labels coincide at the
  special points of these examples, but can differ on some lines and planes;
  compare characters (`crystod-group --table --sg SG --kpoint kx ky kz`), not
  numbers, there.
- The whole printed report, its `* Output files *` block included, is also
  saved in the current directory as `CORREL_<formula>_<G>_<H>`: the reduced
  formula of the supergroup structure (the name of `sym_mode_<formula>` of
  `--supergroup-cif`) and the short symbols of G and H without `_` and `/`
  (`CORREL_SrTiO3_Pm-3m_I4mcm`, `CORREL_YMnO3_P63mmc_P63cm`). A `--spinor`
  run appends `_spinor`, so the two reports of one pair do not overwrite each
  other; an existing file of that name is overwritten. `--output-dir DIR`
  puts it in DIR (created if missing), `--no-files` prints the report only.
  The Python API (`crystod.group.subgroup_correlation`) and the MCP tool
  write no file.

:::

:::{dropdown} Other example pairs

The example directory also holds the ferroelectric phase of BaTiO3
(`POSCAR_BaTiO3_Pm-3m`, `POSCAR_BaTiO3_P4mm`) and the a-a-a- tilts of AlF3
(`POSCAR_AlF3_Pm-3m`, `POSCAR_AlF3_R-3c`); their correlations are summarized
in [Group-subgroup correlation compared with DCORREL](theory-representations.md#group-subgroup-correlation-compared-with-dcorrel). Each of the three commands takes 4-6 s, most of it in
the structure mapping.
:::

:::{dropdown} Double-valued irreps (`--spinor`)

**Double-valued irreps (`--spinor`).** With `--spinor`, every block lists, after
its single-valued rows (which do not change), the double-valued (spinor) small
irreps of G at that k and the double-valued irreps of H they become, the
double-group half of DCORREL. For SrTiO3 Pm-3m -> I4/mcm:

```
GM (0, 0, 0) of Pm-3m -> GM (0, 0, 0) of I4/mcm
  ...
  -GM6+(2) -> -GM6+(2)
  -GM7+(2) -> -GM7+(2)
  -GM8+(4) -> -GM6+(2) + -GM7+(2)
R (1/2, 1/2, 1/2) of Pm-3m -> GM (0, 0, 0) of I4/mcm
  ...
  -R8+(4) -> -GM6+(2) + -GM7+(2)
X (1/2, 0, 0) of Pm-3m, 2 of 3 arms -> X (0, 0, 1/2) [conventional (1/2, 1/2, 0)] of I4/mcm, 2 arms
  -X6+(2) -> -X5+(2)
LD (1/4, -1/4, 1/4) of Pm-3m (symmetry line), 8 arms ->
    N (0, 1/2, 0) [conventional (1/2, 0, 1/2)] of I4/mcm, 4 arms (2 arms of Pm-3m per arm of I4/mcm)
  ...
  2 x -LD4/-LD5(2) -> -N2/-N2(4)
  2 x -LD6(2)      -> -N2/-N2(4)
Z (1/2, 0, 1/4) of Pm-3m (symmetry line), 4 of 12 arms -> P ...
  2 x -Z5(2) -> -P6/-P7(4)
```

- The names are those of `crystod --spinor`, `--extract-irrep` and
  `--correlate-double-group` (bar as a leading `-`, index after the
  single-valued irreps, parity suffix, the numbering of Bradley & Cracknell
  with its two exceptions:
  [Double-valued irreps](crystod.md#double-valued-irreps---spinor)): the names of G are exactly those of
  `crystod-group --correlate-double-group --sg Pm-3m`, those of H are built on
  the single-valued labels of H in the frame printed under `* Subgroup *` and
  carried from the representative arm of each star of H to the others.
- `A/B` is a pair of irreps that time reversal makes degenerate (Wigner's case
  c, DCORREL's `Γ4Γ5`), `A/A` an irrep doubled by time reversal (case b,
  DCORREL's `N2N2`), each with the dimension of the pair, on both sides.
- The numbers differ from those of DCORREL, which follows the Bilbao tables
  (the correspondence for the three example pairs is in
  [Double-valued irreps in the group-subgroup correlation](theory-representations.md#double-valued-irreps-in-the-group-subgroup-correlation)).
  The NOTE lines say where the names differ from Bradley & Cracknell (1972),
  as in `--correlate-double-group`.
:::

### Compatibility relations

```bash
crystod-group --correlate-kpath --sg Pm-3m --kpoint GM X
```

```
* Space group *
Pm-3m (No. 221)

* Compatibility relations *
line DT between GM (0, 0, 0) and X (0, 1/2, 0), labeled at kdelta = (0, 1/24, 0) (primitive basis)
  GM1+ (dim 1) -> DT1
  GM2+ (dim 1) -> DT2
  GM3+ (dim 2) -> DT1 + DT2
  GM4+ (dim 3) -> DT4 + DT5
  GM5+ (dim 3) -> DT3 + DT5
  GM1- (dim 1) -> DT4
  GM2- (dim 1) -> DT3
  GM3- (dim 2) -> DT3 + DT4
  GM4- (dim 3) -> DT1 + DT5
  GM5- (dim 3) -> DT2 + DT5
  X1+  (dim 1) -> DT1
  X2+  (dim 1) -> DT2
  X3+  (dim 1) -> DT4
  X4+  (dim 1) -> DT3
  X5+  (dim 2) -> DT5
  X1-  (dim 1) -> DT4
  X2-  (dim 1) -> DT3
  X3-  (dim 1) -> DT1
  X4-  (dim 1) -> DT2
  X5-  (dim 2) -> DT5
```

How to read the output:

- The header line names the line joining the two points (here DT) and the
  point `kdelta` of the line at which its irreps are labelled.
- Each row is an irrep of an end point, with its dimension, and the ISO-IR
  irreps of the line it becomes; their dimensions always add up to the
  dimension of the end-point irrep.
- The CDML numbering of the Bilbao tables can differ from ISO-IR for the
  one-dimensional line irreps (DT3 and DT4 are exchanged in Fm-3m); compare
  characters, not numbers, across the two conventions.

:::{dropdown} Choosing the line

Choosing the line:

- The line is the segment from the tabulated K0 to the nearest arm of the
  star of K1 with the largest little group; `--line L` selects another one by
  its ISO-IR name when several join the two points.
- With one name (`--kpoint GM`), every line from that point to another
  special point is listed (symmetry planes are skipped).
- A segment selected with two names that lies on a symmetry plane, e.g.
  `--kpoint GM X --line A`, is headed `plane` instead of `line`.
- A special point may also be given by its three coordinates (any arm of its
  star, any k + G): `--kpoint 0 0 0 0 1/2 0` is `--kpoint GM X`; coordinates
  off the special points are refused with the list of the special points.

The same works for non-symmorphic groups and zone-boundary lines, e.g. the
Gamma-Delta-X line of silicon (`--sg Fd-3m --kpoint GM X`: GM5+ -> DT3 + DT5,
X1 -> DT1 + DT3) and the Z line of Pm-3m (`--kpoint X M`). `--correlate-kpath`
was `--correlate --sg` up to version 0.4.7; the old spelling now stops with a
hint to the new name.
:::

:::{dropdown} Limits

**Limits.**

- The three forms treat single-valued (spinless) irreps, the group-subgroup
  correlation also double-valued ones with `--spinor`; the double-valued
  (spin-orbit) irreps that each single-valued irrep at a k point becomes are
  given by `--correlate-double-group`
  ([section 02-10](#02-10-spin-orbit-compatibility---correlate-double-group)).
- The group-subgroup correlation starts from the special k points of G (the
  points of `crystod-bz --show-kpoint`); parent lines and planes appear only
  as the source of a special point of H that no special point of G reaches,
  and lines of H reached from lines of G (the Lambda -> Lambda rows of
  DCORREL) are not listed.
- The subduction to the Gamma point of the isotropy subgroup of an
  order-parameter direction (`--correlate --parent SG --irrep IR
  --order-parameter ...`, up to version 0.4.7) was removed: it could not
  describe a subgroup reached by two irreps such as Pnma (R4+ + M3+) of a real
  structure pair, and the k' = GM rows of the structure form give the same
  decomposition (R4+ -> GM1+ [A1g] + GM5+ [Eg] of I4/mcm).
- The compatibility relations join two special points along a line or a plane
  of the ISO-IR tables (with one name, symmetry planes are skipped).
:::

:::{dropdown} From Python

**Python API.** `correlation_table` returns a `CorrelationTable`,
`subgroup_correlation` a `SubgroupCorrelation` (the groups, the files, the
sublattice basis, the ISO-IR frame of H, the transformation and `blocks`, one
`KpointCorrelation` per parent star and star of H with its `rows` of
`IrrepCorrelation` records) and `compatibility_relations` a list of
`Compatibility` records (one per end-point irrep); `format_correlation_table`,
`format_subgroup_correlation` and `format_compatibility` print them as the
command does. The MCP tool is `crystod_correlate`, which takes the arguments
of exactly one form (`point_group` and `subgroup`; `supergroup_poscar` and
`subgroup_poscar`; `space_group` and `kpoints`):

```python
from crystod import group

print(group.format_correlation_table(group.correlation_table("m-3m", "4/mmm")))
result = group.subgroup_correlation("POSCAR_SrTiO3_Pm-3m", "POSCAR_SrTiO3_I4mcm")
rows = {(b.parent_k_name, b.child_k_name, r.parent_irrep): r
        for b in result.blocks for r in b.rows}
rows["R", "GM", "R4+"].child_irreps   # [('GM1+', 1, 1), ('GM5+', 1, 2)]
rows["R", "GM", "R4+"].mulliken       # {'GM1+': 'A1g', 'GM5+': 'Eg'}
print(group.format_subgroup_correlation(result))
print(group.format_compatibility(group.compatibility_relations("Pm-3m", "GM", "X")))
```
:::

## 02-10. Spin-orbit compatibility (`--correlate-double-group`)

*Example directory: `example/02-10_correlate_double_group` (testsuite section 02-10); after pip install: `crystod-example 02-10`*

`--correlate-double-group` answers what a band level becomes when spin-orbit
coupling is switched on: for every single-valued (spinless) small irrep at a
k point, the double-valued (spinor) small irreps that a level of that irrep
splits into. No structure file is needed.

```{seealso}
**Theory:** [Spin-orbit compatibility relations of single-valued irreps](theory-representations.md#spin-orbit-compatibility-relations-of-single-valued-irreps-crystod-group---correlate-double-group) (computation,
check over all 230 space groups, Koster's notation, tied pairs).
```

| Input | Command | Output |
|---|---|---|
| space group and a k point | `crystod-group --correlate-double-group --sg Pm-3m --kpoint R` | terminal: every single-valued irrep at R and the double-valued irreps it becomes with spin-orbit coupling |
| space group | `crystod-group --correlate-double-group --sg Pm-3m` | the same for every tabulated special point of the space group |
| space group and coordinates off the special points | `crystod-group --correlate-double-group --sg Pm-3m --kpoint 0 1/4 0` | the relations on that symmetry line (here DT) |

```bash
crystod-group --correlate-double-group --sg Pm-3m --kpoint R
```

```
* Space group *
Pm-3m (No. 221)

* Compatibility relations *
k point R (1/2, 1/2, 1/2) (primitive basis): irrep x D(1/2) -> double-valued irreps
  R1+(1) -> -R6+(2)
  R2+(1) -> -R7+(2)
  R3+(2) -> -R8+(4)
  R4+(3) -> -R6+(2) + -R8+(4)
  R5+(3) -> -R7+(2) + -R8+(4)
  R1-(1) -> -R6-(2)
  R2-(1) -> -R7-(2)
  R3-(2) -> -R8-(4)
  R4-(3) -> -R6-(2) + -R8-(4)
  R5-(3) -> -R7-(2) + -R8-(4)
```

How to read the output:

- Each row is Γ x D(1/2), with D(1/2) the spin-1/2 representation: the
  double-valued levels that a scalar-relativistic level Γ splits into.
- `(n)` is the dimension: the right side adds up to twice the left
  (`R4+(3) -> -R6+(2) + -R8+(4)` is 6 = 2 + 4).
- The double-valued names are those of `crystod --spinor`; where they differ
  from Bradley & Cracknell, `NOTE:` lines end the block.

:::{dropdown} Details of the output

Every band of a calculation with spin-orbit coupling carries one of the
double-valued irreps.

- Each row is Γ x D(1/2), with D(1/2) the spin-1/2 representation, as a sum
  of double-valued irreps Δ_j: a level of a scalar-relativistic band
  structure with irrep Γ splits into the levels Δ_j.
- The single-valued labels are the ISO-IR labels of every other mode
  (`--table`, `--correlate-kpath`, `--parent`), and the double-valued names
  are the ones `crystod --spinor`, `crystod --extract-irrep` and
  `crystod --diagram --vasp --vasp-engine overlap` print
  ([Double-valued irreps](crystod.md#double-valued-irreps---spinor)): the
  overbar written as a leading `-`, an index that continues after the
  single-valued irreps, the parity suffix of the single-valued irreps, and
  the numbering of Bradley & Cracknell (1972), Table 6.5 (Koster's Γ
  numbers), with the two exceptions given there (the two-dimensional irrep of
  32, 3m and -3m last, the complex-conjugate pairs of the cyclic co-groups in
  the order of the ISO-IR labels).
- At R of Pm-3m, `R4-(3) -> -R6-(2) + -R8-(4)` is the j = 1/2 and j = 3/2
  splitting of the Pb 6p conduction band of CsPbI3, and `R1+(1) -> -R6+(2)`
  its valence-band maximum.
- The number in parentheses after every label is the dimension of that
  irrep, so each line shows the doubling: the double-valued irreps on the
  right add up to twice the dimension on the left (`R4+(3) -> -R6+(2) +
  -R8+(4)` is 6 = 2 + 4). A multiplicity is written in front of a name, as
  `GM1(1) -> 2 -GM2(1)` in P1. The dimensions are also in the Python
  records (`dimension`, `double_dimensions`).
- Complex-conjugate irreps are listed one by one, as `--correlate-kpath` lists
  them, and time reversal is not applied: the relations are those of the
  unitary small irreps, so a Kramers pair of conjugate one-dimensional
  double-valued irreps is printed as two irreps (`GM1+(1) -> -GM5+(1) +
  -GM6+(1)` in P4/m).
- Where the names differ from Bradley & Cracknell, the block ends with the
  `NOTE:` lines of `crystod --spinor`: in the little co-groups 32, 3m and -3m
  (the two-dimensional irrep is numbered after the one-dimensional pair), and
  in the cyclic co-groups 3, -3, 4, -4, 4/m, 6, -6 and 6/m with a
  complex-conjugate pair (ordered after the single-valued ISO-IR labels).

:::

:::{dropdown} Example: the NOTE lines at GM of R-3m

```bash
crystod-group --correlate-double-group --sg R-3m --kpoint GM
```

```
* Space group *
R-3m (No. 166)

* Compatibility relations *
k point GM (0, 0, 0) (primitive basis): irrep x D(1/2) -> double-valued irreps
  GM1+(1) -> -GM6+(2)
  GM2+(1) -> -GM6+(2)
  GM3+(2) -> -GM4+(1) + -GM5+(1) + -GM6+(2)
  GM1-(1) -> -GM6-(2)
  GM2-(1) -> -GM6-(2)
  GM3-(2) -> -GM4-(1) + -GM5-(1) + -GM6-(2)
NOTE: Bradley & Cracknell (1972) number the two-dimensional irrep GM4+- and
      the pair GM5+-, GM6+- (Table 6.5); here the pair is -GM4+-, -GM5+- and
      the two-dimensional irrep -GM6+-
```
:::

:::{dropdown} Giving the k point

Giving the k point:

- `--kpoint` takes the ISO-IR name of a special point (`GM`, `R`, `X`, `M`,
  ...; the case is ignored, and `G`/`Gamma` are read as `GM`) or three
  coordinates in the primitive reciprocal basis, fractions allowed, of any arm
  of its star and up to a reciprocal lattice vector (`--kpoint -1/2 1/2 1/2`
  and `--kpoint 0.5,0.5,0.5` print the R block above). **Without `--kpoint`,
  every tabulated special point of the space group is listed**, one
  `* Compatibility relations *` block each, in the order of the ISO-IR tables
  (including the -k partners such as PA of I-43m and KA, HA of P3, whose
  irreps carry the indices of their partners).
- Coordinates off the special points give the relations on that symmetry
  line or plane, or at that general point, with the ISO-IR name of the line
  in the header: `--kpoint 0 1/4 0` in Pm-3m is the line DT (little co-group
  4mm), with DT1, DT4 -> -DT6, DT2, DT3 -> -DT7 and DT5 -> -DT6 + -DT7; a line
  is named by its coordinates, not by its letters (`--kpoint DT` is refused).
  Such coordinates are reduced into (-1, 1) by an integer, and a coordinate
  within 1e-6 of a fraction with a denominator up to 48 is taken for that
  fraction, so that the header, the kind of point and the relations refer to
  one k (`--kpoint 0.1 0.1000001 0.3` is the plane C at (1/10, 1/10, 3/10));
  any other coordinate is printed with three decimals.

Every special point of a space group takes less than a second in all (0.17 s
for the median group on an Apple M3 Ultra).
:::

:::{dropdown} From Python

**Python API.** `spin_orbit_relations` returns one `SpinOrbitRelation`
record per single-valued irrep (`k_label`, `k_kind`, `k_point`, `irrep`,
`dimension`, `double_irreps` as `(name, multiplicity)` pairs,
`double_dimensions` and the `notes` of the k point), and
`format_spin_orbit_relations` prints them as the command does:

```python
from crystod import group

rows = group.spin_orbit_relations("Pm-3m", "R")   # k=None: every special point
[(r.irrep, r.dimension, r.double_irreps) for r in rows][3]
# ('R4+', 3, [('-R6+', 1), ('-R8+', 1)])
rows[0].double_dimensions
# {'-R6+': 2, '-R6-': 2, '-R7+': 2, '-R7-': 2, '-R8+': 4, '-R8-': 4}
print(group.format_spin_orbit_relations(rows))
```
:::

:::{dropdown} Related modes

For the levels of an orbital shell
in a point-group field the same relations, with the names of the
double-group tables, are printed by `--ligand-field ORB --pg PG --spinor`
([section 02-17](#02-17-ligand-field-splitting---ligand-field)). The characters of the
double-valued irreps at one k point, with their time-reversal degeneracies,
are printed by `--table --sg SG --kpoint K --spinor`
([section 02-32](#02-32-double-group-character-tables-of-the-little-group---table---sg---kpoint---spinor)),
and how the double-valued irreps connect along a line by
`--correlate-kpath --sg SG --kpoint K0 K1 --spinor` ([section 02-33](#02-33-compatibility-relations-of-double-valued-irreps---correlate---correlate-kpath---spinor)).
:::

## 02-11. Isotropy subgroups of the crystallographic point groups (`--isotropy`)

*Example directory: `example/02-11_crystallographic_point_group_isotropy` (testsuite section 02-11)*

`--isotropy --pg PG --irrep IR` lists, for a crystallographic point group
and one irrep, which point-group symmetry an order parameter of the irrep
leaves, and in how many domains. The rows are those of `--parent SG --irrep
GMn` (section 02-03) in the reference space group SG of the Bethe notation
(section 02-13), with the point group of every isotropy subgroup added.

```{seealso}
**Theory:** [Isotropy subgroups of the 32 crystallographic point groups](theory-representations.md#isotropy-subgroups-of-the-32-crystallographic-point-groups):
why a Gamma-point irrep of the symmorphic space group T x| P has the isotropy
subgroups T x| P_eta of the point group, with the same index and size 1.
```

| Input | Command | Output |
|---|---|---|
| a crystallographic point group and one irrep | `crystod-group --isotropy --point-group m-3m --irrep T2g` | terminal: one row per isotropy subgroup (direction, point group, order, index, space group in Pm-3m) |
| the irrep in Bethe notation or in the bracket form | `crystod-group --isotropy --pg m-3m --irrep GM5+` | the same table (T2g) |
| a pair row of complex-conjugate irreps | `crystod-group --isotropy --pg 3 --irrep E` | the same kind of table; `--irrep GM2GM3` is the same row (dropdown "A pair row and a one-dimensional row") |
| the same rows in the space-group mode | `crystod-group --parent Pm-3m --irrep GM5+` | terminal: the table of section 02-03, with the size in place of the point group |

```bash
crystod-group --isotropy --pg m-3m --irrep T2g
```

```
* Point group *
m-3m

* Irrep *
T2g: order parameter dimension 3

* Order parameter directions and isotropy subgroups *
irrep            subgroup  order  index  in Pm-3m
T2g(a,a,a)       -3m       12     4      166 R-3m
T2g(0,0,a)       mmm       8      6      65 Cmmm
T2g(a,a,b)       2/m       4      12     12 C2/m
T2g(a,b,c)       -1        2      24     2 P-1

Conventions and validation: ISOSUBGROUP (https://iso.byu.edu):
H. T. Stokes, S. van Orden and B. J. Campbell, "Tool for Generating
Isotropy Subgroups of Crystallographic Space Groups",
J. Appl. Cryst. 49, 1849-1853 (2016).
```

How to read the output:

- `subgroup` is the point group of the isotropy subgroup, `order` its order;
  `index` = |G|/|H| is the number of domains.
- `in Pm-3m` gives the isotropy subgroup in the reference space group, as
  `--parent` prints it (the number and the symbol of its space-group type).
- `T2g(a,a,a)` is the direction `GM5+(a,a,a)` of `--parent` under the
  Mulliken name; the rows come in the order of `--parent`.
- The last row is the general direction; its point group is the kernel of
  the irrep.

:::{dropdown} Details of the output
* `* Point group *` is the symbol as typed, one of the 32 Hermann-Mauguin
  symbols of `--table` (the spellings of `--table`, `-42m`, `32`, `3m`, `-3m`,
  `-6m2`; a Schoenflies symbol such as `Oh` is not taken for these groups).
  `* Irrep *` is the Mulliken name of the irrep, typed as a Mulliken name, in
  Bethe notation (`GM5+`), as a pair label (`GM2GM3` of 3) or in the bracket
  form (`"GM5+ [T2g]"`), with the dimension of the order parameter. The
  parenthesis that `--parent` adds for a pair irrep is not printed.
* There is no `* Basis of the order parameter *` block: the components are
  those of the matrices of the irrep in ISO-IR, as `--parent` uses them, and
  `T2g(a,a,a)` is the direction `GM5+(a,a,a)` of `--parent` under the Mulliken
  name.
* `subgroup` is the point group of the isotropy subgroup, in the spelling of
  `--table`, and `order` its order. `index` = |G|/|H| is the number of domains,
  the index of `--parent`.
* `in Pm-3m` names the reference space group; every entry is the isotropy
  subgroup as `--parent` prints it, the number and the symbol of its
  space-group type. The isotropy subgroup keeps every lattice translation, so
  the `size` column of `--parent` would be 1 in every row and is not printed.
* The rows come in the order of `--parent`: by the number of free parameters
  of the direction, then by the index, then by the space-group number. The
  last row is the general direction; its point group is the kernel of the
  irrep (-1 for T2g: the inversion acts trivially on an even irrep).
* The citation lines are those of `--parent`, because the rows are the rows of
  its engine (section 02-03).
* Before it prints, the command checks that every row has the size 1, that
  order x index = |G|, that the number of free parameters of every direction
  lies between 1 and the dimension, and that the last row has the largest
  index.
:::

:::{dropdown} The same rows from the space-group mode
The same four rows from the space-group mode:

```bash
crystod-group --parent Pm-3m --irrep GM5+
```

```
* Supergroup *
Pm-3m (No. 221)

* Irrep *
GM5+: order parameter dimension 3

* Order parameter directions and isotropy subgroups *
irrep                subgroup           size  index
GM5+(a,a,a)          166 R-3m           1     4    
GM5+(0,0,a)          65 Cmmm            1     6    
GM5+(a,a,b)          12 C2/m            1     12   
GM5+(a,b,c)          2 P-1              1     24   

Conventions and validation: ISOSUBGROUP (https://iso.byu.edu):
H. T. Stokes, S. van Orden and B. J. Campbell, "Tool for Generating
Isotropy Subgroups of Crystallographic Space Groups",
J. Appl. Cryst. 49, 1849-1853 (2016).
```
:::

:::{dropdown} Why the table of a space group answers a question about the point group
Why the table of a space group answers a question about the point group: in
the symmorphic reference space group $G = T \rtimes P$ a Gamma-point irrep is
trivial on the translations, $D(\{R|\mathbf t\}) = D(R)$, so the isotropy
subgroup of a direction $\boldsymbol\eta$ is

$$
G_{\boldsymbol\eta} = T \rtimes P_{\boldsymbol\eta}, \qquad
P_{\boldsymbol\eta} = \{R \in P : D(R)\,\boldsymbol\eta = \boldsymbol\eta\} ,
$$

the classes of isotropy subgroups of $G$ and of $P$ correspond one to one,
$[G : G_{\boldsymbol\eta}] = |P| / |P_{\boldsymbol\eta}|$, and the size (the
ratio of the primitive cells) is 1. The point group $P_{\boldsymbol\eta}$ is
the `subgroup` column; the space group $G_{\boldsymbol\eta}$ also records how
$P_{\boldsymbol\eta}$ lies with respect to the lattice.
:::

:::{dropdown} The last column: two rows of the point group m
How to read the last column. The polar vector T1u of m-3m has two rows of the
point group m, of order 2 and index 24:

```bash
crystod-group --isotropy --pg m-3m --irrep T1u
```

```
* Point group *
m-3m

* Irrep *
T1u: order parameter dimension 3

* Order parameter directions and isotropy subgroups *
irrep            subgroup  order  index  in Pm-3m
T1u(0,0,a)       4mm       8      6      99 P4mm
T1u(a,a,a)       3m        6      8      160 R3m
T1u(0,a,a)       mm2       4      12     38 Amm2
T1u(0,a,b)       m         2      24     6 Pm
T1u(a,a,b)       m         2      24     8 Cm
T1u(a,b,c)       1         1      48     1 P1

Conventions and validation: ISOSUBGROUP (https://iso.byu.edu):
H. T. Stokes, S. van Orden and B. J. Campbell, "Tool for Generating
Isotropy Subgroups of Crystallographic Space Groups",
J. Appl. Cryst. 49, 1849-1853 (2016).
```

They are the two classes of mirrors of m-3m. A polar vector (0,a,b) in a
coordinate plane is kept by the mirror of that plane, which gives the
primitive monoclinic cell, `6 Pm`; a vector (a,a,b) is kept by a diagonal
mirror, and the monoclinic cell of a diagonal mirror of the cubic lattice is
centred, `8 Cm`. The point groups alone do not tell these two subgroups apart;
the direction and the space group do. The space group does not always
separate them: the two mm2 rows of E1u of 6/mmm (dropdown "A hexagonal point
group") both give the same space-group type, `38 Amm2`: an orthohexagonal cell
centred on the face that contains the polar axis, written A in the standard
symbol, where the polar axis is c. There only the direction tells them apart.
:::

:::{dropdown} The 32 reference space groups
The 32 reference space groups. They are those of the Bethe notation (section
02-13): the symmorphic space group with a primitive lattice whose point group
has the setting of `--table`. The last column counts the irrep rows of
`--table` (a pair row counts once), 157 in all, each a valid `--irrep`:

| point group | reference space group | irrep rows |
|---|---|---|
| `1` | 1 P1 | 1 |
| `-1` | 2 P-1 | 2 |
| `2` | 3 P2 | 2 |
| `m` | 6 Pm | 2 |
| `2/m` | 10 P2/m | 4 |
| `222` | 16 P222 | 4 |
| `mm2` | 25 Pmm2 | 4 |
| `mmm` | 47 Pmmm | 8 |
| `4` | 75 P4 | 3 |
| `-4` | 81 P-4 | 3 |
| `4/m` | 83 P4/m | 6 |
| `422` | 89 P422 | 5 |
| `4mm` | 99 P4mm | 5 |
| `-42m` | 111 P-42m | 5 |
| `4/mmm` | 123 P4/mmm | 10 |
| `3` | 143 P3 | 2 |
| `-3` | 147 P-3 | 4 |
| `32` | 150 P321 | 3 |
| `3m` | 156 P3m1 | 3 |
| `-3m` | 164 P-3m1 | 6 |
| `6` | 168 P6 | 4 |
| `-6` | 174 P-6 | 4 |
| `6/m` | 175 P6/m | 8 |
| `622` | 177 P622 | 6 |
| `6mm` | 183 P6mm | 6 |
| `-6m2` | 187 P-6m2 | 6 |
| `6/mmm` | 191 P6/mmm | 12 |
| `23` | 195 P23 | 3 |
| `m-3` | 200 Pm-3 | 6 |
| `432` | 207 P432 | 5 |
| `-43m` | 215 P-43m | 5 |
| `m-3m` | 221 Pm-3m | 10 |
:::

:::{dropdown} Limits and run time
What this form of `--isotropy` does not do:

- `--invariants` (with or without `--degree`) is refused for the 32 groups,
  with the command of the space-group mode that prints the same polynomials:

  ```bash
  crystod-group --isotropy --pg m-3m --irrep T2g --invariants
  ```

  ```
  ERROR: --isotropy --invariants is not yet supported for the point group m-3m; the space-group mode
    prints the same polynomials, --parent Pm-3m --irrep GM5+ --invariants.
  ```
- There is no `* Basis of the order parameter *` block, and one irrep at a
  time, as for the fivefold groups; several irreps (coupled order parameters)
  are `--parent SG --irrep IR1 IR2` (section 02-03).
- Double-valued irreps (`--spinor`) and Schoenflies symbols for `--pg` are not
  taken.
- In Python, the crystallographic symbols that are space-group numbers (`"1"`,
  `"2"`, `"3"`, `"4"`, `"6"`, `"23"`, `"32"`, `"222"`) keep their space-group
  meaning in `crystod.group.isotropy_subgroups` (dropdown "From Python").
- The MCP server is not extended; its isotropy tools take space groups, as
  before.

A run takes about 1.1 s on an Apple M3 Ultra, as long as the corresponding
`--parent` command, whose engine it uses.
:::

:::{dropdown} A hexagonal point group
The polar vector E1u of 6/mmm (reference space group P6/mmm). The two mm2 rows
are the two classes of mm2 of 6/mmm, with the twofold axis along one of the
two kinds of twofold axes in the plane; both give `38 Amm2`, and the direction
tells them apart:

```bash
crystod-group --isotropy --pg 6/mmm --irrep E1u
```

```
* Point group *
6/mmm

* Irrep *
E1u: order parameter dimension 2

* Order parameter directions and isotropy subgroups *
irrep            subgroup  order  index  in P6/mmm
E1u(a,0)         mm2       4      6      38 Amm2
E1u(0,a)         mm2       4      6      38 Amm2
E1u(a,b)         m         2      12     6 Pm

Conventions and validation: ISOSUBGROUP (https://iso.byu.edu):
H. T. Stokes, S. van Orden and B. J. Campbell, "Tool for Generating
Isotropy Subgroups of Crystallographic Space Groups",
J. Appl. Cryst. 49, 1849-1853 (2016).
```

The reference space group follows the setting of `--table`: the trigonal and
hexagonal groups with two kinds of twofold axes or mirrors have P321, P3m1,
P-3m1 and P-6m2 (not P312, P31m, P-31m and P-62m), and -42m has P-42m (not
P-4m2).
:::

:::{dropdown} A pair row and a one-dimensional row
E of 3 is a pair of complex-conjugate one-dimensional irreps, written as one
row (GM2GM3 in Bethe notation). As in `--parent`, the pair is one real
two-dimensional order parameter; its only isotropy subgroup is the kernel 1,
in three domains:

```bash
crystod-group --isotropy --pg 3 --irrep E
```

```
* Point group *
3

* Irrep *
E: order parameter dimension 2

* Order parameter directions and isotropy subgroups *
irrep            subgroup  order  index  in P3
E(a,b)           1         1      3      1 P1

Conventions and validation: ISOSUBGROUP (https://iso.byu.edu):
H. T. Stokes, S. van Orden and B. J. Campbell, "Tool for Generating
Isotropy Subgroups of Crystallographic Space Groups",
J. Appl. Cryst. 49, 1849-1853 (2016).
```

`--irrep GM2GM3` prints the same table; one member alone, `--irrep GM2`, is
refused as in the other point-group modes (section 02-13), without their
pointer to `--sg 143`, which `--isotropy` does not take. A real
two-dimensional row of a tetragonal group, E of -42m:

```bash
crystod-group --isotropy --pg -42m --irrep E
```

```
* Point group *
-42m

* Irrep *
E: order parameter dimension 2

* Order parameter directions and isotropy subgroups *
irrep            subgroup  order  index  in P-42m
E(0,a)           2         2      4      3 P2
E(a,a)           m         2      4      8 Cm
E(a,b)           1         1      8      1 P1

Conventions and validation: ISOSUBGROUP (https://iso.byu.edu):
H. T. Stokes, S. van Orden and B. J. Campbell, "Tool for Generating
Isotropy Subgroups of Crystallographic Space Groups",
J. Appl. Cryst. 49, 1849-1853 (2016).
```

A one-dimensional row has a single direction (a) and the subgroup of index 2
that is its kernel, here A2 of mm2:

```bash
crystod-group --isotropy --pg mm2 --irrep A2
```

```
* Point group *
mm2

* Irrep *
A2: order parameter dimension 1

* Order parameter directions and isotropy subgroups *
irrep            subgroup  order  index  in Pmm2
A2(a)            2         2      2      3 P2

Conventions and validation: ISOSUBGROUP (https://iso.byu.edu):
H. T. Stokes, S. van Orden and B. J. Campbell, "Tool for Generating
Isotropy Subgroups of Crystallographic Space Groups",
J. Appl. Cryst. 49, 1849-1853 (2016).
```

The identity row gives the whole group (index 1), e.g. A of 1:

```bash
crystod-group --isotropy --pg 1 --irrep A
```

```
* Point group *
1

* Irrep *
A: order parameter dimension 1

* Order parameter directions and isotropy subgroups *
irrep            subgroup  order  index  in P1
A(a)             1         1      1      1 P1

Conventions and validation: ISOSUBGROUP (https://iso.byu.edu):
H. T. Stokes, S. van Orden and B. J. Campbell, "Tool for Generating
Isotropy Subgroups of Crystallographic Space Groups",
J. Appl. Cryst. 49, 1849-1853 (2016).
```
:::

:::{dropdown} From Python (`crystod.group`)
`crystod.group.isotropy_subgroups(point_group, irrep)` with one of the 32
symbols returns the rows as dicts with the keys of the fivefold form
(`irrep`, `direction`, `subgroup`, `order`, `index`, `dimension`, the number
of free parameters) and two more, `space_group_number` and `space_group`:

```python
>>> from crystod import group
>>> group.isotropy_subgroups("m-3m", "T2g")[0]
{'irrep': 'T2g', 'direction': '(a,a,a)', 'subgroup': '-3m', 'order': 12, 'index': 4, 'dimension': 1, 'space_group_number': 166, 'space_group': 'R-3m'}
>>> [(r["subgroup"], r["index"], r["space_group"]) for r in group.isotropy_subgroups("m-3m", "T1u")]
[('4mm', 6, 'P4mm'), ('3m', 8, 'R3m'), ('mm2', 12, 'Amm2'), ('m', 24, 'Pm'), ('m', 24, 'Cm'), ('1', 48, 'P1')]
>>> [(r["direction"], r["subgroup"], r["space_group_number"]) for r in group.isotropy_subgroups("6/mmm", "E1u")]
[('(a,0)', 'mm2', 38), ('(0,a)', 'mm2', 38), ('(a,b)', 'm', 6)]
>>> try:
...     group.irrep_invariants("m-3m", "T2g")
... except ValueError as error:
...     print(f"ValueError: {error}")
...
ValueError: --isotropy --invariants is not yet supported for the point group m-3m; the space-group mode prints the same polynomials, --parent Pm-3m --irrep GM5+ --invariants.
```

A string of digits from 1 to 230 stays a space-group number, so `"1"`, `"2"`,
`"3"`, `"4"`, `"6"`, `"23"`, `"32"` and `"222"` are space groups here
(`isotropy_subgroups("32", "GM3")` reads GM3 of Pba2, No. 32, and returns
`IsotropySubgroup` objects); for these point groups call
`crystod.point_group_isotropy.isotropy_subgroups("32", "E")`, which takes the
32 symbols only as point groups. `order_parameter` with a point group raises
`ValueError: order_parameter is not used with a point group: every direction
is listed.`
:::

## 02-13. Bethe notation for point-group irreps (`--pg`)

*Example directory: `example/02-13_point_group_bethe_notation` (testsuite section 02-13)*

With `--pg`, an irrep of the 32 crystallographic point groups can be typed as
its ISO-IR Gamma label (`GM4+`, `GM1`, `GM3GM4`) instead of its Mulliken name
(`T1g`, `A`, `E`) in `--product`, `--jahn-teller` and `--multiplet`, so a
label printed at Gamma by the structure commands can be typed as it is. The
output names the irreps with their Mulliken names. The point groups that
are not crystallographic take their own labels in the same way
([Point groups](crystod-group-noncrystallographic.md#point-groups)).

:::{dropdown} Which labels: Bethe notation and the reference space group
With `--pg`, an irrep of the 32 crystallographic point groups can be typed as
its ISO-IR Gamma label (`GM4+`, `GM1`, `GM3GM4`) instead of its Mulliken name
(`T1g`, `A`, `E`), in every mode that takes irreps: `--product` (with
`--symmetric` and `--antisymmetric`), `--jahn-teller` and `--multiplet`. These
are the labels that `--sg`, `--parent`, `crystod-phonon`, `crystod-mag` and
`--correlate --supergroup-poscar` print at Gamma, so a label read there can be
given to the point-group modes without looking up its Mulliken name (for all
but a few space groups of mm2, -42m and -6m2, dropdown "Reference space
groups" below). The output
is that of the same command typed with Mulliken names: every result line names
the irreps with their Mulliken names.

By Bethe notation this page means Bethe's Gamma symbols written `GM` + number
(+ parity sign), with a leading `-` for the overbar of a double-valued irrep
(`-GM6+`) and a complex-conjugate pair written as one label (`GM3GM4`; in the
double-group table `-GM5/-GM6`). CrystOD does not take the numbers from a
point-group table: the single-valued labels have the numbering of ISO-IR at
Gamma of the **reference space group** of the point group, and the
double-valued labels are the names that `crystod --spinor` gives at Gamma of
the same space group (section 02-14). This numbering need not agree with the
numbering of other tables that use Gamma symbols. The reference space group is
the symmorphic space group with a primitive lattice whose point group has the
setting of `--table` (Pm-3m for m-3m, P4 for 4, P-42m for -42m). The character tables of the 32
groups are computed with spgrep; their class names, matrices and irrep names
follow phonopy's convention, and `--table` prints the Bethe notation in
brackets after the Mulliken name of every row (section 02-01-C).
:::

```{seealso}
**Theory:** [Character tables of the 32 crystallographic point groups in Bethe notation](theory-representations.md#character-tables-of-the-32-crystallographic-point-groups-in-bethe-notation) —
how the tables are computed with spgrep and named, why the Gamma irreps of the
reference space group are the irreps of the point group, and how a
complex-conjugate pair enters the tables.
```

| Input | Command | Output |
|---|---|---|
| a point-group irrep in Bethe notation | `crystod-group --product GM4+ GM4+ --pg m-3m` | terminal: the product with the Mulliken names, the output of `--product T1g T1g --pg m-3m` |
| Bethe notation and Mulliken names mixed | `crystod-group --product GM5+ T2g --pg m-3m --symmetric --antisymmetric` | terminal: the product of T2g with itself and its symmetric and antisymmetric parts |
| a complex-conjugate pair | `crystod-group --product GM3GM4 GM3GM4 --pg 4 --symmetric --antisymmetric` | terminal: the same for the real pair E of point group 4 |
| the bracket form printed by the structure commands | `crystod-group --product 'GM4- [T1u]' 'GM4- [T1u]' --pg m-3m` | terminal: the product of T1u with itself; the two parts of an argument must name the same irrep |
| a degenerate level | `crystod-group --jahn-teller GM3+ --pg m-3m` | terminal: the Jahn-Teller active modes of Eg |
| a configuration | `crystod-group --multiplet GM5+3 --pg m-3m --orbital d` | terminal: the terms of (t2g)^3 and their Coulomb energies |

```bash
crystod-group --product GM4+ GM4+ --pg m-3m
```

```
* Point group *
m-3m

* Direct product *
T1g*T1g

* Result *
 1(A1g) + 1(Eg) + 1(T1g) + 1(T2g)
```

How to read the output:

- `* Direct product *` and `* Result *` name the irreps with their Mulliken
  names: GM4+ of m-3m is T1g, and the output is that of
  `--product T1g T1g --pg m-3m`, line for line.
- Bethe notation and Mulliken names can be mixed in one command; the labels
  are case-sensitive.
- A refused or unknown label gets one `ERROR` sentence (dropdown "Refusals").

:::{dropdown} Details of the output
* `* Direct product *` and `* Result *` name the irreps with their Mulliken
  names. GM4+ of m-3m is T1g, and the output is that of
  `--product T1g T1g --pg m-3m`, line for line; no line says which kind of
  name was typed.
* The same product in the reference space group,
  `crystod-group --product GM4+ GM4+ --sg 221`, prints the labels:
  `GM4+ x GM4+ = GM1+ + GM3+ + GM4+ + GM5+`, which is A1g + Eg + T1g + T2g in
  the dictionary below.
* Bethe notation and Mulliken names can be mixed in one command, and three or more
  factors are accepted as before: `--product GM5+ GM5+ GM4- --point-group m-3m`
  prints the `T2g*T2g*T1u` of section 02-01-A.
* The labels are case-sensitive, as the Mulliken names are: `gm4+` is not a
  label.
* `--table --pg m-3m` prints every row with the Mulliken name and the Bethe
  notation in brackets (` T1g [GM4+]`, the dictionary below); every other block,
  as here, prints the Mulliken names alone.
* A single member of a complex-conjugate pair, a dimension suffix and a
  label of another k point are refused with one sentence each; so is a
  double-valued label in `--jahn-teller` and `--multiplet`, while `--product`
  takes the double-valued rows of `--table --spinor` (`-GM6+`, `E1/2g`) and
  answers a double-valued label that is not a row of the group (`-GM6` of
  m-3m) with the list of those rows (section 02-31); a wrong name gets the list of the Mulliken names and of
  the labels in Bethe notation (dropdown "Refusals" below).
:::

:::{dropdown} The Bethe notation of the 32 point groups

The dictionary of every point group, generated from
`crystod.point_group_tables` (`gm_labels`, `gm_reference`). A pair label such
as `GM3GM4` stands for a complex-conjugate pair, which the tables of these
groups list as one real irrep (next dropdown).

| point group | reference space group | Bethe notation = Mulliken name (in the row order of `--table`) |
|---|---|---|
| `1` | P1 (1) | GM1 = A |
| `-1` | P-1 (2) | GM1+ = Ag, GM1- = Au |
| `2` | P2 (3) | GM1 = A, GM2 = B |
| `m` | Pm (6) | GM1 = `A'`, GM2 = `A''` |
| `2/m` | P2/m (10) | GM1+ = Ag, GM2+ = Bg, GM1- = Au, GM2- = Bu |
| `222` | P222 (16) | GM1 = A, GM2 = B1, GM4 = B2, GM3 = B3 |
| `mm2` | Pmm2 (25) | GM1 = A1, GM2 = A2, GM4 = B1, GM3 = B2 |
| `mmm` | Pmmm (47) | GM1+ = Ag, GM2+ = B1g, GM4+ = B2g, GM3+ = B3g, GM1- = Au, GM2- = B1u, GM4- = B2u, GM3- = B3u |
| `4` | P4 (75) | GM1 = A, GM2 = B, GM3GM4 = E |
| `-4` | P-4 (81) | GM1 = A, GM2 = B, GM3GM4 = E |
| `4/m` | P4/m (83) | GM1+ = Ag, GM2+ = Bg, GM3+GM4+ = Eg, GM1- = Au, GM2- = Bu, GM3-GM4- = Eu |
| `422` | P422 (89) | GM1 = A1, GM3 = A2, GM2 = B1, GM4 = B2, GM5 = E |
| `4mm` | P4mm (99) | GM1 = A1, GM4 = A2, GM2 = B1, GM3 = B2, GM5 = E |
| `-42m` | P-42m (111) | GM1 = A1, GM4 = A2, GM2 = B1, GM3 = B2, GM5 = E |
| `4/mmm` | P4/mmm (123) | GM1+ = A1g, GM3+ = A2g, GM2+ = B1g, GM4+ = B2g, GM5+ = Eg, GM1- = A1u, GM3- = A2u, GM2- = B1u, GM4- = B2u, GM5- = Eu |
| `3` | P3 (143) | GM1 = A, GM2GM3 = E |
| `-3` | P-3 (147) | GM1+ = Ag, GM2+GM3+ = Eg, GM1- = Au, GM2-GM3- = Eu |
| `32` | P321 (150) | GM1 = A1, GM2 = A2, GM3 = E |
| `3m` | P3m1 (156) | GM1 = A1, GM2 = A2, GM3 = E |
| `-3m` | P-3m1 (164) | GM1+ = A1g, GM2+ = A2g, GM3+ = Eg, GM1- = A1u, GM2- = A2u, GM3- = Eu |
| `6` | P6 (168) | GM1 = A, GM2 = B, GM4GM6 = E1, GM3GM5 = E2 |
| `-6` | P-6 (174) | GM1 = `A'`, GM3GM5 = `E'`, GM2 = `A''`, GM4GM6 = `E''` |
| `6/m` | P6/m (175) | GM1+ = Ag, GM2+ = Bg, GM4+GM6+ = E1g, GM3+GM5+ = E2g, GM1- = Au, GM2- = Bu, GM4-GM6- = E1u, GM3-GM5- = E2u |
| `622` | P622 (177) | GM1 = A1, GM2 = A2, GM3 = B1, GM4 = B2, GM6 = E1, GM5 = E2 |
| `6mm` | P6mm (183) | GM1 = A1, GM2 = A2, GM4 = B1, GM3 = B2, GM6 = E1, GM5 = E2 |
| `-6m2` | P-6m2 (187) | GM1 = `A1'`, GM2 = `A2'`, GM5 = `E'`, GM4 = `A1''`, GM3 = `A2''`, GM6 = `E''` |
| `6/mmm` | P6/mmm (191) | GM1+ = A1g, GM2+ = A2g, GM3+ = B1g, GM4+ = B2g, GM6+ = E1g, GM5+ = E2g, GM1- = A1u, GM2- = A2u, GM3- = B1u, GM4- = B2u, GM6- = E1u, GM5- = E2u |
| `23` | P23 (195) | GM1 = A, GM2GM3 = E, GM4 = T |
| `m-3` | Pm-3 (200) | GM1+ = Ag, GM1- = Au, GM2+GM3+ = Eg, GM2-GM3- = Eu, GM4+ = Tg, GM4- = Tu |
| `432` | P432 (207) | GM1 = A1, GM2 = A2, GM3 = E, GM4 = T1, GM5 = T2 |
| `-43m` | P-43m (215) | GM1 = A1, GM2 = A2, GM3 = E, GM5 = T1, GM4 = T2 |
| `m-3m` | Pm-3m (221) | GM1+ = A1g, GM2+ = A2g, GM3+ = Eg, GM4+ = T1g, GM5+ = T2g, GM1- = A1u, GM2- = A2u, GM3- = Eu, GM4- = T1u, GM5- = T2u |

The numbers of the labels do not follow the Mulliken names: B2 is GM4 and B3
is GM3 in 222 and mmm; B1 is GM2 in 4mm, GM3 in 622 and GM4 in 6mm; and -43m
has GM4 = T2 and GM5 = T1, the other way round from 432 and m-3m (dropdown
"Reference space groups" below).
:::

:::{dropdown} Complex-conjugate pairs (`GM3GM4`)

The point groups 3, 4, 6, -3, -4, -6, 4/m, 6/m, 23 and m-3 have
one-dimensional irreps with complex characters. Their tables list each pair of
complex-conjugate irreps as one real irrep of dimension 2 (E of 4, Eg of m-3),
the physically irreducible sum D + D* (section 02-02-A). In Bethe notation it is
the pair label in natural order, as `--parent` and `crystod-mag` print it:
`GM3GM4` = E of 4 and -4, `GM2+GM3+` = Eg of -3 and m-3.

```bash
crystod-group --product GM3GM4 GM3GM4 --pg 4 --symmetric --antisymmetric
```

```
* Point group *
4

* Direct product *
E*E

* Result *
 2(A) + 2(B)

* Symmetric square *
[E x E] = A + 2B
dimension: 3 = 1 + 2x1

* Antisymmetric square *
{E x E} = A
dimension: 1 = 1
```

This is the output of `--product E E --pg 4 --symmetric --antisymmetric`.
The product is that of the pair GM3 + GM4 with itself: in the reference space
group P4 the members multiply as `GM3 x GM3 = GM2` and `GM3 x GM4 = GM1`
(`crystod-group --product GM3 GM3 --sg 75` and `--product GM3 GM4 --sg 75`),
so (GM3 + GM4) x (GM3 + GM4) = 2 GM1 + 2 GM2 = 2A + 2B.

A single member has no row in the point-group table and is refused with the
pair to type instead; the complex irreps themselves are available with `--sg`:

```bash
crystod-group --product GM3 GM3 --pg 4
```

```
ERROR: "GM3" is one member of the complex-conjugate pair GM3GM4 = E of 4; type GM3GM4 or E, or use --sg 75 for the complex irreps.
```

The reversed order is refused as well (`--product GM4GM3 GM3GM4 --pg 4`):

```
ERROR: "GM4GM3" is the complex-conjugate pair GM3GM4 = E of 4 in reversed order; type GM3GM4 or E.
```
:::

:::{dropdown} Refusals

Every refusal is one `ERROR` line on stderr with exit status 1, printed before
any block. A dimension suffix, as `--table --sg`, `crystod-mag` and `--axial`
print it (`--product 'GM4-(3)' T1u --pg m-3m`):

```
ERROR: "GM4-(3)" is not in irreps of m-3m: type the label without the dimension (3), as GM4-.
```

A double-valued label in a mode that takes single-valued irreps only
(`--jahn-teller -GM6 --pg m-3m`, also `--multiplet`; the double-group table is
printed by `--table --spinor`, section 02-14, and `--product` multiplies its
rows, section 02-31):

```
ERROR: "-GM6" is a double-valued label; the point-group modes take single-valued irreps only.
```

A label of another k point (`--product R4+ T1u --pg m-3m`):

```
ERROR: "R4+" is the label of an irrep at another k point; in Bethe notation the irreps of a point group are written GM1, GM2, ... (use --sg for space-group irreps).
```

Any other unknown name (`--product Foo T1u --pg m-3m`, and the same for
`--jahn-teller`) gets the list of the Mulliken names, and a third line with the
labels in Bethe notation in the same order:

```
ERROR: "Foo" is not in irreps of m-3m.
Choose from: A1g, A2g, Eg, T1g, T2g, A1u, A2u, Eu, T1u, T2u
(or in Bethe notation: GM1+, GM2+, GM3+, GM4+, GM5+, GM1-, GM2-, GM3-, GM4-, GM5-)
```

`--multiplet` keeps its own first line (`--multiplet 'Foo^2' --pg m-3m`):

```
ERROR: 'Foo' is not an irrep of this point group.
Choose from: A1g, A2g, Eg, T1g, T2g, A1u, A2u, Eu, T1u, T2u
(or in Bethe notation: GM1+, GM2+, GM3+, GM4+, GM5+, GM1-, GM2-, GM3-, GM4-, GM5-)
```

The functions of `crystod.group` raise `ValueError` with the same sentences,
without `ERROR: ` and in one line (`shell_terms` and `compute_term_energies`
keep their `KeyError`; Python dropdown below).

In the 32 groups a name of the form of a label of another k point (`R4+`,
`X1`, `M1`, also `Q1`), a dimension suffix, and a single member or the
reversed order of a complex-conjugate pair (`--product GM2 A --pg 3`,
`GM3GM2`) get their one sentence. A double-valued label gets the sentence
above in `--jahn-teller` and `--multiplet` (also `--multiplet -GM6^1`).
`--product` reads the double-valued rows (section 02-31); a double-valued
label that is not a row of the group gets the list of these rows
(`--product -GM6 A1g --pg m-3m`):

```
ERROR: "-GM6" is not a double-valued irrep of m-3m.
Double-valued irreps: E1/2g, E5/2g, G3/2g, E1/2u, E5/2u, G3/2u
(or in Bethe notation: -GM6+, -GM7+, -GM8+, -GM6-, -GM7-, -GM8-)
```

Every other unknown name gets the three lines of an unknown name above, the
last one with the labels in Bethe notation.
:::

:::{dropdown} The bracket form (`GM4- [T1u]`)

`crystod-phonon --irreps`, `--vibration` and `--correlate --supergroup-poscar`
print a Gamma irrep as `GM4- [T1u]`. Given as one argument (quoted), this form
is read as one irrep when its two parts name the same irrep; either part may be
a label in Bethe notation or a Mulliken name, and the blank before `[` may be
left out (`'GM4-[T1u]'`):

```bash
crystod-group --product 'GM4- [T1u]' 'GM4- [T1u]' --pg m-3m
```

```
* Point group *
m-3m

* Direct product *
T1u*T1u

* Result *
 1(A1g) + 1(Eg) + 1(T1g) + 1(T2g)
```

Parts that name different irreps are refused (`--product 'GM4- [T2u]' --pg m-3m`):

```
ERROR: the two parts of "GM4- [T2u]" name different irreps of m-3m (GM4- = T1u and T2u).
```

An argument is otherwise split at blanks into several irreps, as before
(`'T2g T2g'` is two irreps); a bracketed part belongs to the label written
before it. The same rule holds for the icosahedral groups, which split the
bracket form at the blank until now: `--product 'GM2- [T1u]' --pg m-3-5` was
read as T1u x T1u and `'GM2- [T2u]'` as T1u x T2u. Now
`--product 'GM2- [T1u]' 'GM2- [T1u]' --pg m-3-5` gives

```
* Point group *
m-3-5

* Direct product *
T1u*T1u

* Result *
 1(Ag) + 1(T1g) + 1(Hg)
```

and `--product 'GM2- [T2u]' --pg m-3-5` is refused:

```
ERROR: the two parts of "GM2- [T2u]" name different irreps of m-3-5 (GM2- = T1u and T2u).
```

`--multiplet` takes no bracket form.
:::

:::{dropdown} Jahn-Teller modes and multiplets

`--jahn-teller` takes one or two irreps in Bethe notation:

```bash
crystod-group --jahn-teller GM3+ --pg m-3m
```

```
* Point group *
m-3m

* Jahn-Teller active modes *
[Eg x Eg] = A1g + Eg
JT-active: Eg
  (linear vibronic coupling allowed by symmetry; the Jahn-Teller theorem)
```

`--jahn-teller GM3+ GM5+ --pg m-3m` gives the pseudo-Jahn-Teller coupling of
`Eg x T2g` (section 02-02-B). The shell tokens of `--multiplet` take the Bethe
notation in every form of a Mulliken name: `GM5+3`, `GM5+^3`, `(GM5+)^3`, a bare
`GM5+` for one electron, and a pair label such as `GM3GM4^1` or `GM3GM42`
(point group 4), and in no other form: `(GM5+)2` and a token with a blank are
refused, as `(T2g)2` and `' T2g'` are. A token is read as a Mulliken name first,
as before, and in Bethe notation only when that fails. `--multiplet GM5+2 GM3+1 --pg m-3m` is
`--multiplet T2g2 Eg1 --pg m-3m` of section 02-18, and with `--orbital`:

```bash
crystod-group --multiplet GM5+3 --pg m-3m --orbital d
```

```
...
* Configuration *
(T2g)^3

* Term Symbols *
(T2g)^3 = ^4A2g + ^2Eg + ^2T1g + ^2T2g
check: 20 states = C(6,3) = 20

* Multiplet Energies (Racah parameters A, B, C; Coulomb part only) *
^4A2g: 3A - 15B
^2Eg : 3A - 6B + 3C
^2T1g: 3A - 6B + 3C
^2T2g: 3A + 5C
(the one-electron / crystal-field part is an additive constant within the configuration)

* Ground-state Term Symbol (within this configuration) *
^4A2g   (lowest for any B > 0, C > 0)
```

(the blocks before `* Configuration *` are those of the Mulliken input, and the
whole output is that of `--multiplet T2g3 --pg m-3m --orbital d`).
:::

:::{dropdown} Reference space groups, settings and the -43m trap

The reference space group of a point group is the symmorphic group with a
primitive lattice in the setting of `--table`: Pmm2 (25) for mm2, P-42m (111)
for -42m, P321 (150) for 32, P3m1 (156) for 3m, P-3m1 (164) for -3m and P-6m2
(187) for -6m2 (the table of the first dropdown). In 211 of the 230 space
groups the Gamma labels name the same irreps as in the reference space group of
their point group (checked for all 230 with the ISO-IR labeller of CrystOD, in
the conventional standard setting), and so do they in P31m, P31c, P-31m and
P-31c (157, 159, 162, 163), which have 3m and -3m in the other orientation,
and in P312, P3_112 and P3_212 (149, 151, 153), which are compared by their
characters on the classes (below): 218 of the 230 space groups agree.
The 12 exceptions belong to mm2, -42m and -6m2. The four A-centred groups of
mm2 (Amm2, Aem2, Ama2 and Aea2, 38 to 41) number the two B irreps of Pmm2 the
other way round (the column `2_001` is the twofold axis, `m_100` and `m_010`
the two mirrors):

```bash
crystod-group --table --sg 25 --kpoint 0 0 0
```

```
...
table:
              irrep  1  2_001  m_100  m_010
irrep_1(1) = GM1(1)  1      1      1      1
irrep_2(1) = GM2(1)  1      1     -1     -1
irrep_3(1) = GM4(1)  1     -1     -1      1
irrep_4(1) = GM3(1)  1     -1      1     -1
```

```bash
crystod-group --table --sg 38 --kpoint 0 0 0
```

```
...
table:
              irrep  1  2_001  m_100  m_010
irrep_1(1) = GM1(1)  1      1      1      1
irrep_2(1) = GM2(1)  1      1     -1     -1
irrep_3(1) = GM3(1)  1     -1     -1      1
irrep_4(1) = GM4(1)  1     -1      1     -1
```

The -42m groups P-4m2 to I-4c2 (115 to 120) have the point group in the other
orientation (the second setting of `--correlate`) and assign GM2, GM3 and GM4
to other irreps. The -6m2 groups P-62m and P-62c (189, 190), also in the other
orientation, swap GM2 and GM4 (GM2 = `A1''` and GM4 = `A2'`, against GM2 =
`A2'` and GM4 = `A1''` in P-6m2), while GM3 is `A2''` in both. P312, P3_112
and P3_212 have the twofold axes of 32 in directions that the table of 32 does
not use, so their rotations are not the stored matrices; their characters on
the classes E, C3 and `C2'` give GM1 = A1, GM2 = A2 and GM3 = E, the labels of
P321. `--pg` always reads the labels of the reference space group; a label read
off one of the 12 exceptions is translated through its characters
(`crystod-group --table --sg N --kpoint 0 0 0` against
`crystod-group --table --pg PG`), not typed with `--pg`.

The numbers also differ between point groups. In -43m GM4 is T2 and GM5 is
T1, while GM4 is T1 in 432 and GM4+ is T1g in m-3m:

```bash
crystod-group --product GM4 GM4 --pg -43m
```

```
* Point group *
-43m

* Direct product *
T2*T2

* Result *
 1(A1) + 1(E) + 1(T1) + 1(T2)
```

`--product GM4 GM4 --pg 432` prints `T1*T1` in `* Direct product *`. The two
squares happen to have the same decomposition, but the label names T2 in one
group and T1 in the other; the `* Direct product *` line shows which irrep a
label was read as.
:::

:::{dropdown} From Python (`crystod.group`)

**Python API.** The functions of `crystod.group` that take an irrep name of a
point group accept the Bethe notation (the pair labels included) and the bracket form, and
return Mulliken names: `direct_product_character`, `symmetric_square`,
`antisymmetric_square`, `jahn_teller_modes`, and `parse_config`,
`shell_terms` and `compute_term_energies` (its shells) of the multiplets. A
refusal raises `ValueError` with the sentence of the command line, except in
`shell_terms` and `compute_term_energies`, which raise `KeyError` for any name
they cannot read, the refused labels included (`GM3` of 4 gives
`KeyError: 'GM3'`), as they did for an unknown name before. The dictionary is
`crystod.point_group_tables.gm_labels(symbol)` (the pairs in the row order of
the table) with `gm_reference(symbol)`, and `group.icosahedral_irreps`, which
gives the Bethe notation of the icosahedral groups, accepts the 32 groups too (a
complex-conjugate pair is one row of dimension 2):

```python
>>> from crystod import group, point_group_tables
>>> point_group_tables.gm_reference("m-3m")
(221, 'Pm-3m')
>>> point_group_tables.gm_labels("4")
(('GM1', 'A'), ('GM2', 'B'), ('GM3GM4', 'E'))
>>> group.icosahedral_irreps("4")
[('A', 'GM1', 1), ('B', 'GM2', 1), ('E', 'GM3GM4', 2)]
>>> ct = group.get_character_table("m-3m")
>>> group.symmetric_square(ct, "m-3m", "GM5+") == group.symmetric_square(ct, "m-3m", "T2g")
True
>>> group.jahn_teller_modes("m-3m", "GM3+").active
{'Eg': 1}
>>> group.jahn_teller_modes("m-3m", "GM4- [T1u]").irreps
('T1u',)
>>> try:
...     group.jahn_teller_modes("4", "GM3")
... except ValueError as error:
...     print(error)
...
"GM3" is one member of the complex-conjugate pair GM3GM4 = E of 4; type GM3GM4 or E, or use --sg 75 for the complex irreps.
```

For an unknown symbol `icosahedral_irreps` raises `ValueError` with the list of
`--table` (`"Oh" is not in the point groups. Choose from: ..., 235, m-3-5, 5, -5, 52, 5m, -5m, -10, -10m2, 10, 10/m, 1022, 10mm, 10/mmm, 8, -8, 8/m, 822, 8mm, -82m, 8/mmm, 12, -12, 12/m, 1222, 12mm, -122m, 12/mmm`),
followed, on the same line after `. `, by the six lines of the command line that name the axial
point groups of sections 02-27 and 02-29 and the point groups of linear molecules of section
02-34, joined into one line (`Also the axial point groups with a principal axis of order 7, 9,
11 and 13 to 18 ... With --table also the point groups of linear
molecules: C*v (C_infv, Cinfv) and D*h (D_infh, Dinfh).`).
:::

## 02-14. Double-group tables of the point groups (`--table --spinor`)

*Example directory: `example/02-14_point_group_double_tables` (testsuite section 02-14)*

With `--spinor`, `--table --point-group` prints after the character table of a
point group the character table of its **double group**: the double-valued
(spinor) irreps, to which the states of one electron with spin-orbit coupling,
or of any odd number of electrons, belong. It works for every point group of [Point groups](crystod-group-noncrystallographic.md#point-groups)
except those of linear molecules.

:::{dropdown} The blocks, the engines and the related commands
The blocks `* Point group *` and
`* Character Table *` are those of `--table` without `--spinor`, line for line, and
one block, `* Double-group Character Table *`, follows. The double-valued
characters of the 32 groups are computed with spgrep when the command runs
(those of the icosahedral, pentagonal, octagonal, decagonal and dodecagonal point groups by
CrystOD's exact engines);
CrystOD chooses the columns, writes a pair of complex-conjugate irreps as one
row and names the rows. `--ligand-field ORB --point-group PG --spinor` writes
the levels of an orbital shell in these rows, by their names
([section 02-17](#02-17-ligand-field-splitting---ligand-field)). For the little group
of a k point of a space group, `--table --sg SG --kpoint K --spinor` prints
the double-valued characters operation by operation
([section 02-32](#02-32-double-group-character-tables-of-the-little-group---table---sg---kpoint---spinor)),
and `--correlate --pg G --subgroup H --spinor` restricts the rows of these
tables to a subgroup ([section 02-33](#02-33-compatibility-relations-of-double-valued-irreps---correlate---correlate-kpath---spinor)).
:::

```{seealso}
**Theory:** [Double-group character tables of the point groups](theory-representations.md#double-group-character-tables-of-the-point-groups-crystod-group---table---spinor) —
the SU(2) lift of an operation, when X and -X are one column, the rows of the
complex-conjugate pairs, the naming rule with the characters of the spin-j
representations, and what time reversal adds.
```

| Input | Command | Output |
|---|---|---|
| a point group | `crystod-group --table --point-group m-3m --spinor` | terminal: the character table and the double-group table (16 columns, printed in two parts) |
| a point group with a small table | `crystod-group --table --point-group 4 --spinor` | terminal: the same, the double-group table in one part (rows E1/2 and E3/2) |
| the same from Python | `group.double_group_table("m-3m")` | the columns with their sizes and the rows (dropdown "From Python") |

```bash
crystod-group --table --point-group m-3m --spinor
```

```
* Point group *
m-3m

* Character Table *
irrep        E(1)  C3(8)  C2(6)  C4(6)  C4^2(3)  i(1)  S4(6)  S6(8)  sgh(3)  sgd(6)
 A1g [GM1+]     1      1      1      1        1     1      1      1       1       1
 A2g [GM2+]     1      1     -1     -1        1     1     -1      1       1      -1
 Eg  [GM3+]     2     -1      0      0        2     2      0     -1       2       0
 T1g [GM4+]     3      0     -1      1       -1     3      1      0      -1      -1
 T2g [GM5+]     3      0      1     -1       -1     3     -1      0      -1       1
 A1u [GM1-]     1      1      1      1        1    -1     -1     -1      -1      -1
 A2u [GM2-]     1      1     -1     -1        1    -1      1     -1      -1       1
 Eu  [GM3-]     2     -1      0      0        2    -2      0      1      -2       0
 T1u [GM4-]     3      0     -1      1       -1    -3     -1      0       1       1
 T2u [GM5-]     3      0      1     -1       -1    -3      1      0       1      -1

* Double-group Character Table *
proper classes:
irrep           E(1)  -E(1)  C3(8)  -C3(8)  C2(12)     C4(6)    -C4(6)  C4^2(6)
 E1/2g [-GM6+]     2     -2      1      -1       0   sqrt(2)  -sqrt(2)        0
 E5/2g [-GM7+]     2     -2      1      -1       0  -sqrt(2)   sqrt(2)        0
 G3/2g [-GM8+]     4     -4     -1       1       0         0         0        0
 E1/2u [-GM6-]     2     -2      1      -1       0   sqrt(2)  -sqrt(2)        0
 E5/2u [-GM7-]     2     -2      1      -1       0  -sqrt(2)   sqrt(2)        0
 G3/2u [-GM8-]     4     -4     -1       1       0         0         0        0
improper classes:
irrep           i(1)  -i(1)     S4(6)    -S4(6)  S6(8)  -S6(8)  sgh(6)  sgd(12)
 E1/2g [-GM6+]     2     -2   sqrt(2)  -sqrt(2)      1      -1       0        0
 E5/2g [-GM7+]     2     -2  -sqrt(2)   sqrt(2)      1      -1       0        0
 G3/2g [-GM8+]     4     -4         0         0     -1       1       0        0
 E1/2u [-GM6-]    -2      2  -sqrt(2)   sqrt(2)     -1       1       0        0
 E5/2u [-GM7-]    -2      2   sqrt(2)  -sqrt(2)     -1       1       0        0
 G3/2u [-GM8-]    -4      4         0         0      1      -1       0        0
```

How to read the output:

- `* Character Table *` is that of `--table` without `--spinor`, line for
  line; `* Double-group Character Table *` follows.
- **Columns.** A class X gives `X(n)` and `-X(n)` (-X is X followed by a
  rotation by 2 pi); a twofold rotation or a mirror gives one column of twice
  the size, in which every row is 0.
- **Rows.** A row changes sign from X to -X; a row may be a pair of
  complex-conjugate irreps written as one row.
- **Names.** `<letter><j><parity>`: A, E, G for the dimension 1, 2, 4, and j
  the smallest spin whose D(j) contains the row; the Bethe notation follows.
- A wide table is printed in two parts (`proper classes:`, `improper
  classes:`). Time reversal is not applied.

:::{dropdown} Details of the output
* **Columns.** Every operation g of the point group has two images in the
  double group, the two SU(2) matrices +U and -U of its rotation (for an
  improper operation, of its proper part: the inversion does not act on the
  spin). `X` is the one on which the spin 1/2 has the character
  2 cos(theta/2) for the rotation angle theta, positive for theta < pi and 0
  at theta = pi, and `-X` is X followed by a
  rotation by 2 pi. A class X of `* Character Table *` gives two columns `X(n)`
  and `-X(n)` when theta = 0 (E, i) or 0 < theta < pi (C3, C4, S4, S6 in
  m-3m), and one column of twice the size when theta = pi (the twofold
  rotations and the mirrors: `C2(12)`, `C4^2(6)`, `sgh(6)`, `sgd(12)`). Every
  row is 0 in such a column. The columns are in the class order of the table
  above.
* **Rows.** A double-valued row changes sign from X to -X; `-E` gives
  chi(-E) = -chi(E) = -dimension. Each row is a double-valued irrep with a real
  character, or a pair of complex-conjugate irreps written as one row (the sum
  of the two), as the single-valued tables write E of point group 4. m-3m has
  no such pair; the groups that have them are in the first dropdown. The
  letter of a pair row gives the dimension of the row, twice that of each
  member: G3/2 of 23 and m-3 is two complex-conjugate two-dimensional irreps,
  not a four-dimensional one (time reversal joins them into one level).
* **Labels.** After the name, the Bethe notation in brackets: the label that
  `crystod --spinor` and `--correlate-double-group` give the row at Gamma of
  the reference space group (`E1/2g [-GM6+]` of Pm-3m), both labels joined by
  `/` for a complex-conjugate pair (`E1/2 [-GM5/-GM6]` of 4; dropdown "The
  rows and the labels of `crystod --spinor` at Gamma"). The rows of
  `* Character Table *` carry the single-valued labels of section 02-13; the
  other blocks of the point-group modes print the Mulliken names alone.
* **Names.** `<letter><j><parity>`. The letter gives the dimension, chi(E):
  A = 1, E = 2, G = 4. j is the smallest spin j = 1/2, 3/2, 5/2, ... whose
  representation D(j) contains the row, D(j) having the character
  sin((j + 1/2) theta) / sin(theta/2) on X (and 2j + 1 on E). g and u give
  the parity when the group has the inversion: a u row has the opposite sign
  of its g row on the improper columns. E1/2g is D(1/2) itself, G3/2g is
  D(3/2), and D(5/2) = E5/2g + G3/2g, so E5/2g appears first at j = 5/2. The
  g rows come first, then the u rows, each block by dimension and then j.
  Because the inversion acts on the spin as the identity, E1/2 of -4, -42m,
  -6, -6m2 and -43m is the restriction of E1/2g of 4/m, 4/mmm, 6/m, 6/mmm and
  m-3m (theory section).
* **Entries.** The characters are exact: integers, `sqrt(2)` and `-sqrt(2)`
  (fourfold axes; 2 cos(pi/4) = sqrt(2) at C4) and `sqrt(3)`, `-sqrt(3)`
  (sixfold axes), never decimals.
* **Two parts.** A table with a line longer than 100 columns is printed as two
  tables, the proper classes under `proper classes:` and the improper ones
  under `improper classes:`, each with all rows, as for m-3-5. Of the 32
  groups this happens for 4/m, 4/mmm, 6/m, 6/mmm and m-3m; the others are
  printed as one table.
* **Time reversal** is not applied: the table is that of the double group
  alone, and a row is not a Kramers doublet by itself in every group
  (dropdown "Time reversal and Kramers degeneracy").
:::

:::{dropdown} The rows of the 32 point groups

Every one of the 32 groups, with its number of double-group columns, its
double-valued rows in the printed order, the rows that are a pair of
complex-conjugate irreps, and whether the table is printed in one part or two
(generated with `crystod.group.double_group_table` and
`double_group_table_text`):

| point group | columns | rows (printed order) | complex-conjugate pairs | printed in |
|---|---|---|---|---|
| `1` | 2 | A1/2 | (none) | one part |
| `-1` | 4 | A1/2g, A1/2u | (none) | one part |
| `2` | 3 | E1/2 | E1/2 | one part |
| `m` | 3 | E1/2 | E1/2 | one part |
| `2/m` | 6 | E1/2g, E1/2u | E1/2g, E1/2u | one part |
| `222` | 5 | E1/2 | (none) | one part |
| `mm2` | 5 | E1/2 | (none) | one part |
| `mmm` | 10 | E1/2g, E1/2u | (none) | one part |
| `4` | 5 | E1/2, E3/2 | E1/2, E3/2 | one part |
| `-4` | 5 | E1/2, E3/2 | E1/2, E3/2 | one part |
| `4/m` | 10 | E1/2g, E3/2g, E1/2u, E3/2u | E1/2g, E3/2g, E1/2u, E3/2u | two parts |
| `422` | 7 | E1/2, E3/2 | (none) | one part |
| `4mm` | 7 | E1/2, E3/2 | (none) | one part |
| `-42m` | 7 | E1/2, E3/2 | (none) | one part |
| `4/mmm` | 14 | E1/2g, E3/2g, E1/2u, E3/2u | (none) | two parts |
| `3` | 4 | A3/2, E1/2 | E1/2 | one part |
| `-3` | 8 | A3/2g, E1/2g, A3/2u, E1/2u | E1/2g, E1/2u | one part |
| `32` | 5 | E1/2, E3/2 | E3/2 | one part |
| `3m` | 5 | E1/2, E3/2 | E3/2 | one part |
| `-3m` | 10 | E1/2g, E3/2g, E1/2u, E3/2u | E3/2g, E3/2u | one part |
| `6` | 7 | E1/2, E3/2, E5/2 | E1/2, E3/2, E5/2 | one part |
| `-6` | 7 | E1/2, E3/2, E5/2 | E1/2, E3/2, E5/2 | one part |
| `6/m` | 14 | E1/2g, E3/2g, E5/2g, E1/2u, E3/2u, E5/2u | E1/2g, E3/2g, E5/2g, E1/2u, E3/2u, E5/2u | two parts |
| `622` | 9 | E1/2, E3/2, E5/2 | (none) | one part |
| `6mm` | 9 | E1/2, E3/2, E5/2 | (none) | one part |
| `-6m2` | 9 | E1/2, E3/2, E5/2 | (none) | one part |
| `6/mmm` | 18 | E1/2g, E3/2g, E5/2g, E1/2u, E3/2u, E5/2u | (none) | two parts |
| `23` | 5 | E1/2, G3/2 | G3/2 | one part |
| `m-3` | 10 | E1/2g, G3/2g, E1/2u, G3/2u | G3/2g, G3/2u | one part |
| `432` | 8 | E1/2, E5/2, G3/2 | (none) | one part |
| `-43m` | 8 | E1/2, E5/2, G3/2 | (none) | one part |
| `m-3m` | 16 | E1/2g, E5/2g, G3/2g, E1/2u, E5/2u, G3/2u | (none) | two parts |
| `235` | 9 | E1/2, E7/2, G3/2, I5/2 | (none) | one part |
| `m-3-5` | 18 | E1/2g, E7/2g, G3/2g, I5/2g, E1/2u, E7/2u, G3/2u, I5/2u | (none) | two parts |

The number of columns equals the number of single-valued rows plus the number
of double-valued rows: the two tables together are square (m-3m: 10 + 6 = 16).
The cyclic groups give the smallest tables:

```bash
crystod-group --table --point-group 4 --spinor
```

```
...
* Double-group Character Table *
irrep              E(1)  -E(1)     C4(2)    -C4(2)  C2(2)
 E1/2 [-GM5/-GM6]     2     -2   sqrt(2)  -sqrt(2)      0
 E3/2 [-GM7/-GM8]     2     -2  -sqrt(2)   sqrt(2)      0
```

```bash
crystod-group --table --point-group 3 --spinor
```

```
...
* Double-group Character Table *
irrep              E(1)  -E(1)  C3(2)  -C3(2)
 A3/2 [-GM6]          1     -1     -1       1
 E1/2 [-GM4/-GM5]     2     -2      1      -1
```

```bash
crystod-group --table --point-group 6 --spinor
```

```
...
* Double-group Character Table *
irrep                E(1)  -E(1)     C6(2)    -C6(2)  C3(2)  -C3(2)  C2(2)
 E1/2 [-GM7/-GM8]       2     -2   sqrt(3)  -sqrt(3)      1      -1      0
 E3/2 [-GM11/-GM12]     2     -2         0         0     -2       2      0
 E5/2 [-GM9/-GM10]      2     -2  -sqrt(3)   sqrt(3)      1      -1      0
```

(`...` stands for the blocks `* Point group *` and `* Character Table *`.) In
point group 4 each row is the pair of the one-dimensional irreps with
chi(C4) = exp(-i pi/4), exp(+i pi/4) (E1/2: 2 cos(pi/4) = sqrt(2)) and
exp(-3i pi/4), exp(+3i pi/4) (E3/2: -sqrt(2)); in point group 3, A3/2 is a
real one-dimensional irrep (chi(C3) = -1) and E1/2 a pair. In 32 and 3m the
pair is E3/2 (dimension 2 as a row), not E1/2:

```bash
crystod-group --table --point-group 32 --spinor
```

```
...
* Double-group Character Table *
irrep              E(1)  -E(1)  C3(2)  -C3(2)  C2'(6)
 E1/2 [-GM6]          2     -2      1      -1       0
 E3/2 [-GM4/-GM5]     2     -2     -2       2       0
```

The twofold axes `C2'` of 32 form one column of size 6 (3 axes, two lifts
each).
:::

:::{dropdown} Two parts (`proper classes:`, `improper classes:`)

The rule is the width of the table: the table is printed in one part when its
longest line has at most 100 columns, and otherwise in the two parts of the
proper and the improper columns, each part in the class order of the table and
with all rows. 4/mmm (14 columns), 6/m (14), 6/mmm (18) and m-3m (16) are
printed in two parts, and so is 4/m (10 columns), whose pair labels
(`-GM5+/-GM6+`) would make one part 101 columns wide; mmm, -3m and m-3
(10 columns each) fit in one. In
the second part the g rows repeat their values of the first part on the
corresponding classes (`S4` is i times a fourfold rotation, `S6` i times a
threefold one, `sgh` i times C2), and the u rows have the opposite sign:

```bash
crystod-group --table --point-group 6/mmm --spinor
```

```
...
* Double-group Character Table *
proper classes:
irrep           E(1)  -E(1)     C6(2)    -C6(2)  C3(2)  -C3(2)  C2(2)  C2'(6)  C2''(6)
 E1/2g [-GM7+]     2     -2   sqrt(3)  -sqrt(3)      1      -1      0       0        0
 E3/2g [-GM9+]     2     -2         0         0     -2       2      0       0        0
 E5/2g [-GM8+]     2     -2  -sqrt(3)   sqrt(3)      1      -1      0       0        0
 E1/2u [-GM7-]     2     -2   sqrt(3)  -sqrt(3)      1      -1      0       0        0
 E3/2u [-GM9-]     2     -2         0         0     -2       2      0       0        0
 E5/2u [-GM8-]     2     -2  -sqrt(3)   sqrt(3)      1      -1      0       0        0
improper classes:
irrep           i(1)  -i(1)     S3(2)    -S3(2)  S6(2)  -S6(2)  sgh(2)  sgd(6)  sgv(6)
 E1/2g [-GM7+]     2     -2   sqrt(3)  -sqrt(3)      1      -1       0       0       0
 E3/2g [-GM9+]     2     -2         0         0     -2       2       0       0       0
 E5/2g [-GM8+]     2     -2  -sqrt(3)   sqrt(3)      1      -1       0       0       0
 E1/2u [-GM7-]    -2      2  -sqrt(3)   sqrt(3)     -1       1       0       0       0
 E3/2u [-GM9-]    -2      2         0         0      2      -2       0       0       0
 E5/2u [-GM8-]    -2      2   sqrt(3)  -sqrt(3)     -1       1       0       0       0
```

mmm in one part, with the inversion `i` and its lift `-i` in the middle:

```bash
crystod-group --table --point-group mmm --spinor
```

```
...
* Double-group Character Table *
irrep           E(1)  -E(1)  C2(2)  C2x(2)  C2y(2)  i(1)  -i(1)  sgxy(2)  sgxz(2)  sgyz(2)
 E1/2g [-GM5+]     2     -2      0       0       0     2     -2        0        0        0
 E1/2u [-GM5-]     2     -2      0       0       0    -2      2        0        0        0
```
:::

:::{dropdown} Time reversal and Kramers degeneracy

The table is that of the double group alone. Time reversal, which squares to
-1 for an odd number of electrons, adds a degeneracy that depends on the
Frobenius-Schur indicator of each irrep (Herring's test; formulas in the
theory section):

| kind of row | rows | level with time reversal |
|---|---|---|
| real one-dimensional irrep | A1/2 (1), A1/2g and A1/2u (-1), A3/2 (3), A3/2g and A3/2u (-3) | the irrep twice: a twofold level |
| pair of complex-conjugate irreps | the rows of the column "complex-conjugate pairs" of the first dropdown (E1/2 of 2, both rows of 4, G3/2 of 23, ...) | the two members together: the row |
| pseudoreal irrep | all other rows (E1/2 of 222, all rows of 422, 432, m-3m, ...) | the irrep itself, already twofold or fourfold |

So with time reversal every level of an odd number of electrons is at least
twofold (Kramers' theorem), and its dimension is that of the row, except for
A1/2 and A3/2, whose levels are twofold. The classification was computed from
the double-valued irreps of the reference space groups at Gamma (their
indicators are 1, 0 and -1 exactly as in the table). In a magnetically ordered
crystal time reversal alone is not a symmetry, and this doubling need not
hold.
:::

:::{dropdown} The rows and the labels of `crystod --spinor` at Gamma

`crystod --spinor`, `--extract-irrep`, `--correlate --spinor` and
`--correlate-double-group` name the double-valued irreps of a space group with
labels such as `-GM8+` (the overbar as a leading `-`, the index after the
single-valued ones, `+`/`-` for the parity;
[Double-valued irreps](theory-representations.md#double-valued-irreps-and-their-names-crystod---spinor)).
At Gamma these are the double-valued irreps of the point group. In the
reference space group of each point group (the space group of the Bethe notation
of section 02-13), the rows of this section are:

| point group | reference space group | row = label(s) at Gamma |
|---|---|---|
| `1` | P1 (1) | A1/2 = -GM2 |
| `-1` | P-1 (2) | A1/2g = -GM2+, A1/2u = -GM2- |
| `2` | P2 (3) | E1/2 = -GM3 + -GM4 |
| `m` | Pm (6) | E1/2 = -GM3 + -GM4 |
| `2/m` | P2/m (10) | E1/2g = -GM3+ + -GM4+, E1/2u = -GM3- + -GM4- |
| `222` | P222 (16) | E1/2 = -GM5 |
| `mm2` | Pmm2 (25) | E1/2 = -GM5 |
| `mmm` | Pmmm (47) | E1/2g = -GM5+, E1/2u = -GM5- |
| `4` | P4 (75) | E1/2 = -GM5 + -GM6, E3/2 = -GM7 + -GM8 |
| `-4` | P-4 (81) | E1/2 = -GM5 + -GM6, E3/2 = -GM7 + -GM8 |
| `4/m` | P4/m (83) | E1/2g = -GM5+ + -GM6+, E3/2g = -GM7+ + -GM8+, E1/2u = -GM5- + -GM6-, E3/2u = -GM7- + -GM8- |
| `422` | P422 (89) | E1/2 = -GM6, E3/2 = -GM7 |
| `4mm` | P4mm (99) | E1/2 = -GM6, E3/2 = -GM7 |
| `-42m` | P-42m (111) | E1/2 = -GM6, E3/2 = -GM7 |
| `4/mmm` | P4/mmm (123) | E1/2g = -GM6+, E3/2g = -GM7+, E1/2u = -GM6-, E3/2u = -GM7- |
| `3` | P3 (143) | A3/2 = -GM6, E1/2 = -GM4 + -GM5 |
| `-3` | P-3 (147) | A3/2g = -GM6+, E1/2g = -GM4+ + -GM5+, A3/2u = -GM6-, E1/2u = -GM4- + -GM5- |
| `32` | P321 (150) | E1/2 = -GM6, E3/2 = -GM4 + -GM5 |
| `3m` | P3m1 (156) | E1/2 = -GM6, E3/2 = -GM4 + -GM5 |
| `-3m` | P-3m1 (164) | E1/2g = -GM6+, E3/2g = -GM4+ + -GM5+, E1/2u = -GM6-, E3/2u = -GM4- + -GM5- |
| `6` | P6 (168) | E1/2 = -GM7 + -GM8, E3/2 = -GM11 + -GM12, E5/2 = -GM9 + -GM10 |
| `-6` | P-6 (174) | E1/2 = -GM7 + -GM8, E3/2 = -GM11 + -GM12, E5/2 = -GM9 + -GM10 |
| `6/m` | P6/m (175) | E1/2g = -GM7+ + -GM8+, E3/2g = -GM11+ + -GM12+, E5/2g = -GM9+ + -GM10+, E1/2u = -GM7- + -GM8-, E3/2u = -GM11- + -GM12-, E5/2u = -GM9- + -GM10- |
| `622` | P622 (177) | E1/2 = -GM7, E3/2 = -GM9, E5/2 = -GM8 |
| `6mm` | P6mm (183) | E1/2 = -GM7, E3/2 = -GM9, E5/2 = -GM8 |
| `-6m2` | P-6m2 (187) | E1/2 = -GM7, E3/2 = -GM9, E5/2 = -GM8 |
| `6/mmm` | P6/mmm (191) | E1/2g = -GM7+, E3/2g = -GM9+, E5/2g = -GM8+, E1/2u = -GM7-, E3/2u = -GM9-, E5/2u = -GM8- |
| `23` | P23 (195) | E1/2 = -GM5, G3/2 = -GM6 + -GM7 |
| `m-3` | Pm-3 (200) | E1/2g = -GM5+, G3/2g = -GM6+ + -GM7+, E1/2u = -GM5-, G3/2u = -GM6- + -GM7- |
| `432` | P432 (207) | E1/2 = -GM6, E5/2 = -GM7, G3/2 = -GM8 |
| `-43m` | P-43m (215) | E1/2 = -GM6, E5/2 = -GM7, G3/2 = -GM8 |
| `m-3m` | Pm-3m (221) | E1/2g = -GM6+, E5/2g = -GM7+, G3/2g = -GM8+, E1/2u = -GM6-, E5/2u = -GM7-, G3/2u = -GM8- |

Two labels form a pair of complex-conjugate irreps, which the table writes as
one row. The dictionary was generated from the namer of `crystod --spinor`
(`crystod.wavecar_irreps.little_group_data` on a primitive cell of the
reference space group, built as `--correlate-double-group` builds it) and
matched by characters only: on every operation, with the lift X of the table,
each row equals the characters of exactly one real irrep or of exactly one
complex-conjugate pair, and every irrep is used once. Testsuite section 02-14
repeats this matching. `--table --spinor` prints these labels as the Bethe
notation in brackets, a pair as `-GM5/-GM6`. For example, `-GM6+` of Pm-3m is the irrep that GM1+
becomes with spin-orbit coupling, D(1/2) itself, the row E1/2g:

```bash
crystod-group --correlate-double-group --sg Pm-3m --kpoint GM
```

```
* Space group *
Pm-3m (No. 221)

* Compatibility relations *
k point GM (0, 0, 0) (primitive basis): irrep x D(1/2) -> double-valued irreps
  GM1+(1) -> -GM6+(2)
  GM2+(1) -> -GM7+(2)
  GM3+(2) -> -GM8+(4)
  GM4+(3) -> -GM6+(2) + -GM8+(4)
  GM5+(3) -> -GM7+(2) + -GM8+(4)
  GM1-(1) -> -GM6-(2)
  GM2-(1) -> -GM7-(2)
  GM3-(2) -> -GM8-(4)
  GM4-(3) -> -GM6-(2) + -GM8-(4)
  GM5-(3) -> -GM7-(2) + -GM8-(4)
```

The numbers of the labels are not the order of the rows: E3/2 is `-GM9` and
E5/2 `-GM8` in the hexagonal groups 622 to 6/mmm, and in 32, 3m and -3m the
two-dimensional E1/2 is `-GM6` and the pair -GM4, -GM5 is E3/2. Which member
of a pair carries which label (`-GM3` or `-GM4` in point group 2) depends on
the frame of the structure ([Limits of the double-valued names](theory-representations.md#limits-of-the-double-valued-names)); the
pair as a whole, and so the row, does not. The dictionary holds for the
reference space groups; for another space group of the same point group,
compare the characters rather than the numbers, as the single-valued labels
of mm2, -42m and -6m2 already differ between space groups (section 02-13).
At Gamma the double-valued irreps of a space group are those of the double
group of its point group, whose characters `--table --pg PG --spinor` prints
in the setting of `--table`; `crystod-group --table --sg N --kpoint 0 0 0`
prints the single-valued irreps only, and no command prints the double-valued
character table of a space group.
:::

:::{dropdown} Refusals

`--spinor` is accepted with `--table --point-group`,
`--ligand-field ORB --point-group PG` (section 02-17) and
`--correlate --pg G --subgroup H`, each for every point group of
[Point groups](crystod-group-noncrystallographic.md#point-groups) except the
two point groups of linear molecules (`C*v`, `D*h`: an `ERROR` sentence that
the mode is not yet supported for the point group, exit status 1), and with
`--correlate --supergroup-poscar P --subgroup-poscar C` (section 02-09),
`--table --sg SG --kpoint K` (the double-valued small irreps of the little
group of k, section 02-32) and
`--correlate-kpath` ([section 02-33](#02-33-compatibility-relations-of-double-valued-irreps---correlate---correlate-kpath---spinor)). Everywhere else
(`--product`, `--decompose`, `--correlate-double-group`, ...) the command
stops before any output with the usage lines and this sentence on stderr,
exit status 2 (`crystod-group --decompose --pg 3m --characters 3 0 1
--spinor`):

```
...
crystod-group: error: --spinor is only used with --correlate, --correlate-kpath, --table
  --point-group PG, --table --sg SG --kpoint K and --ligand-field ORB
  --point-group PG (the double groups).
```

With a J multiplet in place of the orbital (`--ligand-field J=5/2
--point-group m-3m --spinor`) the sentence is `--spinor is not used with a
multiplet (--ligand-field J=VALUE or l^n):` with the second line `J already
contains the spin.`, exit status 2 as well (section 02-17, dropdown
"Crystal-field levels of a J multiplet").

`--table --spinor` without `--point-group`, or with an empty one, gets the
error of `--table` without `--spinor` (exit status 2):

```
...
crystod-group: error: --table requires --pg/--point-group.
```

An unknown point-group symbol gets the message of `--table`, exit status 1
(`crystod-group --table --pg Oh --spinor`; the 32 groups are given by their
Hermann-Mauguin symbols):

```
ERROR: "Oh" is not in the point groups.
Choose from: 1, -1, 2, m, 2/m, 222, mm2, mmm, 4, -4, 4/m, 422, 4mm, -42m, 4/mmm, 3, -3, 32, 3m, -3m, 6, -6, 6/m, 622, 6mm, -6m2, 6/mmm, 23, m-3, 432, -43m, m-3m, 235, m-3-5, 5, -5, 52, 5m, -5m, -10, -10m2, 10, 10/m, 1022, 10mm, 10/mmm, 8, -8, 8/m, 822, 8mm, -82m, 8/mmm, 12, -12, 12/m, 1222, 12mm, -122m, 12/mmm
Also the axial point groups with a principal axis of order 7, 9, 11 and 13 to 18 (7, -7, -14, 72,
  7m, -7m, -14m2 = C7, S14, C7h, D7, C7v, D7d, D7h; 14, -28, 14/m, 1422, 14mm, -282m, 14/mmm = C14,
  S28, C14h, D14, C14v, D14d, D14h; ...) and -16, -162m, -20, -202m, -24, -242m (S16, D8d, S20,
  D10d, S24, D12d).
With --table also the point groups of linear molecules: C*v (C_infv, Cinfv) and
  D*h (D_infh, Dinfh).
```

The names of the double-valued rows are factors of `--product`
([section 02-31](#02-31-direct-products-with-double-valued-irreps---product)): `--product E1/2 E1/2 --pg 4`
prints ` 2(A) + 1(E)`, the pair row E1/2 taken as one entity. `--jahn-teller`
and `--multiplet` work with the single-valued irreps and give a double-valued
name the error of an unknown name (`ERROR: "E1/2" is not in irreps of 4.` and
the list of the single-valued irreps, exit status 1).
:::

:::{dropdown} From Python (`crystod.group`)

**Python API.** `group.double_group_table(point_group, exact=True)` returns
the columns with their sizes and the rows in printed order, the entries as the
printed texts (`exact=False`: floats); `group.double_group_table_text(point_group)`
returns the printed text, from the leading blank line to the last row. Both
take every point group of
[Point groups](crystod-group-noncrystallographic.md#point-groups) except the
two point groups of linear molecules, by symbol or alias (`72`, `D7h`,
`18/mmm`), and raise `ValueError`: for `C*v` and `D*h` the sentence that the
double-group table is not yet supported, for an unknown symbol (`Oh`) the list
of `--table` ([Python API](python-api.md)). The MCP server
([crystod-mcp](crystod-mcp.md)) gives the double-group tables of the 32
crystallographic point groups with `crystod_character_table(group, spinor=True)`
(the single-valued table, then the double-group table in Markdown); the little-group
tables of a space group stay single-valued there.

```python
>>> from crystod import group
>>> import textwrap
>>> table = group.double_group_table("m-3m")
>>> table["classes"][:8]
[('E', 1), ('-E', 1), ('C3', 8), ('-C3', 8), ('C2', 12), ('C4', 6), ('-C4', 6), ('C4^2', 6)]
>>> table["characters"]["E5/2g"][:8]
('2', '-2', '1', '-1', '0', '-sqrt(2)', 'sqrt(2)', '0')
>>> list(table["characters"])
['E1/2g', 'E5/2g', 'G3/2g', 'E1/2u', 'E5/2u', 'G3/2u']
>>> group.double_group_table("4", exact=False)["characters"]["E1/2"]
(2.0, -2.0, 1.4142135623730951, -1.4142135623730951, 0.0)
>>> list(group.double_group_table("m-3-5")["characters"])
['E1/2g', 'E7/2g', 'G3/2g', 'I5/2g', 'E1/2u', 'E7/2u', 'G3/2u', 'I5/2u']
>>> print(group.double_group_table_text("3"))
<BLANKLINE>
* Point group *
3
<BLANKLINE>
* Character Table *
irrep        E(1)  C3(2)
 A [GM1]        1      1
 E [GM2GM3]     2     -1
<BLANKLINE>
* Double-group Character Table *
irrep              E(1)  -E(1)  C3(2)  -C3(2)
 A3/2 [-GM6]          1     -1     -1       1
 E1/2 [-GM4/-GM5]     2     -2      1      -1
>>> try:
...     group.double_group_table("Oh")
... except ValueError as error:
...     print(textwrap.fill(f"ValueError: {error}", 88))
...
ValueError: "Oh" is not in the point groups. Choose from: 1, -1, 2, m, 2/m, 222, mm2,
mmm, 4, -4, 4/m, 422, 4mm, -42m, 4/mmm, 3, -3, 32, 3m, -3m, 6, -6, 6/m, 622, 6mm, -6m2,
6/mmm, 23, m-3, 432, -43m, m-3m, 235, m-3-5, 5, -5, 52, 5m, -5m, -10, -10m2, 10, 10/m,
1022, 10mm, 10/mmm, 8, -8, 8/m, 822, 8mm, -82m, 8/mmm, 12, -12, 12/m, 1222, 12mm, -122m,
12/mmm. Also the axial point groups with a principal axis of order 7, 9, 11 and 13 to 18
(7, -7, -14, 72, 7m, -7m, -14m2 = C7, S14, C7h, D7, C7v, D7d, D7h; 14, -28, 14/m, 1422,
14mm, -282m, 14/mmm = C14, S28, C14h, D14, C14v, D14d, D14h; ...) and -16, -162m, -20,
-202m, -24, -242m (S16, D8d, S20, D10d, S24, D12d). With --table also the point groups
of linear molecules: C*v (C_infv, Cinfv) and D*h (D_infh, Dinfh).
```
:::

## 02-15. Basis functions (`--basis`)

*Example directory: `example/02-15_basis_function` (testsuite section 02-15); after pip install: `crystod-example 02-15`*

`--basis` tells which irreps a set of functions (polynomials in x, y, z, or
the axial-vector components Rx, Ry, Rz) belongs to, under a point group or
under the little group of a space-group k point, and which combination of
the functions carries each irrep. Other point groups:
[Point groups](crystod-group-noncrystallographic.md#point-groups).

```{seealso}
**Theory:** [Polynomial basis functions in space groups](theory-representations.md#polynomial-basis-functions-in-space-groups-crystod-group---basis---generate-basis) —
the Bloch-modulated function of a polynomial, its phases and the active convention.
```

| Input | Command | Output |
|---|---|---|
| point group and functions | `crystod-group --basis x y z --point-group m-3m` | terminal: the characters of the functions, their decomposition, and the functions sorted by irrep |
| space group and a k point | `crystod-group --basis x y z --space-group Pm-3m --kpoint 0 0 0` | the same for the little group at k, with ISO-IR labels |
| axial-vector components | `crystod-group --basis Rx Ry Rz --point-group m-3m` | the same (T1g, where x y z give T1u) |
| space group, no k point | `crystod-group --basis Rx Ry Rz --space-group Pm-3m` | every special k point; non-symmorphic zone-boundary points are listed as skipped |
| a structure file | `crystod-group --basis Rx Ry Rz -c POSCAR` | the functions centred on each Wyckoff orbit of the structure, at every special k point, and with `--displacement` the atomic displacements that transform as them ([section 02-41](#02-41-basis-functions-centred-on-the-wyckoff-positions-of-a-structure---basis--c-poscar)) |

```bash
crystod-group --basis x y z --point-group m-3m
crystod-group --basis x y z --space-group Pm-3m --kpoint 0 0 0
crystod-group --basis xyz --space-group Pm-3m --kpoint 0.5 0.3 0 --show-irrep-table
crystod-group --basis "x(y^2-z^2)" --point-group="m-3m"
crystod-group --basis "x^2-y^2" "2z^2-x^2-y^2" xy yz zx --space-group="Pm-3m" --kpoint 0 0 0
```

The axial-vector components `Rx`, `Ry`, `Rz` transform with `det(R) R`:

```bash
crystod-group --basis Rx Ry Rz --point-group m-3m                  # -> T1g (x y z gives T1u)
crystod-group --basis Rx Ry Rz --space-group Pm-3m --kpoint 0 0 0  # -> GM4+
crystod-group --basis "x*Ry - y*Rx" --point-group m-3m             # toroidal component -> T1u
```

The axial run (`--basis Rx Ry Rz --point-group m-3m`) prints:

```
* Input basis functions *
 Rx, Ry, Rz

* Reducible characters *
  E: 3
  C3: 0
  C2: -1
  C4: 1
  C4^2: -1
  i: 3
  S4: 1
  S6: 0
  sgh: -1
  sgd: -1

* Decomposition *
 1.0 [T1g]

* Irreducible representations for basis functions *
  T1g: [Rx, Ry, Rz]
```

How to read the output:

- `* Reducible characters *` are the characters of the input functions,
  `* Decomposition *` the irreps they contain, and `* Irreducible
  representations for basis functions *` the functions of each irrep.
- Every improper class (i, S4, S6, sgh, sgd) changes sign relative to
  (x, y, z), so Rx, Ry, Rz give T1g where x, y, z give T1u.
- Without `--kpoint` all special k points are analyzed; non-symmorphic
  zone-boundary points are listed as skipped.

:::{dropdown} Details: closure, labels, axial vectors, all special k points

In the icosahedral point groups `235` and
`m-3-5` it takes `Rx`, `Ry`, `Rz` and polynomials up to degree 15 with
exact tau coefficients
([section 02-22](crystod-group-noncrystallographic.md#02-22-icosahedral-point-groups---point-group-235-m-3-5)).
In the seven pentagonal point groups `5`, `-5`, `52`, `5m`, `-5m`, `-10`
and `-10m2`
([section 02-23](crystod-group-noncrystallographic.md#02-23-pentagonal-point-groups---point-group-5-5m-52--5m--10m2))
and the five decagonal point groups `10`, `10/m`, `1022`, `10mm` and
`10/mmm`
([section 02-25](crystod-group-noncrystallographic.md#02-25-decagonal-point-groups---point-group-10-10m-1022-10mm-10mmm))
it takes the same polynomials up to degree 15, and in the fourteen octagonal
and dodecagonal point groups polynomials up to degree 15 with `sqrt(2)` or
`sqrt(3)` coefficients
([section 02-26](crystod-group-noncrystallographic.md#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm)).
In the 69 axial point groups with a principal axis of order 7 to 18 it takes
polynomials up to degree 19
([section 02-40](crystod-group-noncrystallographic.md#02-40-basis-functions-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---basis---generate-basis)).
All of these except the icosahedral point groups take polynomials in x, y, z
only: `Rx`, `Ry`, `Rz` get one `ERROR` sentence, exit status 1, and so does a
degree above the limit in every one of them. The point groups of
linear molecules take no `--basis`.

The input functions are automatically closed under the selected point group or
the little group of the selected space-group k point, then decomposed into
irreps. The irreps carry ISO-IR labels at every k point — special points and
generic lines alike (`GM4-(3)` at GM; `Z2(1)` in the third example above).

Besides the polar coordinates x, y, z, the **axial-vector components
`Rx`, `Ry`, `Rz`** (rotations, angular momenta, magnetic moments) are supported;
they transform with `det(R) R` and therefore land in the parity partners of the
polar bases.

The axial run shows the sign pattern responsible for the parity flip: the
rotation classes keep the polar characters, while every improper class
(i, S4, S6, sgh, sgd) changes sign relative to (x, y, z).

This makes the magnetic (spin) irreps directly comparable with the
`crystod-mag` labels (e.g. the GM4+ cluster dipole of AlNi3).

When `--kpoint` is omitted in space-group mode, all special k points of the
space group are analyzed automatically (as in the `crystod` SALC survey),
except the points of non-symmorphic groups described in the next subsection,
which are listed as skipped:

```bash
crystod-group --basis Rx Ry Rz --space-group Pm-3m
# -> GM4+(3), R4+(3), M3+(1) + M5+(2), X3+(1) + X5+(2)
```
:::

### Bloch phases and non-symmorphic space groups

In space-group mode each little-group operation acts on a polynomial with its
Bloch phase, and the `* Little-group characters *` block includes these
phases, as the small-irrep characters of `--table` do. At many zone-boundary
points of non-symmorphic groups the polynomials span no representation of the
little group; such a k point is refused instead of being given an incomplete
decomposition.

| Input | Command | Output |
|---|---|---|
| space group and a k point inside the zone | `crystod-group --basis x y z --sg Fd-3m --kpoint 0.1 0 0.1` | terminal: the little-group characters with their Bloch phases, and the decomposition |
| space group and a non-symmorphic zone-boundary point | `crystod-group --basis x y z --sg Pnma --kpoint 0.5 0 0` | an `ERROR` on stderr, exit status 1 |
| space group, no k point | `crystod-group --basis x y z --sg Pnma` | a `Skipped` line naming such points; the other special points are analyzed |

At DT of the diamond structure the screw rotations and glide reflections
(fractional translation t) carry the factor exp(-2 pi i k.t) = 0.9511-0.309j,
and x, y, z decompose completely:

```bash
crystod-group --basis x y z --sg Fd-3m --kpoint 0.1 0 0.1
```

```
...
* Little-group characters *
  1: 3
  2_010: -1
  4^+_010: 0.9511-0.309j
  4^-_010: 0.9511-0.309j
  m_100: 0.9511-0.309j
  m_001: 0.9511-0.309j
  m_101: 1
  m_-101: 1

* Decomposition *
 1.0 [DT1(1)] + 1.0 [DT5(2)]

* Irreducible representations for basis functions *
  DT1(1): [y]
  DT5(2): [x, z]
```

:::{dropdown} When the Bloch phases form a representation

The phases follow the multiplication of the little group only if
(kR1 - k).t2 is an integer for every rotation R1 and every translation t2 of
the little group. The condition holds at GM, at every k point of a symmorphic
group and at k points inside the Brillouin zone, and fails at many
zone-boundary points of non-symmorphic groups, where the polynomials span no
representation of the little group (derived in
[Bloch phases of polynomial basis functions and non-symmorphic zone-boundary points](theory-representations.md#bloch-phases-of-polynomial-basis-functions-and-non-symmorphic-zone-boundary-points)).
:::

:::{dropdown} The error at a non-symmorphic zone-boundary point

With `--kpoint` at such a point, the command prints only an `ERROR` (on
stderr) and exits with status 1. The message names a pair for which the
condition fails: the operation whose rotation R1 maps k to k + G, and the
operation whose translation t2 makes G.t2 a non-integer. These can be two
different operations. At X of Pnma, 2_010 supplies G and 2_100 supplies t:

```bash
crystod-group --basis x y z --sg Pnma --kpoint 0.5 0 0
```

```
ERROR: polynomial basis functions are not defined at k = [0.5, 0.0, 0.0] (X) of the non-symmorphic space group Pnma (62).
A polynomial in x, y, z about the origin is acted on by the rotation part R of each little-group operation {R|t}, times the Bloch phase exp(-2 pi i k.t). These phases follow the group multiplication only if (kR - k).t is an integer for every R and t of the little group, which holds at GM, at every k of a symmorphic group and inside the Brillouin zone, but not at this zone-boundary point. Here 2_010 maps k to k + G with G = (-1, 0, 0) and 2_100 carries t = (1/2, 1/2, 1/2) (primitive basis), so G.t = 1/2 (mod 1). The polynomials therefore span no representation of the little group, and a decomposition into its small irreps would be incomplete.
Use GM (--kpoint 0 0 0), a k point inside the zone, or a SALC of orbitals on the actual Wyckoff sites (crystod -c POSCAR --element EL --orbital ORB --kpoint ...).
```

At GM the same group decomposes as usual:

```bash
crystod-group --basis x y z --sg Pnma --kpoint 0 0 0
```

```
...
* Decomposition *
 1.0 [GM2-(1)] + 1.0 [GM4-(1)] + 1.0 [GM3-(1)]

* Irreducible representations for basis functions *
  GM2-(1): [z]
  GM4-(1): [y]
  GM3-(1): [x]
```

M of rutile is another such point:

```bash
crystod-group --basis x y z --sg P4_2/mnm --kpoint 0.5 0.5 0
```

stops with the same `ERROR` for M of P4_2/mnm (136). Here one operation,
2_100, supplies both G and t. The sentence that names it reads:

```
Here 2_100 maps k to k + G with G = (0, -1, 0) and 2_100 carries t = (1/2, 1/2, 1/2) (primitive basis), so G.t = 1/2 (mod 1).
```
:::

:::{dropdown} Without `--kpoint`: the `Skipped` line

Without `--kpoint`, the points of this kind are named on a `Skipped` line of
the `* Special k points *` block, and the other special points are analyzed.
In Pnma all seven points other than GM are skipped:

```bash
crystod-group --basis x y z --sg Pnma
```

```
* Special k points *
No --kpoint given; analyzing all special k points: GM, X, Y, Z, S, T, U, R
Skipped (non-symmorphic zone-boundary points where the polynomials span no representation of the little group): X, Y, Z, S, T, U, R

* Space group *
Pnma (62)
...
```

The output continues with the GM block shown above, and the command exits
with status 0. At such k points the symmetry of the functions is set by the
atoms on their Wyckoff sites, not by a polynomial about the origin. Use the
site-based Bloch sums of the SALC analysis instead,
`crystod -c POSCAR --element EL --orbital ORB --kpoint ...`
([section 01-02 of crystod](crystod.md#01-02-irreps-of-salc)). For the Ti p orbitals
of CaTiO3 (Pnma) at X it gives `3.0 [X1(2)] + 3.0 [X2(2)]`.
:::

### Complex-type irreps

For a one-dimensional irrep with complex characters, such as GM3 and GM4 of
P4, the function listed under a label transforms with the characters of that
label in `--table`:

```bash
crystod-group --basis x y z --sg P4 --kpoint 0 0 0
```

```
...
* Irreducible representations for basis functions *
  GM1(1): [z]
  GM3(1): [-Ix + y]
  GM4(1): [Ix + y]
```

How to read the output:

- `I` is the imaginary unit, so `-Ix + y` = -i(x + i y).
- `--generate-basis` lists the same functions.
- CrystOD 0.4.3 and earlier printed the complex-conjugate function under each
  label; the multiplicities and the point-group results did not change.

## 02-16. Basis-function generation (`--generate-basis`)

*Example directory: `example/02-16_generate_basis_function` (testsuite section 02-16); after pip install: `crystod-example 02-16`*

Automatically generate 1st-3rd order polynomial basis functions
(`x, y, z` / `x^2, ..., zx` / `x^3, ..., xyz`) classified by irreducible
representation: the automated counterpart of `--basis`. For the icosahedral,
pentagonal, decagonal, octagonal and dodecagonal point groups
([Point groups](crystod-group-noncrystallographic.md#point-groups)), `--order` goes up to 15.

| Input | Command | Output |
|---|---|---|
| point group | `crystod-group --generate-basis --point-group m-3m` | terminal: the monomials of each order sorted by irrep |
| point group and the orders | `crystod-group --generate-basis --point-group m-3m --order 2` | the same for the requested orders |
| space group and a k point | `crystod-group --generate-basis --space-group Pm-3m --kpoint 0 0 0` | the same for the little group of the k point, with ISO-IR labels |
| a structure file | `crystod-group --generate-basis -c POSCAR` | the monomials of each order centred on each Wyckoff orbit of the structure, at every special k point ([section 02-42](#02-42-basis-function-generation-on-the-wyckoff-positions-of-a-structure---generate-basis--c-poscar)) |

```bash
crystod-group --generate-basis --point-group m-3m
crystod-group --generate-basis --point-group m-3m --order 2
crystod-group --generate-basis --space-group Pm-3m --kpoint 0 0 0
crystod-group --generate-basis --space-group Pm-3m --kpoint 0 0 0 --order 2 3 --show-irrep-table
```

The second-order run at GM of Pm-3m, for example, ends with

```
* Decomposition: 2nd order (quadratic) *
 1.0 [GM1+(1)] + 1.0 [GM3+(2)] + 1.0 [GM5+(3)]

* Irreducible representations for basis functions: 2nd order (quadratic) *
  GM1+(1): [x^2 + y^2 + z^2]
  GM3+(2): [-2 x^2 + y^2 + z^2, x^2 - 2 y^2 + z^2]
  GM5+(3): [xy, yz, xz]
```

How to read the output:

- The group blocks (`* Point group *`, or `* Space group *`, `* Little group
  of k *` and `* k-point (primitive) *`) come once at the top; every block of
  an order carries the order in its title.
- Here the quadratic polynomials are sorted into the breathing mode, the Eg
  pair and the T2g triple (see also the projection-operator walk-through in
  the [theoretical background](theory-representations.md)).

:::{dropdown} Space-group mode: `--kpoint` and Bloch phases

In space-group mode `--kpoint` is required, and the rules of
[section 02-15](#bloch-phases-and-non-symmorphic-space-groups) apply. The Bloch
phases are attached to the little-group operations, so every monomial is
accounted for. At DT of Fd-3m (`--kpoint 0.1 0 0.1 --order 2`) the six
quadratic monomials give `DT1(1): [y^2, x^2 + z^2]`, `DT5(2): [xy, yz]`,
`DT3(1): [xz]` and `DT2(1): [-x^2 + z^2]`. At a zone-boundary point where the
phases do not form a representation (`--sg Pnma --kpoint 0.5 0 0`), the
command stops with the `ERROR` shown there.
:::

## 02-17. Ligand-field splitting (`--ligand-field`)

*Example directory: `example/02-17_ligand_field_split` (testsuite section 02-17); after pip install: `crystod-example 02-17`*

Decompose an atomic orbital (s, p, d, f, g, h, i) into the irreps of a point
group — the crystal-field / ligand-field splitting of the orbital in the given
point-symmetric environment. A J multiplet (`J=15/2`) or a configuration
(`f9`) in place of the orbital gives the crystal-field levels of its 2J+1
states and the allowed crystal-field parameters.

```{seealso}
**Theory:** [Orbital characters of the ligand-field splitting](theory-representations.md#orbital-characters-of-the-ligand-field-splitting-crystod-group---ligand-field), [Ligand-field levels in the double group](theory-representations.md#ligand-field-levels-in-the-double-group-crystod-group---ligand-field---spinor),
[Crystal-field levels of a J multiplet](theory-representations.md#crystal-field-levels-of-a-j-multiplet-crystod-group---ligand-field-j152-f9).
```

| Input | Command | Output |
|---|---|---|
| point group and an orbital shell | `crystod-group --ligand-field d --point-group m-3m` | terminal: the characters of the shell in that field and its splitting into irreps |
| the same in the double group | add `--spinor` | also every level times D(1/2) in the double-valued irreps of the double group (dropdown "The double group (`--spinor`)") |
| point group and a J multiplet or a configuration | `crystod-group --ligand-field J=15/2 --point-group m-3m`, `--ligand-field J=15/2u`, `--ligand-field f9` | terminal: the characters of the 2J+1 states, their crystal-field levels, the number of crystal-field parameters of ranks 2, 4, 6 and the allowed terms as invariant harmonic polynomials (dropdown "Crystal-field levels of a J multiplet (`--ligand-field J=15/2`, `f9`)") |

```bash
crystod-group --ligand-field d --point-group m-3m
```

```
* Point group *
m-3m

* Orbital *
d

* Reducible representation of the d orbital in the m-3m field *
1E: 5
8C3: -1
6C2: 1
6C4: -1
3C4^2: 1
1i: 5
6S4: -1
8S6: -1
3sgh: 1
6sgd: 1

* Result *
1(Eg) + 1(T2g)
```

How to read the output:

- `* Reducible representation ... *` gives the characters of the shell in
  the field, `* Result *` its splitting: here the t2g/eg splitting of an
  octahedral field.
- Any shell up to i works, in any of the 32 point groups; other point
  groups: [Point groups](crystod-group-noncrystallographic.md#point-groups).
- With `--spinor` the same levels are also written in the double group, the
  levels with spin-orbit coupling (dropdown below).

:::{dropdown} More examples and the other point groups

`--ligand-field f --point-group 4/mmm` gives `1(A2u) + 1(B1u) + 1(B2u) + 2(Eu)`.
In the ten point groups whose tables list a pair of complex-conjugate
one-dimensional irreps as one real two-dimensional irrep (4, -4, 4/m, 3, -3,
6, -6, 6/m, 23, m-3), such an irrep counts once per doubly degenerate real
level: `--ligand-field d --point-group -4` gives `1(A) + 2(B) + 1(E)`.
The icosahedral point groups `235` and `m-3-5` are accepted as well (in
m-3-5, d gives `1(Hg)` and f gives `1(T2u) + 1(Gu)`; [section 02-22](crystod-group-noncrystallographic.md#02-22-icosahedral-point-groups---point-group-235-m-3-5)),
and so are the seven pentagonal point groups `5`, `-5`, `52`, `5m`, `-5m`,
`-10` and `-10m2` (in 5m, d gives `1(A1) + 1(E1) + 1(E2)`;
[section 02-23](crystod-group-noncrystallographic.md#02-23-pentagonal-point-groups---point-group-5-5m-52--5m--10m2))
and the five decagonal point groups `10`, `10/m`, `1022`, `10mm` and `10/mmm`
(in 10/mmm, h gives `1(A2u) + 1(B1u) + 1(B2u) + 1(E1u) + 1(E2u) + 1(E3u) + 1(E4u)`;
[section 02-25](crystod-group-noncrystallographic.md#02-25-decagonal-point-groups---point-group-10-10m-1022-10mm-10mmm))
and the fourteen octagonal and dodecagonal point groups (in 8/mmm, f gives
`1(A2u) + 1(E1u) + 1(E2u) + 1(E3u)`;
[section 02-26](crystod-group-noncrystallographic.md#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm)),
all with exact characters.
:::

:::{dropdown} The double group (`--spinor`)

With `--spinor`, the output above is printed unchanged and one block,
`* Double-group Result *`, follows: every level of `* Result *` times D(1/2),
the representation of the spin 1/2, reduced to the double-valued irreps of
the double group of the point group. These are the levels into which a level
of the orbital may split when spin-orbit coupling is switched on. This works
for the 32 crystallographic point groups, `235`, `m-3-5`, the seven
pentagonal, the five decagonal and the fourteen octagonal and dodecagonal
point groups, with every shell from s to i
(the pentagonal groups: section 02-23, dropdown "Direct products and
ligand-field levels"; the decagonal ones: section 02-25; the octagonal and
dodecagonal ones: section 02-26).

```bash
crystod-group --ligand-field d --point-group m-3m --spinor
```

```
* Point group *
m-3m

* Orbital *
d

* Reducible representation of the d orbital in the m-3m field *
1E: 5
8C3: -1
6C2: 1
6C4: -1
3C4^2: 1
1i: 5
6S4: -1
8S6: -1
3sgh: 1
6sgd: 1

* Result *
1(Eg) + 1(T2g)

* Double-group Result *
irrep x D(1/2) -> double-valued irreps
  Eg  -> 1(G3/2g)
  T2g -> 1(E5/2g) + 1(G3/2g)
total: 1(E5/2g) + 2(G3/2g)
```

How to read the output:

- **One line per level.** Each irrep of `* Result *`, in its order, times
  D(1/2): `Eg  -> 1(G3/2g)` says that the eg level (2 orbitals, 4 states with
  spin) becomes one fourfold level G3/2g, and `T2g -> 1(E5/2g) + 1(G3/2g)`
  that the t2g level (6 states) splits into a twofold E5/2g and a fourfold
  G3/2g level (the j_eff = 1/2 and j_eff = 3/2 levels of a t2g shell). The
  number in front of a name is its multiplicity in irrep x D(1/2); the
  multiplicity of the irrep in `* Result *` does not enter the line. The
  dimensions on the right add up to twice the dimension of the irrep.
- **`total:`** is the whole shell with spin, D(l) x D(1/2) with 2(2l+1)
  states: the sum of the lines, each weighted with the multiplicity of its
  irrep in `* Result *` (here G3/2g + E5/2g + G3/2g = 1(E5/2g) + 2(G3/2g),
  10 states). It is also D(l+1/2) + D(l-1/2) of the free ion (j = 5/2 and
  3/2) restricted to the double group (theory section).
- **Names.** The double-valued irreps are named as the rows of
  `* Double-group Character Table *` of `crystod-group --table --pg PG
  --spinor`
  ([section 02-14](#02-14-double-group-tables-of-the-point-groups---table---spinor)),
  in the row order of that table; the block prints the names only. A pair of
  complex-conjugate irreps is one row there and counts once per pair here
  (point group 4 below). The Bethe notation of a row (`G3/2g [-GM8+]`) is in
  that table.
- **Space groups.** The same relations for the irreps of a space group at
  Gamma are printed by `crystod-group --correlate-double-group --sg Pm-3m
  --kpoint GM`
  ([section 02-10](#02-10-spin-orbit-compatibility---correlate-double-group)):
  `GM3+(2) -> -GM8+(4)` and `GM5+(3) -> -GM7+(2) + -GM8+(4)` are the lines
  of Eg and T2g above in Bethe notation (Eg = GM3+, T2g = GM5+,
  E5/2g = -GM7+, G3/2g = -GM8+ in Pm-3m).
- **Symmetry only.** The block names the symmetry of the levels, not their
  energies, their order or the size of the spin-orbit splitting. Time
  reversal is not applied, as in the double-group tables (Kramers degeneracy:
  dropdown "Time reversal and Kramers degeneracy" of section 02-14).

In point group 4 both double-valued rows, E1/2 and E3/2, are pairs of
complex-conjugate one-dimensional irreps, so `A -> 1(E1/2)` is one pair (2
states) and the f shell gives 3 + 4 pairs, 14 states (`...` stands for the
blocks before `* Result *`):

```bash
crystod-group --ligand-field f --point-group 4 --spinor
```

```
...
* Result *
1(A) + 2(B) + 2(E)

* Double-group Result *
irrep x D(1/2) -> double-valued irreps
  A -> 1(E1/2)
  B -> 1(E3/2)
  E -> 1(E1/2) + 1(E3/2)
total: 3(E1/2) + 4(E3/2)
```

A line can hold a multiplicity above 1: in -3 the pair row Eg (2 orbitals)
times D(1/2) contains the one-dimensional A3/2g twice and the pair E1/2g once:

```bash
crystod-group --ligand-field d --point-group -3 --spinor
```

```
...
* Result *
1(Ag) + 2(Eg)

* Double-group Result *
irrep x D(1/2) -> double-valued irreps
  Ag -> 1(E1/2g)
  Eg -> 2(A3/2g) + 1(E1/2g)
total: 4(A3/2g) + 3(E1/2g)
```

**Python API.** `group.double_group_product(point_group, irrep)` returns one
line as a dict, the rows with a positive multiplicity in table order; the
irrep may be a Mulliken name or in Bethe notation
([Python API](python-api.md)):

```python
>>> from crystod import group
>>> group.double_group_product("m-3m", "T2g")
{'E5/2g': 1, 'G3/2g': 1}
>>> group.double_group_product("m-3m", "GM5+")
{'E5/2g': 1, 'G3/2g': 1}
>>> group.double_group_product("4", "E")
{'E1/2': 1, 'E3/2': 1}
```
:::

:::{dropdown} Crystal-field levels of a J multiplet (`--ligand-field J=15/2`, `f9`)

The value of `--ligand-field` may be a J multiplet in place of an orbital
letter: `J=<value>` with an integer or half-integer value from 0 to 30
(`J=6`, `J=15/2`; `j=` also), followed by the parity `g` (even, the default)
or `u` (odd), as in `J=15/2u`. A configuration of equivalent electrons `l^n`,
with `l` one of s, p, d, f and n from 1 to 4l+2, written `f9` or `f^9`,
stands for its ground multiplet by Hund's rules, with the parity (-1)^(nl).
The 2J+1 states of the multiplet are reduced to the irreps of the point
group: to the double-valued irreps of the double group for a half-integer J,
to the single-valued irreps for an integer J. These are the crystal-field
levels into which the free-ion multiplet may split in a field of that
symmetry, the levels of a rare-earth ion in a crystal; the last block counts
the crystal-field parameters that the symmetry allows and writes the allowed
terms. The 32
crystallographic point groups, `235`, `m-3-5`, the seven pentagonal, the
five decagonal and the fourteen octagonal and dodecagonal point groups
(section 02-26) are accepted. A multiplet with J = 15/2 (that of Dy3+ and Er3+, here
with the default even parity) in a cubic field:

```bash
crystod-group --ligand-field J=15/2 --point-group m-3m
```

```
* Point group *
m-3m

* Multiplet *
J = 15/2, even parity

* Reducible representation of the J = 15/2 multiplet in the m-3m field *
E(1): 16
-E(1): -16
C3(8): -1
-C3(8): 1
C2(12): 0
C4(6): 0
-C4(6): 0
C4^2(6): 0
i(1): 16
-i(1): -16
S4(6): 0
-S4(6): 0
S6(8): -1
-S6(8): 1
sgh(6): 0
sgd(12): 0

* Result *
1(E1/2g) + 1(E5/2g) + 3(G3/2g)

* Crystal-field parameters *
rank 2: 0
rank 4: 1
  q = 0, 4c: x^4 - 3 x^2 y^2 - 3 x^2 z^2 + y^4 - 3 y^2 z^2 + z^4
rank 6: 1
  q = 0, 4c: 2 x^6 - 15 x^4 y^2 - 15 x^4 z^2 - 15 x^2 y^4 + 180 x^2 y^2 z^2 - 15 x^2 z^4 + 2 y^6
               - 15 y^4 z^2 - 15 y^2 z^4 + 2 z^6
```

How to read the output:

- **`* Multiplet *`** gives J and the parity. For a configuration it gives
  the ground term of Hund's rules first: `f^9: ^6H_15/2 (Hund's rules);
  J = 15/2, odd parity` (below).
- **Class lines.** For a half-integer J they are the columns of
  `* Double-group Character Table *` of `crystod-group --table --pg PG
  --spinor`
  ([section 02-14](#02-14-double-group-tables-of-the-point-groups---table---spinor)),
  with the labels of its header (`E(1)`, `-E(1)`, `C4(6)`, ...) in its
  order, the proper and the improper columns in one list; the value on a
  lift -X is the opposite of the value on X. For an integer J they are the
  classes of the single-valued table in the format of the orbitals above
  (`1E: 13`; J = 6 in m-3-5 below). The values are exact, in the notation of
  the tables (`sqrt(2)`, `tau`, `sqrt(2+tau)`), never decimals.
- **`* Result *`** is the set of levels: the rows of the double-valued table
  (half-integer J) or of the single-valued table (integer J) with their
  multiplicities, in table order, a pair of complex-conjugate irreps counted
  once per pair, as in the `--spinor` mode. The dimensions add up to 2J+1:
  here 2 + 2 + 3 x 4 = 16, two doublets and three quartets.
- **`* Crystal-field parameters *`** gives, for each even rank k, the number
  of independent real crystal-field parameters B_k^q of rank k that the
  point group allows. k runs over 2, 4, ... up to 2J (higher ranks have no
  matrix element inside the multiplet) and at most up to 6 for a `J=` token,
  the limit of an f shell; for a configuration up to min(2J, 2l). Rank 0, a
  uniform shift, is not listed; when no rank qualifies (J = 0 and J = 1/2)
  the block is the single line `none`. The groups 432, -43m and m-3m have no
  parameter of rank 2 and one each of ranks 4 and 6, the B4 and B6 of Lea,
  Leask and Wolf; 23 and m-3 have two of rank 6. A complex B_k^q counts as
  two real parameters (B_4^4 in 4/m, B_6^6 in 6, -6 and 6/m): the two real
  terms `q = 4c` and `q = 4s` of 4/m.
- **The terms under `rank k: n`** are the n allowed terms, one per line: an
  invariant harmonic polynomial of degree k in x, y, z (its Laplacian is
  zero) in the Cartesian setting of `--table --pg PG`, written like the basis
  functions of `--generate-basis` (coprime integer coefficients, P + Q tau
  for 235 and m-3-5, the same monomial order; a long
  polynomial is continued before a `+` or `-` term, two columns to the right
  of its first character). Every invariant homogeneous polynomial of degree
  k is a combination of the printed terms of rank k and of x^2 + y^2 + z^2
  times the invariants of degree k - 2; the factor in front of a term is the
  free parameter. The sign is fixed by the leading tesseral harmonic of the
  term (the first one of its q tag): the term contains it with a positive
  coefficient, so the q = 0 terms are the conventional axial harmonics
  3 z^2 - r^2 (`-x^2 - y^2 + 2 z^2`, rank 2), 35 z^4 - 30 z^2 r^2 + 3 r^4
  (`+ 8 z^4`) and 231 z^6 - 315 z^4 r^2 + 105 z^2 r^4 - 5 r^6 (`+ 16 z^6`) up
  to a positive factor, with the signs of O_2^0, O_4^0 and O_6^0; a term may
  therefore start with a minus sign, as a basis function of
  `--generate-basis` may.
- **The q tag** before the colon says which real (tesseral) harmonics about
  the z axis of the setting the term contains: `q = 0` the axial harmonic,
  `q = 4c` the cos(4 phi) type (Re (x + i y)^4 = x^4 - 6 x^2 y^2 + y^4 times a
  function of z and r^2), `q = 3s` the sin(3 phi) type. A term of the cubic
  and icosahedral groups mixes several with fixed ratios, `q = 0, 4c` for
  m-3m. The terms of a rank are the reduced echelon basis in the order
  q = 0, 1c, 1s, 2c, 2s, ..., so that in an axial group every term is one
  tesseral harmonic (a mirror or a twofold axis at another angle in the xy
  plane would put the cos and sin harmonics of one q into one term,
  `q = 3c, 3s`; the settings of the tables have none). In the language of Stevens'
  operator equivalents, a tag names the operators O_k^q that occur (cos type
  `qc` for O_k^q, sin type `qs` for the operators O_k^-q, also written
  O_k^q(s)), and the polynomial gives their fixed ratio: the cubic rank-4
  term is B_4 times one combination of O_4^0 and O_4^4, with the ratio of the
  printed polynomial. The numerical factors of the operators (theta_k and the
  normalization of O_k^q) are not part of the output.
- **The setting matters.** The tags refer to the axes of the table of the
  group: in m-3m the fourfold axes are x, y, z, so the cubic terms are
  `0, 4c`; in m-3-5 the z axis is a twofold axis (the fivefold axes are not
  along z), so its rank-6 term is `0, 2c, 4c, 6c`; in the trigonal groups 32,
  3m and -3m the twofold axis or the mirror normal lies along x, and the
  threefold terms are of sin type, `q = 3s` (with a mirror containing x they
  would be `3c`); in 52 the C2' axis is x and the fivefold term is `q = 5s`,
  in 5m the mirror contains x and z and it is `q = 5c`.
- **Parity.** A configuration gets the parity (-1)^(nl), odd for f^n with an
  odd n. A `J=` token is even unless it ends in `u`: the ground multiplet of
  Er3+ written with its own parity is `J=15/2u`, which prints
  `J = 15/2, odd parity`, `i(1): -16` and
  `1(E1/2u) + 1(E5/2u) + 3(G3/2u)`. The parity changes only the signs on the
  improper columns: in a group with the inversion it turns the g rows into
  the u rows; in a group without it, it can exchange rows
  (`--ligand-field J=2 --pg 5m` gives `1(A1) + 1(E1) + 1(E2)`, `J=2u`
  gives `1(A2) + 1(E1) + 1(E2)`; `J=1/2` is E1/2 of -4 and `J=1/2u` is
  E3/2), and it never matters on the columns with the value 0 (the mirrors of
  5m for a half-integer J).
- **Names.** The double-valued rows are named after the smallest spin j that
  contains them (theory of section 02-14). In O_h they are the Gamma_6,
  Gamma_7 and Gamma_8 of Koster and of Lea, Leask and Wolf, by the character
  on C4 of `--table --pg m-3m --spinor`:

  | row | Bethe notation | Koster | character on C4 | dimension |
  |---|---|---|---|---|
  | E1/2g | -GM6+ | Gamma_6 | sqrt(2) | 2 |
  | E5/2g | -GM7+ | Gamma_7 | -sqrt(2) | 2 |
  | G3/2g | -GM8+ | Gamma_8 | 0 | 4 |

  E1/2u, E5/2u and G3/2u are -GM6-, -GM7- and -GM8- with the same characters
  on the proper columns, and E1/2, E5/2 and G3/2 of 432 are -GM6, -GM7 and
  -GM8 with the same characters on C4.
- **Symmetry only.** The block names the symmetry of the levels, not their
  energies, their order, their wave functions or the size of the splitting.
  An S-state ion (L = 0: Gd3+ ^8S_7/2, Mn2+ and Fe3+ d^5 ^6S_5/2) gets the
  levels that the symmetry allows (`1(E1/2u) + 1(E5/2u) + 1(G3/2u)` for f7 in
  m-3m) and the counts of the group, but the crystal field has no matrix
  element inside an S multiplet in first order, so its splitting is small.
  Time reversal is not applied: with it every level of a half-integer J is at
  least twofold (Kramers degeneracy; dropdown "Time reversal and Kramers
  degeneracy" of section 02-14).

A configuration token in I_h: f9 is Dy3+, whose ground multiplet ^6H_15/2 has
the odd parity of an f^9 configuration:

```bash
crystod-group --ligand-field f9 --point-group m-3-5
```

```
* Point group *
m-3-5

* Multiplet *
f^9: ^6H_15/2 (Hund's rules); J = 15/2, odd parity

* Reducible representation of the J = 15/2 multiplet in the m-3-5 field *
E(1): 16
-E(1): -16
C5(12): -1
-C5(12): 1
C5^2(12): 1
-C5^2(12): -1
C3(20): -1
-C3(20): 1
C2(30): 0
i(1): -16
-i(1): 16
S10(12): -1
-S10(12): 1
S10^3(12): 1
-S10^3(12): -1
S6(20): 1
-S6(20): -1
sg(30): 0

* Result *
1(G3/2u) + 2(I5/2u)

* Crystal-field parameters *
rank 2: 0
rank 4: 0
rank 6: 1
  q = 0, 2c, 4c, 6c: x^6 + (-18 + 21tau) x^4 y^2 + (3 - 21tau) x^4 z^2 + (3 - 21tau) x^2 y^4
                       + 90 x^2 y^2 z^2 + (-18 + 21tau) x^2 z^4 + y^6 + (-18 + 21tau) y^4 z^2
                       + (3 - 21tau) y^2 z^4 + z^6
```

I_h has no crystal-field parameter of rank 2 or 4, so a multiplet with
J <= 5/2 stays one level (J = 5/2 is the six-dimensional I5/2g), and the
splitting of a larger J comes from the rank-6 parameter alone. In the
pentagonal point groups the levels follow m_J modulo 5, as for the orbitals
of section 02-23 (in the decagonal point groups of section 02-25, m_J modulo
10, and in the groups with an eightfold or twelvefold rotation axis of
section 02-26 modulo 8 or 12); in C5v the 16 states of J = 15/2 give three levels E1/2
(m_J = +-1/2, +-9/2, +-11/2), three E3/2 (+-3/2, +-7/2, +-13/2) and two E5/2
(+-5/2, +-15/2):

```bash
crystod-group --ligand-field J=15/2 --point-group 5m
```

```
* Point group *
5m

* Multiplet *
J = 15/2, even parity

* Reducible representation of the J = 15/2 multiplet in the 5m field *
E(1): 16
-E(1): -16
C5(2): -1
-C5(2): 1
C5^2(2): 1
-C5^2(2): -1
sgv(10): 0

* Result *
3(E1/2) + 3(E3/2) + 2(E5/2)

* Crystal-field parameters *
rank 2: 1
  q = 0: -x^2 - y^2 + 2 z^2
rank 4: 1
  q = 0: 3 x^4 + 6 x^2 y^2 - 24 x^2 z^2 + 3 y^4 - 24 y^2 z^2 + 8 z^4
rank 6: 2
  q = 0: -5 x^6 - 15 x^4 y^2 + 90 x^4 z^2 - 15 x^2 y^4 + 180 x^2 y^2 z^2 - 120 x^2 z^4 - 5 y^6
           + 90 y^4 z^2 - 120 y^2 z^4 + 16 z^6
  q = 5c: x^5 z - 10 x^3 y^2 z + 5 xy^4 z
```

For an integer J the class lines are those of the single-valued table and
the levels its rows (the ^7F_6 multiplet of Tb3+ in I_h, here with the
default even parity, which is that of f^8):

```bash
crystod-group --ligand-field J=6 --point-group m-3-5
```

```
* Point group *
m-3-5

* Multiplet *
J = 6, even parity

* Reducible representation of the J = 6 multiplet in the m-3-5 field *
1E: 13
12C5: tau
12C5^2: 1-tau
20C3: 1
15C2: 1
1i: 13
12S10: 1-tau
12S10^3: tau
20S6: 1
15sg: 1

* Result *
1(Ag) + 1(T1g) + 1(Gg) + 1(Hg)

* Crystal-field parameters *
rank 2: 0
rank 4: 0
rank 6: 1
  q = 0, 2c, 4c, 6c: x^6 + (-18 + 21tau) x^4 y^2 + (3 - 21tau) x^4 z^2 + (3 - 21tau) x^2 y^4
                       + 90 x^2 y^2 z^2 + (-18 + 21tau) x^2 z^4 + y^6 + (-18 + 21tau) y^4 z^2
                       + (3 - 21tau) y^2 z^4 + z^6
```

The ground multiplets of the trivalent lanthanide ions and their levels in
O_h (m-3m), I_h (m-3-5) and C5v (5m), from `crystod-group --ligand-field fN
--point-group PG` (the same with `f^N`):

| ion | configuration | ground multiplet | J, parity | m-3m (O_h) | m-3-5 (I_h) | 5m (C5v) |
|---|---|---|---|---|---|---|
| Ce3+ | f^1 | ^2F_5/2 | 5/2, odd | 1(E5/2u) + 1(G3/2u) | 1(I5/2u) | 1(E1/2) + 1(E3/2) + 1(E5/2) |
| Pr3+ | f^2 | ^3H_4 | 4, even | 1(A1g) + 1(Eg) + 1(T1g) + 1(T2g) | 1(Gg) + 1(Hg) | 1(A1) + 2(E1) + 2(E2) |
| Nd3+ | f^3 | ^4I_9/2 | 9/2, odd | 1(E1/2u) + 2(G3/2u) | 1(G3/2u) + 1(I5/2u) | 2(E1/2) + 2(E3/2) + 1(E5/2) |
| Pm3+ | f^4 | ^5I_4 | 4, even | 1(A1g) + 1(Eg) + 1(T1g) + 1(T2g) | 1(Gg) + 1(Hg) | 1(A1) + 2(E1) + 2(E2) |
| Sm3+ | f^5 | ^6H_5/2 | 5/2, odd | 1(E5/2u) + 1(G3/2u) | 1(I5/2u) | 1(E1/2) + 1(E3/2) + 1(E5/2) |
| Eu3+ | f^6 | ^7F_0 | 0, even | 1(A1g) | 1(Ag) | 1(A1) |
| Gd3+ | f^7 | ^8S_7/2 | 7/2, odd | 1(E1/2u) + 1(E5/2u) + 1(G3/2u) | 1(E7/2u) + 1(I5/2u) | 1(E1/2) + 2(E3/2) + 1(E5/2) |
| Tb3+ | f^8 | ^7F_6 | 6, even | 1(A1g) + 1(A2g) + 1(Eg) + 1(T1g) + 2(T2g) | 1(Ag) + 1(T1g) + 1(Gg) + 1(Hg) | 2(A1) + 1(A2) + 3(E1) + 2(E2) |
| Dy3+ | f^9 | ^6H_15/2 | 15/2, odd | 1(E1/2u) + 1(E5/2u) + 3(G3/2u) | 1(G3/2u) + 2(I5/2u) | 3(E1/2) + 3(E3/2) + 2(E5/2) |
| Ho3+ | f^10 | ^5I_8 | 8, even | 1(A1g) + 2(Eg) + 2(T1g) + 2(T2g) | 1(T2g) + 1(Gg) + 2(Hg) | 2(A1) + 1(A2) + 3(E1) + 4(E2) |
| Er3+ | f^11 | ^4I_15/2 | 15/2, odd | 1(E1/2u) + 1(E5/2u) + 3(G3/2u) | 1(G3/2u) + 2(I5/2u) | 3(E1/2) + 3(E3/2) + 2(E5/2) |
| Tm3+ | f^12 | ^3H_6 | 6, even | 1(A1g) + 1(A2g) + 1(Eg) + 1(T1g) + 2(T2g) | 1(Ag) + 1(T1g) + 1(Gg) + 1(Hg) | 2(A1) + 1(A2) + 3(E1) + 2(E2) |
| Yb3+ | f^13 | ^2F_7/2 | 7/2, odd | 1(E1/2u) + 1(E5/2u) + 1(G3/2u) | 1(E7/2u) + 1(I5/2u) | 1(E1/2) + 2(E3/2) + 1(E5/2) |
| Lu3+ | f^14 | ^1S_0 | 0, even | 1(A1g) | 1(Ag) | 1(A1) |

The levels depend on J and the parity only, so Ce3+ and Sm3+ (J = 5/2),
Gd3+ and Yb3+ (J = 7/2), Dy3+ and Er3+ (J = 15/2), Pr3+ and Pm3+ (J = 4),
Tb3+ and Tm3+ (J = 6), and Eu3+ and Lu3+ (J = 0) have the same levels.

`--spinor` is not used with a multiplet, since J already contains the spin;
the command stops before any output with the usage lines and this sentence
on stderr, exit status 2 (`crystod-group --ligand-field J=5/2 --pg m-3m
--spinor`):

```
...
crystod-group: error: --spinor is not used with a multiplet (--ligand-field J=VALUE or l^n):
  J already contains the spin.
```

A malformed token gets an `ERROR:` line that says what is accepted, exit
status 1 (`--ligand-field J=1/3` and `--ligand-field f15`):

```
ERROR: 'J=1/3' is not a multiplet: J=<value>[g|u] takes an integer or half-integer value from 0 to
  30 (J=6, J=15/2, J=15/2u; g even, the default, u odd).
ERROR: 'f15' is not a configuration: n of f^n must be from 1 to 14 (l^n with n from 1 to 4l+2, e.g.
  f9 or f^9).
```

**Python API.** `group.multiplet_levels(point_group, j, parity="g")` returns
the levels as a dict, the rows that occur in table order (j an int, a
`Fraction`, a float multiple of 1/2 or a text such as `"15/2"`),
`group.crystal_field_parameter_count(point_group, rank)` the count of one
rank from 0 to 12, `group.crystal_field_terms(point_group, rank)` the
allowed terms of that rank as a list of `{"q": ..., "polynomial": ...}` in
the printed order, and `group.free_ion_ground_multiplet(orbital, n)` the
ground multiplet of Hund's rules ([Python API](python-api.md)):

```python
>>> from crystod import group
>>> group.multiplet_levels("m-3m", "15/2")
{'E1/2g': 1, 'E5/2g': 1, 'G3/2g': 3}
>>> group.multiplet_levels("m-3-5", "5/2")
{'I5/2g': 1}
>>> group.multiplet_levels("5m", 7.5)
{'E1/2': 3, 'E3/2': 3, 'E5/2': 2}
>>> [group.crystal_field_parameter_count("m-3m", k) for k in (2, 4, 6)]
[0, 1, 1]
>>> group.crystal_field_terms("4/mmm", 4)
[{'q': '0', 'polynomial': '3 x^4 + 6 x^2 y^2 - 24 x^2 z^2 + 3 y^4 - 24 y^2 z^2 + 8 z^4'}, {'q': '4c', 'polynomial': 'x^4 - 6 x^2 y^2 + y^4'}]
>>> group.free_ion_ground_multiplet("f", 9)
{'S': Fraction(5, 2), 'L': 5, 'J': Fraction(15, 2), 'parity': 'u', 'term': '^6H_15/2'}
```
:::

The characters are decomposed with the same reduction engine as `--decompose`.
Based on `script/ligand_field_spliting.py` by Hiroki Koiso.

## 02-18. Multi-electron terms (`--multiplet`)

*Example directory: `example/02-18_multiplet` (testsuite section 02-18); after pip install: `crystod-example 02-18`*

`--multiplet` gives the Pauli-allowed many-electron states (spin multiplicity
2S+1 + spatial irrep) of an electron configuration over point-group irrep
shells, sorted by descending spin multiplicity (Hund-rule ground term first);
with `--orbital`, also the Coulomb energy of every term. Other point groups:
[Point groups](crystod-group-noncrystallographic.md#point-groups).

```{seealso}
**Theory:** [Coulomb multiplet energies: Gaunt coefficients, Racah parameters and configuration interaction](theory-representations.md#coulomb-multiplet-energies-gaunt-coefficients-racah-parameters-and-configuration-interaction);
[The Pauli principle in multi-electron terms: antisymmetrized squares and CI matrices](theory-representations.md#the-pauli-principle-in-multi-electron-terms-antisymmetrized-squares-and-ci-matrices).
```

| Input | Command | Output |
|---|---|---|
| point group and a configuration of irrep shells | `crystod-group --multiplet T2g2 Eg1 --pg m-3m` | terminal: the terms and the ground-state term symbol (Hund's rules) |
| the same and the parent orbital | `crystod-group --multiplet T2g3 --pg m-3m --orbital d` | also the ligand-field splitting of the orbital and the exact Coulomb multiplet energies of every term in Racah parameters; the ground term by energy |

```bash
crystod-group --multiplet T2g2 --pg m-3m --orbital d
# -> (T2g)^2 = ^3T1g + ^1A1g + ^1Eg + ^1T2g   (15 states = C(6,2))

crystod-group --multiplet T2g2 Eg1 --pg m-3m
# -> ^4T1g + ^4T2g + ^2A1g + ^2A2g + 2(^2Eg) + 2(^2T1g) + 2(^2T2g)
```

With `--orbital` the energies are in Racah parameters (A, B, C for d shells;
reduced Slater-Condon F_k otherwise):

```bash
crystod-group --multiplet T2g3 --pg m-3m --orbital d
```

```
* Multiplet Energies (Racah parameters A, B, C; Coulomb part only) *
^4A2g: 3A - 15B
^2Eg : 3A - 6B + 3C
^2T1g: 3A - 6B + 3C
^2T2g: 3A + 5C

* Ground-state Term Symbol (within this configuration) *
^4A2g   (lowest for any B > 0, C > 0)
```

How to read the output:

- `* Multiplet Energies *`: the Coulomb part of the energy of every term
  (here the Tanabe-Sugano strong-field table of (t2g)^3).
- `* Ground-state Term Symbol *`: the lowest term within the configuration.
- Every result closes with a state-count check (product of C(2 dim, n)).

:::{dropdown} Details of the output

The shells can also
be irreps of the icosahedral point groups `235` and `m-3-5`
(`--multiplet Hu2 --pg m-3-5`, [section 02-22](crystod-group-noncrystallographic.md#02-22-icosahedral-point-groups---point-group-235-m-3-5))
and of the seven pentagonal point groups `5`, `-5`, `52`, `5m`, `-5m`, `-10`
and `-10m2` (`--multiplet "E1''^2" --pg -10m2`,
[section 02-23](crystod-group-noncrystallographic.md#02-23-pentagonal-point-groups---point-group-5-5m-52--5m--10m2))
and of the five decagonal point groups `10`, `10/m`, `1022`, `10mm` and
`10/mmm` (`--multiplet "E1^2" --pg 10mm --orbital d`,
[section 02-25](crystod-group-noncrystallographic.md#02-25-decagonal-point-groups---point-group-10-10m-1022-10mm-10mmm))
and of the fourteen octagonal and dodecagonal point groups
(`--multiplet "E2^2" --pg 8mm --orbital d`, [section 02-26](crystod-group-noncrystallographic.md#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm))
and of the 69 axial point groups with a principal axis of order 7, 9, 11
and 13 to 18 and -16, -162m, -20, -202m, -24, -242m
(`--multiplet "E1^2" --pg 72 --orbital d`, [section 02-39](crystod-group-noncrystallographic.md#02-39-property-tensors-and-multi-electron-terms-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---tensor---multiplet)).

The ground-state term symbol is always printed (Hund's rules); with
`--orbital`, the exact Coulomb multiplet energies of every term are
computed in Racah parameters (A, B, C for d shells; reduced Slater-Condon
F_k otherwise) and the ground state is determined by energy.

- `* Multiplet Energies *` gives the Coulomb part of the energy of every
  term. Doubly-occurring terms mix (configuration interaction) and their two
  energies are printed in closed form (e.g. 3A - 3B + 3C +- 3sqrt(2)B in
  (t2g)^2(eg)^1).
- `* Ground-state Term Symbol *` is the lowest term within the
  configuration.
- Every result closes with a state-count check (product of C(2 dim, n)).
- The Pauli principle is applied exactly, so hole equivalence and closed
  shells come out automatically ((t2g)^4 gives the (t2g)^2 terms, (t2g)^6
  gives ^1A1g).
:::

:::{dropdown} Writing the configuration

Input:

- Shell tokens are written `T2g2` or `T2g^2` (equivalent; the ^-free form
  needs no quoting in shells where `^` is a glob character, e.g. zsh).
- Several tokens denote inequivalent shells, coupled by spatial direct
  products and spin angular-momentum addition.
- The optional `--orbital s|p|d|f` prints the ligand-field splitting of the
  parent atomic orbital (section 02-17) and verifies the occupied shells occur in
  it.
- The irrep of a token can also be typed in Bethe notation: `--multiplet GM5+2 GM3+1
  --pg m-3m` is `--multiplet T2g2 Eg1 --pg m-3m`, and `GM3GM4^1` is `E^1` of
  point group 4 ([section 02-13](#02-13-bethe-notation-for-point-group-irreps---pg)).
:::

:::{dropdown} f shells

f shells are fully supported (`--orbital f`; A2u + T1u + T2u shells in
m-3m), with energies in the reduced Slater-Condon parameters F0, F2, F4,
F6 — e.g. `--multiplet T1u3 --pg m-3m --orbital f` gives
^4A1u = 3F0 - (105/4)F2 - (189/2)F4 - (3705/4)F6 as the ground state (the
f analogue of (t2g)^3 -> ^4A2g); numeric CI blocks and the ground-state
selection use the hydrogenic 4f ratios F4/F2 = 0.138, F6/F2 = 0.0151.
:::

:::{dropdown} The g, h and i shells

`--orbital` takes only s, p, d and f, because the Coulomb multiplet energies
are implemented for l <= 3. The g, h and i shells are refused with an `ERROR`
and exit status 1, before any term is printed:

```bash
crystod-group --multiplet Eg2 --pg m-3m --orbital g
```

```
* Point group *
m-3m

ERROR: orbital 'g' is not supported: the Coulomb multiplet energies are implemented for l <= 3 only (the splitting alone: crystod-group --ligand-field g --pg m-3m). Choose from: s, p, d, f
```

The ligand-field splitting of these shells alone is `--ligand-field`
(section 02-17), which handles every shell up to i.
:::

### Visualizing the term eigenstates (`--visualize`)

With `--orbital`, `--visualize` writes the exact eigenstates of every term as
an interactive HTML page (`Multiplet_{pg}_{config}.html`).

| Input | Command | Output |
|---|---|---|
| point group, configuration and `--orbital` | `crystod-group --multiplet "T2g^2" --pg m-3m --orbital d --visualize` | file `Multiplet_m-3m_T2g2.html`: the terms, the Slater-determinant expansion of each as orbital box diagrams, and its charge and spin density |

```bash
crystod-group --multiplet "T2g^2" --pg m-3m --orbital d --visualize
```

The page below is the live output of that command:

```{raw} html
<iframe src="_static/embed/Multiplet_m-3m_T2g2.html" width="100%" height="660" loading="lazy" style="border:1px solid #8884; border-radius:8px; background:#fff;"></iframe>
<p style="margin-top:0.3em"><a href="_static/embed/Multiplet_m-3m_T2g2.html" target="_blank">Open the (t2g)<sup>2</sup> multiplet viewer full-screen</a></p>
```

- The sidebar lists the terms (here `^3T1g + ^1A1g + ^1Eg + ^1T2g`, the Hund
  ground term `^3T1g` marked).
- Pick one to see its Slater-determinant expansion as orbital box diagrams
  and the drag-rotatable charge/spin-density surface of that eigenstate.

:::{dropdown} Details of the page and the file name

With `--orbital`, `--visualize` writes the **exact eigenstates of every term** as an interactive HTML page (`Multiplet_{pg}_{config}.html`): the term list in a sidebar (Hund/energy ground state marked), and for the selected term the full **Slater-determinant expansion** — every determinant drawn as an orbital box diagram (t2g: dxy, dyz, dxz | eg: dz2, dx2-y2, identified from the parent orbital) with up/down arrows and the exact expansion coefficient (1, ±1/2, ±1/√2, ±√3/2, ...).

In the file name a prime of an irrep is written `p`, so that `E'` and `E''` give two files (`--multiplet "E'^2" --pg -6m2 --orbital d --visualize` writes `Multiplet_-6m2_Ep2.html`, `"E''^2"` writes `Multiplet_-6m2_Epp2.html`), and the `/` of the point-group symbol is dropped (`4/mmm` gives `Multiplet_4mmm_Eg2.html`) unless the symbol without it names another point group: `--pg 5/m` writes `Multiplet_-10_E1p2.html`, since `5m` is C5v. `-o` / `--output` sets the name.

A term eigenstate is in general a superposition of determinants, not a single
box configuration: the ^4A2g of (t2g)^3 *is* the single determinant
|dxy↑ dyz↑ dxz↑⟩ (coefficient 1), while a ^4T1g partner of (t2g)^2(eg)^1 is
√3/2 |dx2-y2↑; dxy↑ dyz↑⟩ + 1/2 |dz2↑; dxy↑ dyz↑⟩. What the page shows:

- states at the highest spin projection Ms = S, with degenerate spatial
  partners switchable (canonicalized, so any orthogonal mixture is
  equivalent);
- one tab per state for configuration-mixed terms (the CI pairs, e.g. the two
  ^2T1g), each with its Coulomb energy at the reference parameters;
- a drag-rotatable 3D surface of the **charge and spin density** (angular
  part) of every state, computed from the one-particle reduced density matrix
  of the term eigenstate and colored by the local spin polarization — the
  real-space picture behind orbital ordering and Jahn-Teller physics. The
  (t2g)^3 ^4A2g shows the cubic-symmetric t2g flower, fully spin-polarized;
  the ^2Eg partners keep the cubic charge density but carry an anisotropic
  spin density.

`--output` selects the file name. For f shells, symmetry-mixed basis functions
(e.g. the t1u combination of fx(x2-3y2) and fxz2) get short symbols `t1u(1)`,
... in the boxes, expanded in an *Orbital basis functions* legend on the page.
:::

## 02-19. Coset decomposition (`--coset`)

*Example directory: `example/02-19_show_coset` (testsuite section 02-19); after pip install: `crystod-example 02-19`*

`--coset` sorts the operations of a group into cosets: in point-group mode the
left cosets g H of a subgroup H, in space-group mode the right cosets of the
little co-group of a k point, one coset per arm of the star of k. Other point
groups: [Point groups](crystod-group-noncrystallographic.md#point-groups).

| Input | Command | Output |
|---|---|---|
| point group and a subgroup | `crystod-group --coset --point-group m-3m --subgroup 4/mmm` | terminal: the index [G:H] and the operations of every coset |
| space group and a k point | `crystod-group --coset --space-group Pm-3m --kpoint 0.5 0.5 0` | terminal: the little co-group, and one coset per arm of the star with its k arm |

Point-group mode decomposes G into left cosets g H of a subgroup H:

```bash
crystod-group --coset --point-group m-3m --subgroup 4/mmm
```

```
* Groups *
 G = m-3m (order 48)
 H = 4/mmm (order 16)

* Coset decomposition G = sum_i g_i H *
 index [G:H] = 3
 coset 1 (representative: E):
   { E, C4#1, C4#2, C4^2#1, C4^2#2, C4^2#3, C2#1, C2#4, i, S4#1, S4#2, sgh#1, sgh#2, sgh#3, sgd#4, sgd#1 }
 coset 2 (representative: C3#1):
   { C3#1, C2#3, C4#5, C3#7, C3#3, C3#5, C4#6, C2#6, S6#1, sgd#3, S4#5, S6#7, S6#3, S6#5, sgd#6, S4#6 }
 coset 3 (representative: C3#2):
   { C3#2, C4#4, C2#2, C3#8, C3#4, C3#6, C4#3, C2#5, S6#2, S4#4, sgd#2, S6#8, S6#4, S6#6, sgd#5, S4#3 }
```

Space-group mode decomposes the rotation group of G into right cosets G_k g of
the little co-group of a k point — one coset per arm of the star of k:

```bash
crystod-group --coset --space-group Pm-3m --kpoint 0.5 0.5 0
```

```
* Little co-group G_k *
 order |G_k| = 16 (|G| = 48)
 { 1, 2_100, 2_010, 2_001, 4^+_001, 4^-_001, 2_110, 2_-110, -1, m_100, m_010, m_001, -4^+_001, -4^-_001, m_110, m_-110 }

* Coset decomposition G = sum_i G_k g_i (one coset per arm of the star) *
 index [G:G_k] = |star of k| = 3
 coset 1 (representative: 1, k arm = [+0.5, +0.5, +0]):
   { 1, 2_100, 2_010, 2_001, 4^+_001, 4^-_001, 2_110, 2_-110, -1, m_100, m_010, m_001, -4^+_001, -4^-_001, m_110, m_-110 }
 coset 2 (representative: 3^+_111, k arm = [+0.5, +0, +0.5]):
   { 3^+_111, 3^+_1-1-1, 3^+_-11-1, 3^+_-1-11, 4^+_100, 4^-_100, 2_011, 2_01-1, ... }
 coset 3 (representative: 3^-_111, k arm = [+0, +0.5, +0.5]):
   { 3^-_111, 3^-_1-1-1, 3^-_-11-1, 3^-_-1-11, 4^+_010, 4^-_010, 2_101, 2_-101, ... }
```

How to read the output:

- Each coset carries the k arm it generates: the operation-level view of the
  star printed by `crystod --star-of-k`.
- In point-group mode H must be expressed in the same axes convention as G; a
  clear error message is printed otherwise.

:::{dropdown} The other point groups

The point
groups with a fivefold or tenfold axis are served too, with every subgroup type of
`--correlate`
([section 02-24](crystod-group-noncrystallographic.md#02-24-tensors-and-cosets-of-the-point-groups-with-a-fivefold-axis---tensor---coset)),
and so are the octagonal and dodecagonal point groups
([section 02-35](crystod-group-noncrystallographic.md#02-35-correlations-and-cosets-of-the-octagonal-and-dodecagonal-point-groups---correlate---coset)).
:::

## 02-20. Representation decomposition (`--decompose`)

*Example directory: `example/02-20_decompose_irrep` (testsuite section 02-20); after pip install: `crystod-example 02-20`*

Decompose a reducible representation into the irreps of a point group by
entering its characters class by class (educational / hand-analysis companion
to `--product`).

```{seealso}
**Theory:** [From matrices to irreps: characters and the reduction formula](theory-representations.md#from-matrices-to-irreps-characters-and-the-reduction-formula) —
the reduction formula that turns the characters into multiplicities.
```

| Input | Command | Output |
|---|---|---|
| point group and the characters of a representation, typed at the prompt | `crystod-group --decompose --point-group 3m` | terminal: the irreps the representation contains |
| the same, characters on the command line | `crystod-group --decompose --point-group 3m --characters 3 0 1` | the same, non-interactive |

```bash
crystod-group --decompose --point-group 3m
```

```
* Point group *
3m

* Reducible representation *
1E: 3
2C3: 0
3sgv: 1

* Result *
1(A1) + 1(E)
```

The characters can also be given at once for non-interactive use:

```bash
crystod-group --decompose --point-group 3m --characters 3 0 1
```

The class order and multiplicities follow the prompt (e.g. `1E`, `2C3`, `3sgv` for
3m); the character table can be checked with `crystod-group --table`.
Other point groups: [Point groups](crystod-group-noncrystallographic.md#point-groups).

:::{dropdown} Exact characters of the other point groups

For the icosahedral point groups `235` and `m-3-5` the characters are typed
exactly with tau (`1-tau`, `-tau`, ...; [section 02-22](crystod-group-noncrystallographic.md#02-22-icosahedral-point-groups---point-group-235-m-3-5)),
and so they are for the seven pentagonal point groups
(`--decompose --pg 5m --characters 3 tau 1-tau 1` gives `1(A1) + 1(E1)`;
[section 02-23](crystod-group-noncrystallographic.md#02-23-pentagonal-point-groups---point-group-5-5m-52--5m--10m2))
and the five decagonal point groups (`--decompose --pg 10 --characters 2 2 2 2 2 2`
gives `2(A)`;
[section 02-25](crystod-group-noncrystallographic.md#02-25-decagonal-point-groups---point-group-10-10m-1022-10mm-10mmm));
the octagonal and dodecagonal point groups take `sqrt(2)` or `sqrt(3)` in the
same way (`--decompose --pg 822 --characters 3 sqrt2-1 1 -1-sqrt2 -1 1 -1`
gives `1(B1) + 1(E1)`;
[section 02-26](crystod-group-noncrystallographic.md#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm)).
:::

:::{dropdown} Characters that are not those of a representation

Characters that are not those of a representation are refused, not rounded
into an answer. The reduction formula has to give non-negative integer
multiplicities that reproduce the characters entered; otherwise the command
prints an `ERROR` (on stderr) in place of the `* Result *` block and exits
with status 1, in the interactive mode as well:

```bash
crystod-group --decompose --point-group 3m --characters 2 0 1
```

```
* Point group *
3m

* Reducible representation *
1E: 2
2C3: 0
3sgv: 1
ERROR: the characters 2 0 1 are not those of a representation of 3m (classes 1E, 2C3, 3sgv):
the reduction formula gives non-integer multiplicities A1 0.833, A2 -0.167, E 0.667; the nearest integer combination 1(A1) + 1(E) has the characters 3 0 1, not 2 0 1.
Check the values and their class order (crystod-group --table --pg 3m).
```

Non-integer multiplicities usually mean a typing error or characters entered
in another class order (`--pg=-4 --characters 5 1 -1` gives A 1.500, B 0.500,
E 1.500). Negative ones mean a difference of representations:
`--pg 3m --characters 0 0 2` is A1 - A2 and is refused with
`negative multiplicities A2 -1 (a difference of representations)`.
In Python, `crystod.group.decompose` still rounds without this check; the
check itself is `crystod.decompose_irrep.representation_problem`
([Python API](python-api.md)).
:::

Based on `script/decomose_to_irreps.py` by Hiroki Koiso.

## 02-21. Property tensors (`--tensor`)

*Example directory: `example/02-21_tensor_form` (testsuite section 02-21); after pip install: `crystod-example 02-21`*

`--tensor KIND` gives the symmetry-allowed form of a property tensor of a
crystal: which components of the dielectric, piezoelectric, elastic, Raman or
any other tensor can be nonzero, and how the others follow from them. It is
the offline counterpart of the TENSOR program of the Bilbao Crystallographic
Server and of the tables in J. F. Nye, *Physical Properties of Crystals*.
Other point groups: [Point groups](crystod-group-noncrystallographic.md#point-groups).

```{seealso}
**Theory:** [Property tensors and Neumann's principle](theory-representations.md#property-tensors-and-neumanns-principle-crystod-group---tensor) —
the invariants of the tensor representation, checked against Nye's tables.
```

| Input | Command | Output |
|---|---|---|
| point group and a tensor kind | `crystod-group --tensor piezoelectric --pg 4mm` | terminal: the point group and its axes, the independent components, the matrix form (Nye's notation) and the relations |
| space group | `crystod-group --tensor elastic --sg P6_3mc` | the same for the point group of the space group (default setting) |
| POSCAR | `crystod-group --tensor piezoelectric -c 186_PPOSCAR_ZnO` | the same, with the tensor axes in the Cartesian frame of the POSCAR; the report also saved, word for word, as `TENSOR_<formula>_<kind>` (`TENSOR_ZnO_piezoelectric`; a Jahn symbol with `[ ]` as `-` and `{ }` as `=`: `TENSOR_ZnO_V-V2-`) |
| point group, or a POSCAR | `crystod-group --tensor raman --pg m-3m` or `--tensor raman -c 186_PPOSCAR_ZnO` | the Raman tensor of every Raman-active irrep (with `-c`: of the Raman-active Gamma phonon irreps, saved as `TENSOR_ZnO_raman`) |
| the same, print only | add `--no-files` to a `-c` run | no `TENSOR_*` file (`--pg`/`--sg` runs are lookups and never write one) |

```bash
crystod-group --tensor piezoelectric --pg 4mm
```

```
* Point group *
  4mm (C4v), order 8, tetragonal, Laue class 4/mmm, non-centrosymmetric, polar
  source: point group 4mm
  axes: x || a, y || b, z || c
  4 || [001] (z)
  m perpendicular to [100] (x), [010] (y), [110], [1-10]

* Tensor *
  kind: piezoelectric strain coefficients d_ijk, P_i = d_ijk sigma_jk
  Jahn symbol: V[V2] (polar, time-reversal even)
  rank: 3
  intrinsic symmetry: symmetric in (jk)
  matrix notation (Nye): d_iL, L = 1..6 for jk = 11, 22, 33, 23, 13, 12; d_iL = d_ijk for L = 1-3 and 2 d_ijk for L = 4-6

* Independent components *
  3: d15, d31, d33

* Matrix form *
d  1    2    3    4    5    6
1  0    0    0    0    d15  0
2  0    0    0    d15  0    0
3  d31  d31  d33  0    0    0

* Relations *
  d24 = d15
  d32 = d31
  every other component is zero
```

How to read the output:

- `* Point group *`: the group and its axes; the rotation axes and mirror
  normals as lattice directions.
- `* Independent components *`: the free constants, in Nye's order.
- `* Matrix form *`: the tensor in Nye's matrix notation, every entry in the
  independent components; `* Relations *`: the same as equations.
- A time-odd tensor (prefix `a`) vanishes identically in a non-magnetic
  crystal.

:::{dropdown} Details of the output, limits and the other point groups

The blocks of the output:

- `* Point group *` names the group and its axes: x, y, z along a, b, c for
  the orthogonal lattices; x || a and z || c (hexagonal axes) for the trigonal
  and hexagonal groups; y || b (the unique axis) and z || c for the
  monoclinic groups. The rotation axes and mirror normals are listed as
  lattice directions, so the orientation of the two-setting groups is
  explicit (with `--pg`, phonopy's setting: `-42m` with the twofold axes along
  x and y, `3m` and `-6m2` with a mirror normal to x; with `--sg`, `P31m` and
  `P3m1`, or `P-42m` and `P-4m2`, give differently oriented forms). With `-c`
  the line `tensor axes in the Cartesian frame of the input file` gives these
  axes in the frame of the POSCAR.
- `* Independent components *` are the free constants, chosen in Nye's order
  (11, 22, 33, 23, 13, 12; normal before shear, longitudinal first), so that
  the familiar ones come out: c11, c12, c13, c33, c44 with
  `c66 = (c11-c12)/2` for hexagonal stiffness, `s66 = 2(s11-s12)` for
  compliance, d11, d14 with `d26 = -2d11` for 32.
- `* Matrix form *` is the tensor in Nye's matrix notation (`d_iL` with the
  factor 2, `s_LM` with the factors 2 and 4), with every entry written in
  the independent components; `* Relations *` lists the same as equations.
- A time-odd tensor (prefix `a`, e.g. `a[V2]` or the magnetization `aeV`)
  vanishes identically, because the point group of a non-magnetic crystal
  contains time reversal (the grey group G1'); the `* Relations *` block
  says so.

**Limits.** This mode takes non-magnetic point groups only (time-odd tensors
are zero there); the Python function
`crystod.tensor_form.tensor_form_of_operations` accepts per-operation
time-reversal flags for a magnetic point group. `crystod-mag --pg PG` lists
the magnetic point groups of PG and, for each, whether it allows a net
magnetization, a toroidal moment and a polarization, and the number of
independent components of the linear magnetoelectric tensor
([05-12](crystod-mag.md#05-12-magnetic-point-groups-of-a-point-group---pg)). The forms are symmetry
constraints; the values of the constants need a calculation or a
measurement.

The fourteen
point groups with a fivefold or tenfold axis (235, m-3-5, the pentagonal and
the decagonal ones) take every KIND with `--pg` as well, exactly, and 235 /
m-3-5 also the generalized
elasticity of an icosahedral quasicrystal
([section 02-24](crystod-group-noncrystallographic.md#02-24-tensors-and-cosets-of-the-point-groups-with-a-fivefold-axis---tensor---coset)).
So do the fourteen octagonal and dodecagonal point groups
([section 02-26](crystod-group-noncrystallographic.md#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm)).
The pentagonal, decagonal, octagonal and dodecagonal point groups also take
the generalized elasticity of a quasicrystal with a quasiperiodic plane
([section 02-36](crystod-group-noncrystallographic.md#02-36-generalized-elasticity-of-the-quasicrystals-with-a-quasiperiodic-plane---tensor-phason-elastic-phonon-phason)).
The 69 axial point groups with a principal axis of order 7, 9, 11 and 13 to
18 and -16, -162m, -20, -202m, -24, -242m take every KIND except the
generalized elasticity; their tensors have the form of the cylindrical limit
group ([section 02-39](crystod-group-noncrystallographic.md#02-39-property-tensors-and-multi-electron-terms-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---tensor---multiplet)).
:::

:::{dropdown} From a space group or a structure

The point group can also come from a space group (`--sg`, its default
setting) or from a structure (`-c`, spglib's standard conventional cell,
`--tolerance` default 1e-5):

```bash
crystod-group --tensor elastic --sg P6_3mc
```

```
* Point group *
  6mm (C6v), point group of P6_3mc (No. 186), order 12, hexagonal, Laue class 6/mmm, non-centrosymmetric, polar
  source: space group P6_3mc (No. 186)
  axes: x || a, z || c, y = z x x of the conventional cell
...
* Independent components *
  5: c11, c12, c13, c33, c44
...
* Relations *
  c22 = c11
  c23 = c13
  c55 = c44
  c66 = (c11-c12)/2
  every other component is zero
```

```bash
crystod-group --tensor piezoelectric -c 186_PPOSCAR_ZnO
```

```
* Point group *
  6mm (C6v), point group of P6_3mc (No. 186), order 12, hexagonal, Laue class 6/mmm, non-centrosymmetric, polar
  source: structure 186_PPOSCAR_ZnO (symprec 1e-05)
  axes: x || a, z || c, y = z x x of the standard conventional cell
  tensor axes in the Cartesian frame of the input file: x = (1.0000, 0.0000, 0.0000), y = (0.0000, 1.0000, 0.0000), z = (0.0000, 0.0000, 1.0000)
...
* Independent components *
  3: d15, d31, d33
...

* Output files *
  Report written to: TENSOR_ZnO_piezoelectric (this output)
```
:::

:::{dropdown} The tensor kinds

KIND is one of the names below or any Jahn symbol (quote the brackets on the
command line, `--tensor "V[V2]"`):

| KIND | Jahn symbol | tensor | matrix notation |
|---|---|---|---|
| `dielectric` | `[V2]` | permittivity eps_ij (any symmetric polar second-rank property) | 3x3 |
| `pyroelectric` | `V` | pyroelectric coefficients p_i | vector |
| `piezoelectric` | `V[V2]` | strain coefficients d_ijk, P_i = d_ijk sigma_jk | 3x6, d_iL = 2 d_ijk for L = 4-6 |
| `piezoelectric-e` | `V[V2]` | stress coefficients e_ijk, P_i = e_ijk e_jk: the e tensor of VASP and Quantum ESPRESSO (C/m²) | 3x6, e_iL = e_ijk (no factor 2) |
| `elastic` | `[[V2]2]` | stiffness c_ijkl | 6x6, c_LM = c_ijkl |
| `compliance` | `[[V2]2]` | compliance s_ijkl | 6x6, factors 2 and 4 on shear indices |
| `gyration` | `e[V2]` | optical-activity gyration tensor (axial) | 3x3 |
| `raman` | `[V2]` | Raman tensor of each Raman-active irrep | per irrep |

Other Jahn symbols: `V` (polar vector), products such as `V[V2]` or
`[V2][V2]`, symmetric powers `[X n]`, antisymmetric powers `{X n}`, plain
powers `V2`, `V3`; the prefix `e` makes the tensor axial (an extra factor
det R) and `a` odd under time reversal. Up to rank 6.
:::

### Raman tensors

`--tensor raman` prints the symmetric second-rank tensors that transform as
each Raman-active irrep, the forms that decide which polarization geometries
can show a Raman line:

```bash
crystod-group --tensor raman --pg m-3m
```

```
* Point group *
  m-3m (Oh), order 48, cubic, Laue class m-3m, centrosymmetric
...
* Raman tensors *
  Cartesian axes of the point group above; every Raman-active irrep, Mulliken labels of the phonopy character table
  A1g (1 tensor):  [[a, 0, 0], [0, a, 0], [0, 0, a]]
  Eg (2 tensors):  [[a, 0, 0], [0, a, 0], [0, 0, -2*a]]   [[a, 0, 0], [0, -a, 0], [0, 0, 0]]
  T2g (3 tensors):  [[0, 0, 0], [0, 0, a], [0, a, 0]]   [[0, 0, a], [0, 0, 0], [a, 0, 0]]   [[0, a, 0], [a, 0, 0], [0, 0, 0]]
```

How to read the output:

- One line per Raman-active irrep: its label (Mulliken with `--pg`/`--sg`;
  ISO-IR and Mulliken with `-c`), the number of tensors and the tensors as
  3x3 matrices, each with its own free constant `a`.
- A one-dimensional irrep that occurs twice (A1 of 6mm) lists two basis
  tensors; a mode's tensor is a combination of them.

:::{dropdown} Details of the output

Repeated irreps and the labels:

- For an irrep that occurs once in the symmetric square the tensors are its
  partners (the cubic Eg pair `diag(a, a, -2a)` and `diag(a, -a, 0)`); a
  one-dimensional irrep that occurs twice (A1 of 6mm) lists two basis
  tensors, and a mode's tensor is a combination of them (`diag(a, a, b)`).
  A repeated two-dimensional irrep (E of 3m) is printed per partner with
  shared constants, and a complex-pair E that occurs once (4, 6, 23) as a
  basis of its two tensors, as `crystod-phonon --raman-tensor` prints them
  (section 04-03 of [crystod-phonon](crystod-phonon.md)).
- The Mulliken labels are those of the point-group character tables, computed
  with spgrep in phonopy's convention for the names and the axes (B1/B2 of the
  standard setting); the printed line keeps the words "the phonopy character
  table".
:::

:::{dropdown} Raman tensors of a structure (`-c`)

With `-c` the Raman-active Gamma phonon irreps of the structure are listed
instead, with ISO-IR and Mulliken labels, in the Cartesian axes of the input
file:

```bash
crystod-group --tensor raman -c 186_PPOSCAR_ZnO
```

```
...
* Raman tensors *
  Cartesian axes of the input cell (not the standard axes above); the Gamma phonon irreps of the structure, ISO-IR [Mulliken]
  GM1 [A1] (2 tensors):  [[a, 0, 0], [0, a, 0], [0, 0, 0]]   [[0, 0, 0], [0, 0, 0], [0, 0, a]]
  GM5 [E2] (2 tensors):  [[a, 0, 0], [0, -a, 0], [0, 0, 0]]   [[0, a, 0], [a, 0, 0], [0, 0, 0]]
  GM6 [E1] (2 tensors):  [[0, 0, 0], [0, 0, a], [0, a, 0]]   [[0, 0, a], [0, 0, 0], [a, 0, 0]]

* Output files *
  Report written to: TENSOR_ZnO_raman (this output)
```
:::

:::{dropdown} Python API

`tensor_form` returns a `TensorForm`, `raman_forms` a list of `RamanTensors`
records (`label`, `tensors`); the MCP tool is `crystod_tensor_form` (`kind`
and one of `point_group`, `space_group`, `poscar`):

```python
from crystod import group

form = group.tensor_form("4mm", "piezoelectric")
form.independent        # ('d15', 'd31', 'd33')
form.relations          # ('d24 = d15', 'd32 = d31')
form.tensors.shape      # (3, 3, 3, 3): the full tensor of each independent component
print(group.format_tensor_form(group.tensor_form(None, "elastic", space_group="P6_3mc")))
[r.label for r in group.raman_forms("m-3m")]   # ['A1g', 'Eg', 'T2g']
```
:::

## 02-30. Isotropy subgroups of the bilinears of a double-valued irrep (`--parent`)

*Example directory: `example/02-30_spinor_isotropy` (testsuite section 02-30)*

What symmetry can a spinor level lower? `--parent SG --irrep -GM8+` takes a
double-valued irrep and prints the isotropy subgroups of its bilinears
⟨ψ^† ψ⟩: structural rows `GM...` for the time-reversal-even part and
magnetic rows `mGM...` for the time-reversal-odd part.

:::{dropdown} What the command does and which k points it serves
`--parent SG --irrep` also takes a double-valued (spinor) irrep, written with
the bar of `crystod --spinor` and `--correlate-double-group`
(`--irrep -GM8+`). A spinor is not an order parameter: what a spinor level
can order is its bilinears ⟨ψ^† ψ⟩, which transform as V x conj(V), V the
level closed under time reversal. The command decomposes that product into
single-valued irreps, split into the time-reversal-even part (charge-like
multipoles, which can lower the symmetry structurally) and the
time-reversal-odd part (magnetic multipoles), and prints the isotropy
subgroups of every constituent from the two tables that already exist: those
of `--parent` (section 02-03) for the even part and those of
`crystod-mag --parent` (section 05-04) for the odd part, labelled `mGM...` as
in ISOTROPY. It serves Γ of the 230 space groups and every special point
whose star is one arm with k equivalent to −k (R of Pm-3m, S of Pnma).
:::

```{seealso}
**Theory:** [Bilinear order parameters of a double-valued irrep](theory-isotropy-subgroups.md#bilinear-order-parameters-of-a-double-valued-irrep-crystod-group---parent-sg---irrep--gm8) —
why the bilinears replace the order parameter, the time-reversal-closed
multiplet, the antisymmetric and symmetric squares, and the scope.
```

| Input | Command | Output |
|---|---|---|
| parent space group and a double-valued irrep | `crystod-group --parent Pm-3m --irrep -GM8+` | terminal: the irrep, its bilinears split by time reversal, and the isotropy subgroups of every constituent (structural rows `GM...`, magnetic rows `mGM...`) |
| the same, written with `=` | `crystod-group --parent Pm-3m --irrep=-GM8+` | the same output |
| a double-valued irrep that time reversal pairs or doubles | `crystod-group --parent R-3m --irrep -GM4+` | terminal: the multiplet (`-GM4+ + -GM5+`) and its bilinears |
| a one-arm zone-boundary point with k = −k | `crystod-group --parent Pnma --irrep -S3` | terminal: the same blocks; the bilinears are at Γ |

The quartet -GM8+ of Pm-3m (j = 3/2 at an O_h site):

```bash
crystod-group --parent Pm-3m --irrep -GM8+
```

```
* Supergroup *
Pm-3m (No. 221)

* Irrep *
-GM8+: double-valued irrep, dimension 4

* Bilinear order parameters *
-GM8+ x conj(-GM8+) = GM1+(1) + GM2+(1) + GM3+(2) + 2 GM4+(3) + 2 GM5+(3)
time-reversal even: GM1+(1) + GM3+(2) + GM5+(3)
time-reversal odd:  mGM2+(1) + 2 mGM4+(3) + mGM5+(3)

* Order parameter directions and isotropy subgroups *
irrep                subgroup           size  index
GM3+(a,0)            123 P4/mmm         1     3    
GM3+(a,b)            47 Pmmm            1     6    
GM5+(a,a,a)          166 R-3m           1     4    
GM5+(0,0,a)          65 Cmmm            1     6    
GM5+(a,a,b)          12 C2/m            1     12   
GM5+(a,b,c)          2 P-1              1     24   
mGM2+(a)             221.95 Pm-3m'      1     2    
mGM4+(0,0,a)         123.345 P4/mm'm'   1     6    
mGM4+(a,a,a)         166.101 R-3m'      1     8    
mGM4+(0,a,a)         65.486 Cmm'm'      1     12   
mGM4+(0,a,b)         10.46 P2'/m'       1     24   
mGM4+(a,a,b)         12.62 C2'/m'       1     24   
mGM4+(a,b,c)         2.4 P-1            1     48   
mGM5+(0,0,a)         123.342 P4'/mm'm   1     6    
mGM5+(a,a,a)         166.97 R-3m        1     8    
mGM5+(0,a,a)         65.486 Cmm'm'      1     12   
mGM5+(0,a,b)         10.46 P2'/m'       1     24   
mGM5+(a,a,b)         12.58 C2/m         1     24   
mGM5+(a,b,c)         2.4 P-1            1     48   

The order parameters of a spinor multiplet are its bilinears <psi^dagger psi>:
the time-reversal-even part (antisymmetric square) holds the charge-like
multipoles and can drive a structural lowering; the time-reversal-odd part
(symmetric square) holds the magnetic multipoles. Rows m... are time-odd
irreps of the paramagnetic group Pm-3m1': subgroup = BNS number and symbol;
size = cell of the subgroup (of its translations without time reversal in the
rows m...), in parent primitive cells; index = number of domains. The
time-reversal-even identity irrep lowers nothing and is omitted; a repeated
irrep is listed once; coupled order parameters give intersections of these
subgroups.

Conventions and validation: ISOSUBGROUP (https://iso.byu.edu):
H. T. Stokes, S. van Orden and B. J. Campbell, "Tool for Generating
Isotropy Subgroups of Crystallographic Space Groups",
J. Appl. Cryst. 49, 1849-1853 (2016).

Conventions and validation: the magnetic isotropy subgroups of the ISOTROPY
Software Suite (H. T. Stokes, D. M. Hatch and B. J. Campbell, https://iso.byu.edu),
whose table they reproduce at every special k point of the 230 space groups;
BNS numbers and symbols of ISO-MAG (H. T. Stokes and B. J. Campbell, 2010).
```

How to read the output:

- **`* Irrep *`**: the irrep, its dimension and, if time reversal pairs or
  doubles it, the dimension n of the multiplet.
- **`* Bilinear order parameters *`**: V x conj(V) as single-valued Γ irreps,
  then its time-reversal-even and time-reversal-odd parts (labels with `m`).
- **Table**: the rows of `--parent` for every even irrep but the identity,
  then the rows of `crystod-mag --parent` for every odd irrep; `index` is the
  number of domains.
- **Kramers doublet** (n = 2): no structural lowering; all its rows are
  magnetic.

:::{dropdown} Details of the output
* `* Irrep *`: the double-valued irrep and its dimension; when time reversal
  pairs it with its complex conjugate or doubles it, the line says so and
  gives the dimension n of the multiplet.
* `* Bilinear order parameters *`: V x conj(V) as single-valued Γ irreps, the
  dimension in parentheses after every label and a multiplicity in front
  (the style of `--correlate-double-group`); then its time-reversal-even part
  (the antisymmetric square, n(n−1)/2 dimensions) and its time-reversal-odd
  part (the symmetric square, n(n+1)/2 dimensions, labels with `m`). A
  complex-conjugate pair is one entry under the pair label of `--parent`.
* The table: the rows of `crystod-group --parent SG --irrep IR` for every
  even irrep but the identity, then the rows of `crystod-mag --parent SG
  --irrep mIR` for every odd irrep with `m` in front of the label, each
  unchanged and each irrep once (2 mGM4+ gives the mGM4+ rows once). `index`
  is the number of domains, [G1' : H] (for an even row equal to [G : H]);
  coupled bilinears give intersections of these subgroups.
* A Kramers doublet (n = 2) has the identity alone as its even part (the
  line says `Kramers doublet: no structural lowering`), so all its rows are
  magnetic: -GM6+ of Pm-3m gives exactly the six mGM4+ rows of the
  ferromagnet.
:::

:::{dropdown} More examples: a pair closed by time reversal (`-GM4+` of R-3m)
Time reversal pairs the one-dimensional -GM4+ of R-3m with -GM5+ (a Kramers
doublet of two complex-conjugate irreps); the NOTE line is the one
`--correlate-double-group` prints at this k point:

```bash
crystod-group --parent R-3m --irrep -GM4+
```

```
...
* Irrep *
-GM4+: double-valued irrep, dimension 1; time reversal pairs it with -GM5+
  (multiplet dimension 2)
NOTE: Bradley & Cracknell (1972) number the two-dimensional irrep GM4+- and
      the pair GM5+-, GM6+- (Table 6.5); here the pair is -GM4+-, -GM5+- and
      the two-dimensional irrep -GM6+-

* Bilinear order parameters *
(-GM4+ + -GM5+) x conj(-GM4+ + -GM5+) = 2 GM1+(1) + 2 GM2+(1)
time-reversal even: GM1+(1) (Kramers doublet: no structural lowering)
time-reversal odd:  mGM1+(1) + 2 mGM2+(1)

* Order parameter directions and isotropy subgroups *
irrep                subgroup           size  index
mGM1+(a)             166.97 R-3m        1     2    
mGM2+(a)             166.101 R-3m'      1     2    
...
```
:::

:::{dropdown} How the decomposition is computed
With D(g) the matrices of the double-valued small irrep d on the coset
representatives g of G modulo the translations (spgrep's, the ones behind
the names of `crystod --spinor`) and P the point group:

$$
\iota = \frac{1}{|P|}\sum_{g} \operatorname{tr}\,D(g)\,D(g):\qquad
\iota = -1:\ V = d,\quad \iota = 0:\ V = d + d^{*},\quad \iota = +1:\ V = d + d .
$$

With χ_V(g) = tr_V D(g) and s_V(g) = tr_V D(g)² over the multiplet:

$$
\chi_{\mathrm{even}}(g) = \tfrac{1}{2}\left[\,|\chi_V(g)|^{2} - s_V(g)\,\right],\qquad
\chi_{\mathrm{odd}}(g) = \tfrac{1}{2}\left[\,|\chi_V(g)|^{2} + s_V(g)\,\right].
$$

s_V comes from the product of the matrices, not from a table entry of g², so
it holds the translation part of g² and does not depend on the SU(2) lift.
Both characters are decomposed into the single-valued Γ irreps of the ISO-IR
tables. The command stops with an internal error unless every multiplicity
is a non-negative integer and the dimensions add up to n(n−1)/2 and
n(n+1)/2. The partner of a pair is the double-valued irrep at k whose
characters are the complex conjugates, under its own name (`-GM5+`).
:::

:::{dropdown} Which k points, and what is refused
* Served: every double-valued irrep at Γ of the 230 space groups, and at
  every special point whose star has one arm with 2k a reciprocal-lattice
  vector (R and Γ of Pm-3m, every special point of P-1 or Pnma): 2328 irreps
  at 837 k points.
* A star of several arms (`--irrep -X6+` of Pm-3m: `the star of X in Pm-3m
  (No. 221) has 3 arms; ...`) and a k point not equivalent to −k (`-K4` of
  P3) are refused in one sentence: their bilinears also hold order
  parameters at the differences of the arms or at 2k, which are not
  computed yet.
* An unknown double-valued label lists the double-valued irreps at its k
  point; a label whose k point is not a special point of the group lists the
  special points.
* `--irrep=GM8+` without the bar keeps the message of an untabulated label
  and adds one line that names `-GM8+`.
* A double-valued irrep is analysed alone: a second `--irrep` value,
  `--order-parameter`, `--invariants`, `--secondary`, `--degree` and `--graph`
  are refused with a sentence that points to the single-valued irreps of the
  bilinear table; `--child`, `--kpoint` and the options of `--child` keep
  their own messages.
* Like the single-valued `--parent`, the command writes no file.
:::

:::{dropdown} Relation to `--jahn-teller` and `--product --antisymmetric`
For a level of half-integer spin the distortions that may couple to it to
first order are the antisymmetrized square {V²}, the time-reversal-even line
without the identity (allowed by symmetry, a necessary condition only).
`--jahn-teller` takes single-valued irreps only and refuses a double-valued
label (`"-GM8+" is a double-valued label; the point-group modes take
single-valued irreps only.`). `--product -GM8+ -GM8+ --sg Pm-3m --symmetric
--antisymmetric` (section 02-31) is a second route: for a pseudoreal irrep
(ι = −1, V = d) its antisymmetric square is the time-reversal-even line and
its symmetric square the time-reversal-odd line, without the `m`; the test
suite checks this for every pseudoreal irrep. For a complex or real irrep
(ι = 0, +1) `--product` squares d itself, not the multiplet V, so the lines
differ. Section 02-30 also checks the O_h results against a double group
built from SU(2) and the T_d results against their subduction from O_h.
:::

:::{dropdown} From Python (`crystod.group.spinor_bilinears`)
`crystod.group.spinor_bilinears(sg, irrep)` returns a `SpinorBilinears`
record: `space_group`, `space_group_number`, `irrep`, `kpoint`, `dimension`,
`indicator` (−1, 0, +1), `multiplet` (names), `multiplet_dimension`,
`product`, `even`, `odd` (tuples of `BilinearTerm` with `label`,
`dimension`, `multiplicity`; the odd labels without `m`), `notes` (the
Bradley & Cracknell remarks) and `identity`. The rows come from
`crystod.group.isotropy_subgroups` and `crystod.mag.magnetic_isotropy_subgroups`.
Errors are `ValueError` with the message of the command. No MCP tool wraps it.

```python
>>> from crystod import group
>>> r = group.spinor_bilinears("Pm-3m", "-GM8+")
>>> [(t.label, t.multiplicity) for t in r.even], [(t.label, t.multiplicity) for t in r.odd]
([('GM1+', 1), ('GM3+', 1), ('GM5+', 1)], [('GM2+', 1), ('GM4+', 2), ('GM5+', 1)])
>>> group.spinor_bilinears("R-3m", "-GM4+").multiplet
('-GM4+', '-GM5+')
```
:::

## 02-31. Direct products with double-valued irreps (`--product`)

*Example directory: `example/02-31_spinor_product` (testsuite section 02-31)*

Which single-valued operators connect two spin-orbit levels, and what does
spin 1/2 times an orbital irrep give? A factor of `--product` may be a
double-valued irrep: `-GM8-` with `--sg`, a row of `--table --pg PG --spinor`
(`E1/2g` or `-GM6+`) with `--pg`.

:::{dropdown} Notation of the factors and the parity rule
A factor of `--product` may be a double-valued (spinor) irrep. With `--sg` it
is written with the bar of `crystod --spinor` and `--correlate-double-group`
(`-GM8-`, `-R6+`, `-X6+`); with `--pg` it is a row of `--table --pg PG
--spinor` (section 02-14), by its Mulliken name or its Bethe notation
(`E1/2g` or `-GM6+`, the bracket form `E1/2g [-GM6+]`). Single- and
double-valued factors mix and any number of factors is allowed: an even
number of double-valued factors gives single-valued irreps, an odd number
double-valued ones. This answers which single-valued operators connect two
spin-orbit levels (selection rules of a spinor transition), what a
spin-1/2 times an orbital irrep gives, and what two spin-orbit levels give
together.
:::

```{seealso}
**Theory:** [Direct products with double-valued irreps](theory-representations.md#direct-products-with-double-valued-irreps) —
one SU(2) lift for all factors, the parity rule, the unitary double group
without time reversal, the squares from the matrices, and the checks.
```

| Input | Command | Output |
|---|---|---|
| space group and double-valued irreps | `crystod-group --product -GM8- -GM7+ --sg Pm-3m` | terminal: the blocks of `--product --sg`, the terms single- or double-valued |
| the same, written with `=` | `crystod-group --product="-GM8- -GM7+" --sg Pm-3m` | the same output |
| the squares of one double-valued irrep | `crystod-group --product -GM8+ -GM8+ --sg Pm-3m --symmetric --antisymmetric` | terminal: the product, `[ ]` and `{ }` |
| a single-valued irrep times spin 1/2 | `crystod-group --product R4+ -GM6+ --sg Pm-3m` | terminal: the line of `R4+` in `--correlate-double-group` |
| point group and rows of its double table | `crystod-group --product E1/2g G3/2u --pg m-3m` | terminal: the blocks of `--product --pg` |

### 02-31-A. Space-group irreps (`--sg`)

The product G8⁻ x G7⁺ of the double group O_h (Koster et al.:
Γ7 x Γ8 = Γ3 + Γ4 + Γ5, the parities multiplied):

```bash
crystod-group --product -GM8- -GM7+ --sg Pm-3m
```

```
* Space group *
Pm-3m (No. 221)

* K points (primitive basis) *
GM: (0, 0, 0)   star of 1 arm(s)

* Direct product (full space-group irreps) *
-GM8- x -GM7+ = GM3- + GM4- + GM5-

* Dimension check (star size x small dim) *
4 x 2 = 8 -> 2 + 3 + 3 = 8

Double-valued irreps: the small irreps of spgrep with one SU(2) lift per
operation (the names of crystod --spinor); every reduction is checked by the
dimensions and by the orthonormality of the induced characters (no DIRPRO
cross-validation for double-valued irreps).
```

How to read the output:

- **`* Direct product *`**: the terms with their multiplicities; an even
  number of double-valued factors gives single-valued terms, an odd number
  double-valued ones.
- **`* Dimension check *`**: the product of the factor dimensions and the sum
  over the terms.
- **Last paragraph**: no DIRPRO cross-validation for double-valued irreps.

:::{dropdown} Details of the output
The blocks are those of `--product --sg` (section 02-01). The last paragraph
replaces the DIRPRO line of the single-valued products: DIRPRO serves
single-valued irreps only, so the double-valued products are not
cross-validated against it.

- `* K points (primitive basis) *`: the stars of the factors and of the
  terms. A term at a k point that ISO-IR does not tabulate as a special point
  (a point on a line) is marked `[non-tabulated]` and named as
  `crystod-group --table --sg SG --kpoint ...` names it (`-M5+ x K1` of
  P6/mmm gives `-LD5`).
- `* Direct product (full space-group irreps) *`: the terms with their
  multiplicities (`3 -GM8-`; a space separates a multiplicity from a bar
  label). A `NOTE:` line is the Bradley & Cracknell remark that
  `--correlate-double-group` prints for the k point of a double-valued term
  or factor.
- `* Dimension check (star size x small dim) *`: the product of the factor
  dimensions and the sum over the terms.
- `* Symmetric square *`, `* Antisymmetric square *`: the characters
  (χ(g)² ± χ(g²))/2 of one double-valued irrep, χ(g²) from the trace of its
  matrices D(g)².
:::

:::{dropdown} More examples: squares, spin 1/2, stars of several arms, a complex irrep
The squares of the quartet -GM8+ (j = 3/2):

```bash
crystod-group --product -GM8+ -GM8+ --sg Pm-3m --symmetric --antisymmetric
```

```
* Space group *
Pm-3m (No. 221)

* K points (primitive basis) *
GM: (0, 0, 0)   star of 1 arm(s)

* Direct product (full space-group irreps) *
-GM8+ x -GM8+ = GM1+ + GM2+ + GM3+ + 2GM4+ + 2GM5+

* Dimension check (star size x small dim) *
4 x 4 = 16 -> 1 + 1 + 2 + 2x3 + 2x3 = 16

* Symmetric square (full space-group irreps) *
[-GM8+ x -GM8+] = GM2+ + 2GM4+ + GM5+
dimension: 10 = 1 + 2x3 + 3

* Antisymmetric square (full space-group irreps) *
{-GM8+ x -GM8+} = GM1+ + GM3+ + GM5+
dimension: 6 = 1 + 2 + 3
...
```

In the notation of the double group O these are {Γ8²} = Γ1 + Γ3 + Γ5 and
[Γ8²] = Γ2 + 2Γ4 + Γ5 (braces for the antisymmetric part, brackets for the
symmetric part, as printed here), and the
time-reversal-even and -odd bilinears of `crystod-group --parent Pm-3m
--irrep -GM8+` (section 02-30): -GM8+ is pseudoreal, and the
antisymmetric square of a pseudoreal irrep is the time-reversal-even part.
For the Kramers doublets -GM6+ and -GM7+ the antisymmetric square is GM1+ and
the symmetric square GM4+.

A single-valued irrep times the spin-1/2 irrep -GM6+ is the line of that
irrep in `crystod-group --correlate-double-group --sg Pm-3m` (section 02-10),
`R4+ -> -R6+ + -R8+`:

```
R4+ x -GM6+ = -R6+ + -R8+
```

Stars of several arms follow the wave-vector rule of section 02-01: -X6+ x
-X6+ of Pm-3m lives at the stars of k_a + k_b of the three arms of X (Γ and
M), and the dimension check counts the star size times the small dimension:

```
-X6+ x -X6+ = GM1+ + GM3+ + 2GM4+ + GM5+ + M1+ + M2+ + M3+ + M4+ + 2M5+

* Dimension check (star size x small dim) *
6 x 6 = 36 -> 1 + 2 + 2x3 + 3 + 3 + 3 + 3 + 3 + 2x6 = 36
```

A complex double-valued irrep is a factor of its own; time reversal is not
applied, so its conjugate partner is not added (P4: -GM5 x -GM5 = GM3). Its
squares are those of the irrep itself, and a note says where the bilinears
of its time-reversal multiplet are (section 02-30):

```bash
crystod-group --product -GM5 -GM5 --sg P4 --symmetric --antisymmetric
```

```
* Space group *
P4 (No. 75)

* K points (primitive basis) *
GM: (0, 0, 0)   star of 1 arm(s)

* Direct product (full space-group irreps) *
-GM5 x -GM5 = GM3
note: -GM5 is of complex type and is a factor alone, without its conjugate
      (time reversal is not applied); --pg takes a complex-conjugate pair row
      of --table --spinor as one factor D+D*
NOTE: the complex-conjugate pairs are ordered after the single-valued ISO-IR
      labels; Bradley & Cracknell (1972) Tables 6.5 and 6.14 number them
      inconsistently
...
* Symmetric square (full space-group irreps) *
note: -GM5 is of complex type; the square is that of -GM5 itself (time
      reversal is not applied; crystod-group --parent SG --irrep -GM5 gives
      the bilinears of its time-reversal multiplet; --pg squares a pair row
      D+D*, and --symmetric of a single-valued --sg irrep squares D+D*)
[-GM5 x -GM5] = GM3
dimension: 1 = 1
...
```
:::

### 02-31-B. Point-group rows (`--pg`)

Rows of the double table of a point group are multiplied with `--pg`:

```bash
crystod-group --product E1/2g G3/2u --pg m-3m
```

```
* Point group *
m-3m

* Direct product *
E1/2g*G3/2u

* Result *
 1(Eu) + 1(T1u) + 1(T2u)

Double group: the rows and columns of --table --pg m-3m --spinor (time
reversal not applied); reference for the 32 double point groups: G. F. Koster,
J. O. Dimmock, R. G. Wheeler and H. Statz, Properties of the Thirty-Two Point
Groups (MIT Press, 1963).
```

How to read the output:

- **Terms**: rows of `--table --pg PG --spinor`; `--show-irrep-table` prints
  that table before the product.
- **Pair rows** (`E1/2` of 4): one factor D+D*; one member alone (`-GM5`) is
  refused.
- **Last paragraph**: the table used and, for the 32 crystallographic groups,
  the reference (Koster et al. 1963).

:::{dropdown} More examples: the squares of a pair row
```bash
crystod-group --product E1/2 E1/2 --pg 4 --symmetric --antisymmetric
```

```
* Point group *
4

* Direct product *
E1/2*E1/2

* Result *
 2(A) + 1(E)
note: E1/2 is a complex-conjugate pair row and is one factor D+D* (time
      reversal is not applied); with --sg each member of the pair is a factor
      alone

* Symmetric square *
[E1/2 x E1/2] = A + E
dimension: 3 = 1 + 2

* Antisymmetric square *
{E1/2 x E1/2} = A
dimension: 1 = 1
...
```
:::

:::{dropdown} Details of the output
* The blocks are those of `--product --pg` (sections 02-01 and 02-02); the
  terms are rows of `--table --pg PG --spinor`. `--show-irrep-table` prints
  that double-group table before the product.
* A complex-conjugate pair row of the table (`E1/2` of 4, `-GM5/-GM6` in
  Bethe notation) is one entity, as in the table: a factor, a term (with the
  norm of the pair) and the squares of the pair row. One member alone
  (`-GM5`) is refused with the name of its pair row.
* The last paragraph names the table and, for the 32 crystallographic
  groups, the reference: G. F. Koster, J. O. Dimmock, R. G. Wheeler and H.
  Statz, *Properties of the Thirty-Two Point Groups* (MIT Press, 1963). For
  the icosahedral, pentagonal, decagonal, octagonal and dodecagonal groups
  and the axial groups of section 02-37 it says that every reduction is
  checked by the dimensions.
* The point groups served are the 129 groups with a double table
  ([Point groups](crystod-group-noncrystallographic.md#point-groups)): `--product E1/2 E1/2 --pg 72` gives
  A1 + A2 + E1. The point groups of linear molecules keep the refusal of
  `--product`.
:::

:::{dropdown} How the products are computed
The double-valued irreps with `--sg` are spgrep's small irreps of the double
space group, with one SU(2) matrix per coset representative modulo the
translations, the matrices behind the names of `crystod --spinor`. All factors and all candidate terms use the same lift: the SU(2)
matrices of the operations of the primitive cell, and an operation carried
to the representative of its coset multiplies the character by the Bloch
phase of the translation and by the sign of U. The full space-group
characters of every factor are induced from its little group over the
coset representatives of its star; the product character is decomposed over
the full irreps of every star k_a + k_b (+ k_c ...) with the reduction
formula, the candidates being the single-valued irreps (even number of
double factors) or the double-valued ones (odd number). The candidate
characters are checked to be orthonormal before they are used, and the
command stops with an internal error unless every multiplicity is a
non-negative integer and the dimensions add up; it never prints a
non-integer result.

The squares use the matrices:

$$
\chi_{[\,]}(g) = \tfrac{1}{2}\left[\chi(g)^{2} + \operatorname{tr} D(g)^{2}\right],\qquad
\chi_{\{\,\}}(g) = \tfrac{1}{2}\left[\chi(g)^{2} - \operatorname{tr} D(g)^{2}\right].
$$

With `--pg` the characters are the columns
of `--table --spinor` and χ(g²) is read from the column of g² (the power
map of the double group).
:::

:::{dropdown} Time reversal and complex irreps
The decomposition is that of the unitary double group: time reversal is not
applied, as in the single-valued products of `--product --sg`, where a
complex irrep is a factor of its own. The two forms differ in what a complex
irrep is, and so in the numbers:

| | `--sg` | `--pg` |
|---|---|---|
| a complex irrep D | a factor alone: `-GM5 x -GM5` of P4 = `GM3` | the pair row D + D* of `--table --spinor` is one factor: `E1/2 x E1/2` of 4 = ` 2(A) + 1(E)` |
| the squares of D | of D itself: `[-GM5 x -GM5] = GM3`, `{-GM5 x -GM5} = (none)` | of the pair row: `[E1/2 x E1/2] = A + E`, `{E1/2 x E1/2} = A` |
| the single-valued squares (section 02-02) | of the real form D + D* | of the pair row |

For P4 and 4 with D = -GM5: (D + D*) x (D + D*) = D x D + D* x D* +
2 D x D* = (GM3 + GM4) + 2 GM1, which is 1(E) + 2(A) of 4 (E = GM3GM4); the
`--sg` result is the term D x D = GM3 alone. The printed outputs say this in a `note:` line: with `--sg` under
the product for every complex factor (P4 -GM5, P3 -K4, -L4+ of Fm-3m) and
under its squares, with `--pg` under the result for every pair row. A
complex double-valued irrep may give complex terms: `-K4 x -K4` of P3 lives
at 2K = −K and gives `KA3`. The squares of a real double-valued irrep
(ι = +1) are also those of the irrep itself. The bilinears of the
time-reversal multiplet are those of `--parent SG --irrep` (section 02-30).
:::

:::{dropdown} Which k points, and what is refused
* Products: any special k points of the 230 space groups, stars of one or
  several arms (X and M of Pm-3m, L of Fm-3m), k not equivalent to −k, and
  terms on non-tabulated stars. Each product is checked by the orthonormality
  of its candidate characters and by the dimensions.
* Squares (`--symmetric`, `--antisymmetric`) of a double-valued irrep: Γ and
  the one-arm k points with k = −k. A star of several arms or a k point not
  equivalent to −k is refused in one sentence:

```
ERROR: the star of X in Pm-3m (No. 221) has 3 arms; the symmetric and antisymmetric squares of a double-valued irrep are supported at Gamma and at one-arm k points with k = -k.
```

* An unknown double-valued label lists the double-valued irreps at its k
  point; a label whose k point is not a special point lists the special
  points; a lower-case label is refused with its capital spelling.
* With `--pg`: an unknown double-valued name lists the double-valued rows and
  their Bethe notation; a bracket form whose parts disagree and one member
  of a pair row are refused; `--symmetric` with two different rows asks for
  two identical ones.
* `--show-irrep-table` is refused with `--sg`, as for single-valued
  products.
* `--jahn-teller`, `--multiplet` and the other point-group modes keep their
  refusal of a double-valued label.
* A value that starts with `-` is read as an irrep, also after an
  abbreviation of the option (`--prod -GM8- -GM7+`). Written with `=`, the
  values are quoted together: `--product="-GM8- -GM7+"`.
:::

:::{dropdown} Validation
* The multiplication table of the double group O (Koster et al. 1963) with the parities multiplied, 76 products, in both forms (`--sg
  Pm-3m` and `--pg m-3m`), and the squares of Γ6, Γ7 and Γ8.
* Over the 230 space groups (the gated sweep of testsuite section 02-31,
  `CRYSTOD_SPINOR_PRODUCT_SWEEP=1`): 5171 products of double-valued irreps,
  commutative; 198 associativity checks of three factors; every
  single-valued irrep at every special point times D(1/2) against
  `--correlate-double-group` (5408); the squares of every pseudoreal
  double-valued irrep at Γ and at the one-arm k = −k points against the
  even and odd parts of section 02-30 (831).
* 60 point groups (the 32 crystallographic groups, `235`, `m-3-5` and the
  26 pentagonal, decagonal, octagonal and dodecagonal groups): 4836 products
  of two rows, commutative, and for the 32 crystallographic groups 893
  products and squares against the `--sg` route at Γ of the reference space
  group of the Bethe notation. Of the 69 axial groups of order 7 to 18, the
  double-valued products are checked for 72 only (E1 x E1/2 and E1/2 x E1/2
  with both squares, whole outputs pinned in testsuite section 02-37).
* There is no cross-validation against DIRPRO, which serves single-valued
  irreps only.
:::

:::{dropdown} From Python (`crystod.group.spinor_direct_product`)
`crystod.group.spinor_direct_product(irreps, sg=None, pg=None,
symmetric=False, antisymmetric=False)` takes exactly one of `sg` and `pg`
and returns a `SpinorProduct` record: `group`, `kind` (`space group` or
`point group`), `factors`, `double_valued` (whether the terms are
double-valued), `dimension`, `terms`, `symmetric`, `antisymmetric` (tuples of
`ProductTerm` with `label`, `dimension`, `multiplicity`) and `notes` (the
Bradley & Cracknell remarks). Errors are `ValueError` with the message of
the command. No MCP tool wraps it.

```python
>>> from crystod import group
>>> p = group.spinor_direct_product(["-GM8-", "-GM7+"], sg="Pm-3m")
>>> [(t.label, t.dimension, t.multiplicity) for t in p.terms]
[('GM3-', 2, 1), ('GM4-', 3, 1), ('GM5-', 3, 1)]
```
:::

## 02-32. Double-group character tables of the little group (`--table --sg --kpoint --spinor`)

*Example directory: `example/02-32_spinor_little_group_table` (testsuite section 02-32)*

Which double-valued irreps can a band with spin-orbit coupling have at k,
and what does time reversal add? With `--spinor`, `--table --sg SG --kpoint K`
adds the characters of the double-valued small irreps of the little group of
k and Herring's case of each.

:::{dropdown} What the command prints
With `--spinor`, `--table --sg SG --kpoint K` prints after the character table
of the little group of k
([section 02-01-D](#02-01-d-character-tables-for-space-groups---table---space-group))
the characters of its **double-valued (spinor) small irreps**, to which the
bands of a calculation with spin-orbit coupling belong, on the same columns,
and then the effect of time reversal on each of them. The rows carry the
names of `crystod --spinor` and `--correlate-double-group`
([section 02-10](#02-10-spin-orbit-compatibility---correlate-double-group));
every column is an operation of the space group lifted to SU(2) by the rule
read off its printed symbol, so that a character can be checked by hand. The
output without `--spinor` is unchanged and is the first part of the output
with it, byte for byte. `--kpoint` also takes the name of a special point
(`R`, `GM`, or a -k partner star such as `KA`), with and without `--spinor`.
:::

```{seealso}
**Theory:** [Double-group character tables of the little group of k](theory-representations.md#double-group-character-tables-of-the-little-group-of-k) —
the factor system, the lift rule, why a barred operation has the opposite
character, Herring's test for spin 1/2 and the case where -k is not in the
star of k.
```

| Input | Command | Output |
|---|---|---|
| space group, k point by its coordinates | `crystod-group --table --sg Pm-3m --kpoint 0 1/4 0 --spinor` | terminal: the table of `--table --sg`, `* Double-group Character Table *`, `* Time reversal *` |
| space group, special point by its name | `crystod-group --table --sg Pm-3m --kpoint R --spinor` | the same as `--kpoint 0.5 0.5 0.5 --spinor` |
| the single-valued table at a named point | `crystod-group --table --sg Pm-3m --kpoint R` | the same as `--kpoint 0.5 0.5 0.5` |

```bash
crystod-group --table --sg Pm-3m --kpoint 0 1/4 0 --spinor
```

```
* Space group *
Pm-3m (221)

* k-point (primitive) *
 DT [0.0, 0.25, 0.0]

* Character Table *
little group: P4mm (99)
table:
              irrep  1  2_010  4^+_010  4^-_010  m_100  m_001  m_101  m_-101
irrep_1(1) = DT1(1)  1      1        1        1      1      1      1       1
irrep_2(1) = DT4(1)  1      1        1        1     -1     -1     -1      -1
irrep_3(2) = DT5(2)  2     -2        0        0      0      0      0       0
irrep_4(1) = DT2(1)  1      1       -1       -1      1      1     -1      -1
irrep_5(1) = DT3(1)  1      1       -1       -1     -1     -1      1       1

* Double-group Character Table *
table:
               irrep  1  2_010  4^+_010  4^-_010  m_100  m_001  m_101  m_-101
irrep_1(2) = -DT6(2)  2      0    1.414    1.414      0      0      0       0
irrep_2(2) = -DT7(2)  2      0   -1.414   -1.414      0      0      0       0
columns: every operation with the SU(2) matrix exp(-i theta n.sigma/2) of its
rotation (angle and axis of its symbol); the barred operation has the opposite
characters

* Time reversal *
irrep    case  degenerate set
-DT6(2)  a     -DT6(2)
-DT7(2)  a     -DT7(2)
```

How to read the output:

- **Blocks up to `* Character Table *`**: those of `--table --sg` without
  `--spinor`.
- **`* Double-group Character Table *`**: the same columns; the names are
  those of `--correlate-double-group` (`-DT6`).
- **Columns**: the operation of the symbol with one SU(2) matrix; the barred
  operation, not printed, has the opposite character.
- **`* Time reversal *`**: Herring's case `a`, `b` or `c` and the degenerate
  set with its total dimension.

:::{dropdown} Details of the output
* The blocks up to `* Character Table *` are those of `--table --sg`
  without `--spinor`. `* Double-group Character Table *` has the same
  layout, the same columns in the same order and the same number format;
  `irrep_N` numbers the double-valued irreps in the order of spgrep, and
  `-DT6` is the name of `--correlate-double-group`.
* A column is the operation g of its symbol together with one SU(2) matrix
  U(g) (dropdown "The lift rule"); the column of the barred operation, g
  followed by a rotation by 2π, is not printed and has the opposite
  character. At 4^+_010 the characters are ±√2 = ±2 cos(π/4), the trace of
  U for a rotation by π/2.
* The legend line and, where the names differ from Bradley & Cracknell
  (1972), the `NOTE:` lines of `crystod --spinor` follow the rows.
* `* Time reversal *` gives Herring's case of each double-valued irrep:
  `a` (time reversal adds nothing, the irrep is its own Kramers partner),
  `b` (the irrep is doubled: `-S3/-S3(4)` of Pnma), `c` (the irrep is
  degenerate with another one at the same k: `-GM5/-GM6(2)` of P4). The last
  column is the set of degenerate irreps with its total dimension, the
  dimension of a band level with spin-orbit coupling and time reversal.
* When -k is not in the star of k, `* Time reversal *` is one line instead:
  each irrep at k is degenerate with one at -k, which is another star.
* How the double-valued irreps of two special points connect along a line:
  `--correlate-kpath --sg SG --kpoint K0 K1 --spinor` ([section 02-33](#02-33-compatibility-relations-of-double-valued-irreps---correlate---correlate-kpath---spinor)).
:::

:::{dropdown} More examples: a complex pair at Γ of P4; -k not in the star
A complex double-valued irrep of P4 at Γ, paired by time reversal:

```bash
crystod-group --table --sg P4 --kpoint GM --spinor
```

```
...
* Double-group Character Table *
table:
               irrep  1  2_001          4^+_001          4^-_001
irrep_1(1) = -GM6(1)  1   0+1j   0.7071+0.7071j   0.7071-0.7071j
irrep_2(1) = -GM5(1)  1   0-1j   0.7071-0.7071j   0.7071+0.7071j
irrep_3(1) = -GM7(1)  1   0+1j  -0.7071-0.7071j  -0.7071+0.7071j
irrep_4(1) = -GM8(1)  1   0-1j  -0.7071+0.7071j  -0.7071-0.7071j
columns: every operation with the SU(2) matrix exp(-i theta n.sigma/2) of its
rotation (angle and axis of its symbol); the barred operation has the opposite
characters
NOTE: the complex-conjugate pairs are ordered after the single-valued ISO-IR
      labels; Bradley & Cracknell (1972) Tables 6.5 and 6.14 number them
      inconsistently

* Time reversal *
irrep    case  degenerate set
-GM6(1)  c     -GM5/-GM6(2)
-GM5(1)  c     -GM5/-GM6(2)
-GM7(1)  c     -GM7/-GM8(2)
-GM8(1)  c     -GM7/-GM8(2)
```

At the K point of P3, -K is not in the star of K, and the block reads

```
* Time reversal *
-k is not in the star of K: every irrep at K is degenerate with one at -k
(KA), and time reversal adds nothing at K.
```
:::

:::{dropdown} The lift rule (which SU(2) matrix a column is)
Every column uses the SU(2) matrix of the rotation named by its symbol, with
θ the angle and n the unit vector along the Cartesian direction [uvw] of the
symbol (the direction of the conventional cell, as in section 02-01-D):

$$
U(\mathbf n,\theta) = \exp\!\left(-\tfrac{i}{2}\theta\,\mathbf n\cdot\boldsymbol\sigma\right)
= \cos\tfrac{\theta}{2}\,\mathbb 1 - i\sin\tfrac{\theta}{2}\,\mathbf n\cdot\boldsymbol\sigma .
$$

| symbol | θ | U |
|---|---|---|
| `1`, `-1` | 0 | 1 |
| `n^+_uvw` | +2π/n | cos(π/n) 1 − i sin(π/n) n·σ |
| `n^-_uvw` | −2π/n | cos(π/n) 1 + i sin(π/n) n·σ |
| `2_uvw` | π | −i n·σ |
| `m_uvw`, `-n^±_uvw` | that of the proper part (`2_uvw`, `n^±_uvw`) | the U of the proper part |

Inversion commutes with every rotation and acts trivially on the spin, so an
improper operation takes the U of its proper part, the rotation det(R) R.
The character of the column is tr D(g) for that U; the barred operation (the
same g with −U) has the character −tr D(g) in every double-valued irrep. The
identity column is the dimension.

The irreps themselves are computed by spgrep with its own SU(2) matrices;
where the matrix stored for an operation is −U of the rule, the characters
of that column are multiplied by −1. Both tables take the same coset
representatives; that the stored translations are those of the columns is
asserted. That the rule gives an element of SU(2) whose rotation is the
operation (R_ij = ½ tr(σ_i U σ_j U†) = det(R) R in Cartesian coordinates) is
asserted at run time for every operation lifted; the gated sweep of
testsuite section 02-32 exercises the assertion on every operation of the
230 space groups.
:::

:::{dropdown} Time reversal: Herring's cases a, b and c
For spin 1/2 the time-reversal operator squares to −1, and Herring's test
reads

$$
\frac{1}{|G_\mathbf k/T|}\sum_{g:\;R_g\mathbf k\equiv-\mathbf k}\chi\!\left(g^2\right)
= \begin{cases} -1 & \text{case a: no extra degeneracy} \\
+1 & \text{case b: the irrep is doubled} \\
0 & \text{case c: paired with another irrep at k} \end{cases}
$$

over the coset representatives g of the space group (modulo translations)
that send k to −k; g² is a double-group element whose SU(2) matrix is U(g)²,
and χ(g²) is evaluated at the column of its rotation with the Bloch phase of
the lattice difference and the sign between U(g)² and the U of that column.
The signs are the opposite of the single-valued test. In case c the partner
is the irrep whose characters are conj(χ(g₀⁻¹ h g₀)) for one g₀ that sends k
to −k; it is found by its characters and must be another irrep at k (for a
and b it is the irrep itself). The `degenerate set` column writes the set
(`-LD4/-LD5(2)` for case c, `-S3/-S3(4)` for case b) with its total
dimension; both rows of a pair show the same set.

Whenever k ≡ −k the sum runs over the little group and the case is the
Frobenius-Schur indicator of the irrep (−1 → a, +1 → b, 0 → c); at Γ and at
the one-arm points with k ≡ −k this is the indicator of the bilinears of
[section 02-30](#02-30-isotropy-subgroups-of-the-bilinears-of-a-double-valued-irrep---parent). In a centrosymmetric group and at a
time-reversal-invariant k every degenerate set has even dimension (Kramers).
When no operation sends k to −k (−k is not in the star), the test does not
apply: the irreps at k and at −k form the degenerate sets, and the line names
the star of −k when it has a name (`KA` for K of P3).
:::

:::{dropdown} Which k points, and what is refused
* All 230 space groups, and any k given by three coordinates in the
  primitive basis: special points, points on lines and planes, general
  points.
* Coordinates within 1e-6 of a fraction with a denominator up to 48 are
  snapped onto it before either table is built, with and without `--spinor`
  (`0.333333` is 1/3), so that both tables belong to one little group;
  `nan` and `inf` are refused with
  `ERROR: --kpoint takes three finite coordinates (primitive basis).`
* A name is accepted where `--correlate-double-group` accepts it: the
  special points of the group and the -k partner stars (`KA`). A line name
  (`DT`) and an unknown name stop with the message of
  `--correlate-double-group`, which lists the special points and asks for
  coordinates:

```
ERROR: k point "DT" is not tabulated for space group Pm-3m (No. 221); only the special points are (not symmetry lines, planes or general points).
Available k points (primitive basis): GM (0, 0, 0), R (1/2, 1/2, 1/2), X (0, 1/2, 0), M (1/2, 1/2, 0)
A point on a symmetry line or plane is given by its three coordinates, e.g. --kpoint 0 1/4 0.
```

* An irrep label given as k (`--kpoint R4+`) names its k point; `--table
  --sg --spinor` without `--kpoint` gets the error of `--table --sg`.
  `--basis`, `--coset` and `--generate-basis` with `--sg` take the same names
  (the coordinates of the arm this table prints).
* `--spinor` is accepted with `--table --pg`, `--table --sg --kpoint`,
  `--ligand-field`, `--correlate` and `--correlate-kpath` (section 02-33);
  in any other mode it stops with one sentence (exit 2).
:::

:::{dropdown} Validation
* Prefix parity: the output without `--spinor` is the beginning of the output
  with it, byte for byte; the double table has the header symbols of the
  single-valued one, one value per column, and rows numbered 1, 2, ....
* Over the 230 space groups (the gated sweep of testsuite section 02-32,
  `CRYSTOD_SPINOR_TABLE_SWEEP=1`): every tabulated special point and one point
  on every tabulated line, 2573 k points with 5980 double-valued irreps;
  orthonormality and Σ dim² = order of the little co-group at each; the lift
  rule on every operation of every group (2609). The test builds U from the
  printed Seitz symbol and the conventional cell with its own code (not with
  the module's lift) and checks two things with it. At each of the 15059
  columns, U is ± the SU(2) matrix that spgrep stores for the operation, and
  every printed character is spgrep's character times that sign (this checks
  the sign of every column, the twofold rotations and mirrors included). For
  each of the 9684 single-valued irreps A at those k, χ_A(g) tr U(g) reduced
  over the printed double-valued rows gives the multiplicities of
  `--correlate-double-group` name by name (tr U vanishes on the twofold
  rotations and mirrors, so this part checks the names and the columns with
  θ < π);
  2584 irreps in case a, 417 in case b, 2200 in
  case c and 312 k points where −k is not in the star, whose 779 irreps have
  no Herring case (2584 + 417 + 2200 + 779 = 5980); even degenerate sets in
  the centrosymmetric groups and at the time-reversal-invariant k; the case
  equal to the indicator of section 02-30 at the 2328 irreps of one-arm
  points with k ≡ −k.
* k off R of Pm-3m, K of P6_3/mmc, L of Fm-3m and L of R-3m by 1e-7, 5e-7,
  1e-6, 5e-6, 1e-5 and 1e-4: no traceback, and the two tables have the same
  columns.
* Γ of the reference space group of the Bethe notation of each of the 32
  point groups against the double tables of
  [section 02-14](#02-14-double-group-tables-of-the-point-groups---table---spinor):
  every column equals an unbarred column of the point-group table (a pair
  row as the sum of its two irreps), with the class sizes, and the characters
  are class functions of the double group. In Pm-3m, −GM6+ at Γ is the
  spin-1/2 representation itself: its characters are tr U.
* There is no comparison with an external program; the double-valued
  tables of the Bilbao Crystallographic Server were not consulted.
:::

:::{dropdown} From Python (`crystod.group.spinor_little_group_table`)
`crystod.group.spinor_little_group_table(space_group, kpoint)` takes a space
group (symbol or number) and a k point (three coordinates or a name) and
returns a `SpinorTable` record: `space_group`, `kpoint`, `k_label`,
`operations` (the Seitz symbols of the columns), `rotations`, `translations`,
`su2` (the matrices U of the lift rule), `irreps` (`SpinorIrrep` with
`index`, `name`, `dimension`, `characters`, `case`, `partner`,
`degenerate_dimension`), `minus_k_in_star`, `minus_k_name` and `notes`.
`format_spinor_spacegroup_table(space_group, kpoint)` returns the text of
the command. Errors are `ValueError` with the message of the command. No MCP
tool wraps it.

```python
>>> from crystod import group
>>> t = group.spinor_little_group_table("Pm-3m", "R")
>>> [(r.name, r.dimension, r.case) for r in t.irreps][:2]
[('-R6+', 2, 'a'), ('-R6-', 2, 'a')]
```
:::

## 02-33. Compatibility relations of double-valued irreps (`--correlate`, `--correlate-kpath`, `--spinor`)

*Example directory: `example/02-33_spinor_compatibility` (testsuite section 02-33)*

What does a spin-orbit level become in a subgroup, and how do the bands of a
calculation with spin-orbit coupling connect along a line? With `--spinor`,
`--correlate --pg G --subgroup H` and `--correlate-kpath --sg SG --kpoint K0
[K1]` also list the double-valued irreps.

:::{dropdown} What `--spinor` adds
With `--spinor`, the point-group correlation table of `--correlate --pg G
--subgroup H` and the compatibility relations of `--correlate-kpath --sg SG
--kpoint K0 [K1]` also list the **double-valued (spinor) irreps**: what a
spin-orbit level of G becomes in a subgroup (a site distortion of an ion with
spin-orbit coupling), and how the bands of a calculation with spin-orbit
coupling connect along a symmetry line. The output without `--spinor` is
unchanged and stays inside the output with it: the double-valued part is one
more block (point groups) or more rows under every line (k paths). The
names are those of `--table --pg PG --spinor`
([section 02-14](#02-14-double-group-tables-of-the-point-groups---table---spinor))
and of `crystod --spinor` and `--correlate-double-group`
([section 02-10](#02-10-spin-orbit-compatibility---correlate-double-group)).
:::

```{seealso}
**Theory:** [Subduction of double-valued irreps](theory-representations.md#subduction-of-double-valued-irreps) —
one SU(2) matrix for every element in both groups, the restriction to a
subgroup and to the little group of a line, and the relation to the
single-valued relations times D(1/2).
```

| Input | Command | Output |
|---|---|---|
| point group and a subgroup type | `crystod-group --correlate --pg m-3m --subgroup 4/mmm --spinor` | terminal: the blocks of `--correlate --pg`, then `* Double-group correlation table *` before the closing note |
| a point group with a fivefold or tenfold axis (an icosahedral quasicrystal and its approximant) | `crystod-group --correlate --pg m-3-5 --subgroup m-3 --spinor` | the same, after the exact single-valued table |
| an octagonal or dodecagonal point group | `crystod-group --correlate --pg 8/mmm --subgroup 4/mmm --spinor` | the same, one column per orientation (section 02-35) |
| space group and two special points | `crystod-group --correlate-kpath --sg Pm-3m --kpoint GM X --spinor` | terminal: the blocks of `--correlate-kpath`, with the double-valued rows under every line |
| space group and one special point | `crystod-group --correlate-kpath --sg Pm-3m --kpoint GM --spinor` | the same for every line from GM |

### 02-33-A. Point groups

```bash
crystod-group --correlate --pg m-3m --subgroup 4/mmm --spinor
```

```
* Point group *
m-3m (order 48)

* Subgroup *
4/mmm (order 16, index 3): 1 inequivalent orientation
  4/mmm (4 || z): 3 conjugate subgroups; C2' = 2_x, 2_y; C2'' = 2_[110], 2_[1-10]

* Correlation table *
irrep  4/mmm (4 || z)
A1g    A1g
A2g    B1g
Eg     A1g + B1g
T1g    A2g + Eg
T2g    B2g + Eg
A1u    A1u
A2u    B1u
Eu     A1u + B1u
T1u    A2u + Eu
T2u    B2u + Eu

* Double-group correlation table *
irrep  4/mmm (4 || z)
E1/2g  E1/2g
E5/2g  E3/2g
G3/2g  E1/2g + E3/2g
E1/2u  E1/2u
E5/2u  E3/2u
G3/2u  E1/2u + E3/2u

note: x, y, z are the axes [100], [010], [001] of the table of m-3m; 2_d is
      the twofold rotation about d, m_d the mirror normal to d; the symbols of
      H are those of phonopy's table of H with its classes as listed under
      * Subgroup * (B1/B2/B3 follow them).
```

How to read the output:

- **`* Double-group correlation table *`**: one row per double-valued row of
  `--table --pg G --spinor`; the entries are rows of `--table --pg H --spinor`.
- **Other blocks and the note**: those of `--correlate --pg` without
  `--spinor`.
- **Pair rows** (`E3/2g` of -3m, `E1/2` of 4): one entity, as in the tables.

:::{dropdown} Details of the output
* The blocks `* Point group *`, `* Subgroup *` and `* Correlation table *`
  and the note are those of `--correlate --pg` without `--spinor`.
* `* Double-group correlation table *` has the header of the correlation
  table (one column per inequivalent orientation of H) and one row per
  double-valued row of `--table --pg G --spinor`, in its order, named as
  there without the Bethe notation. The entries are rows of `--table --pg H
  --spinor`. A complex-conjugate pair row (`E3/2g` of -3m, `E1/2` of 4) is one
  entity, as in the tables.
* In Koster's notation the rows read Γ6 → Γ6, Γ7 → Γ7, Γ8 → Γ6 + Γ7 for
  O_h → D_4h. For O_h → D_3d the quartet G3/2 gives the doublet E1/2 and the
  pair row E3/2 (`-3m`, see the README).
* With several orientations (`--pg 4/mmm --subgroup mm2`, four columns) the
  columns of the double-group table always coincide: the real and pair rows
  depend only on the parity, the rotation angle and the sign of the trace of
  the lift, which are the same in every orientation of one subgroup type.
  The columns are kept for the layout of the single-valued table (checked
  for all subgroup types of every served group).
:::

The other point groups that take `--spinor` ([Point groups](crystod-group-noncrystallographic.md#point-groups))
print the same block after their single-valued table.

:::{dropdown} More examples: the icosahedral group I_h and its approximant T_h
For the icosahedral group I_h and its cubic approximant T_h the four
double-valued rows of each parity (dimensions 2, 2, 4, 6) become

```bash
crystod-group --correlate --pg m-3-5 --subgroup m-3 --spinor
```

```
* Double-group correlation table *
irrep  m-3
E1/2g  E1/2g
E7/2g  E1/2g
G3/2g  G3/2g
I5/2g  E1/2g + G3/2g
E1/2u  E1/2u
E7/2u  E1/2u
G3/2u  G3/2u
I5/2u  E1/2u + G3/2u
```

(the other blocks and the note as without `--spinor`). With 235 and m-3-5
the table has one column, as the single-valued one; with a pentagonal,
decagonal, octagonal or dodecagonal G there is one column per orientation
(`--pg 10/mmm --subgroup -10m2`: `2_x` and `2_y`, see the README;
`--pg 8/mmm --subgroup 4/mmm`: `2_x` and `2_(22.5)`, section 02-35).
:::

### 02-33-B. k paths

```bash
crystod-group --correlate-kpath --sg Pm-3m --kpoint GM X --spinor
```

```
* Space group *
Pm-3m (No. 221)

* Compatibility relations *
line DT between GM (0, 0, 0) and X (0, 1/2, 0), labeled at kdelta = (0, 1/24, 0) (primitive basis)
  GM1+ (dim 1) -> DT1
  GM2+ (dim 1) -> DT2
  GM3+ (dim 2) -> DT1 + DT2
  GM4+ (dim 3) -> DT4 + DT5
  GM5+ (dim 3) -> DT3 + DT5
  GM1- (dim 1) -> DT4
  GM2- (dim 1) -> DT3
  GM3- (dim 2) -> DT3 + DT4
  GM4- (dim 3) -> DT1 + DT5
  GM5- (dim 3) -> DT2 + DT5
  X1+  (dim 1) -> DT1
  X2+  (dim 1) -> DT2
  X3+  (dim 1) -> DT4
  X4+  (dim 1) -> DT3
  X5+  (dim 2) -> DT5
  X1-  (dim 1) -> DT4
  X2-  (dim 1) -> DT3
  X3-  (dim 1) -> DT1
  X4-  (dim 1) -> DT2
  X5-  (dim 2) -> DT5
  -GM6+ (dim 2) -> -DT6
  -GM6- (dim 2) -> -DT6
  -GM7+ (dim 2) -> -DT7
  -GM7- (dim 2) -> -DT7
  -GM8+ (dim 4) -> -DT6 + -DT7
  -GM8- (dim 4) -> -DT6 + -DT7
  -X6+  (dim 2) -> -DT6
  -X6-  (dim 2) -> -DT6
  -X7+  (dim 2) -> -DT7
  -X7-  (dim 2) -> -DT7
```

How to read the output:

- **First rows under the line header**: those of `--correlate-kpath` without
  `--spinor`, unchanged.
- **Rows with a bar**: the double-valued small irreps of the two end points,
  in the same syntax (`-GM8+ (dim 4) -> -DT6 + -DT7`).
- **Time reversal** is not applied: complex irreps are listed one by one.

:::{dropdown} Details of the output
* Under the line header the rows of `--correlate-kpath` without `--spinor`
  come first, unchanged. The double-valued small irreps of the two end points
  follow, `-GM8+ (dim 4) -> -DT6 + -DT7`, in the same syntax, with their
  own column width. The end points are the arms named in the header, and
  the names are those of `--correlate-double-group` at those coordinates.
* After them come the `NOTE:` lines of `--correlate-double-group` for the
  end points and the line, where the names differ from Bradley & Cracknell
  (1972). For Γ–R of Pm-3m the line LD has the pair -LD4, -LD5 and the
  doublet -LD6, and the NOTE says how Bradley & Cracknell number them.
* Time reversal is not applied, as in the single-valued rows and in
  `--correlate-double-group`: complex irreps are listed one by one (P4 Γ–Z:
  `-GM5 -> -LD5`, ..., in the README). The sets that time reversal makes
  degenerate on the line are given by `--table --sg SG --kpoint <a point of
  the line> --spinor`
  ([section 02-32](#02-32-double-group-character-tables-of-the-little-group---table---sg---kpoint---spinor)):
  on LD of Pm-3m, `-LD4/-LD5(2)`.
:::

:::{dropdown} The method
**Point groups.** The inequivalent orientations of H are those of the
single-valued table (the same subgroups and representatives). Every element
g of G, with rotation matrix R, is taken with one SU(2) matrix: the lift of
the proper part det(R) R with non-negative trace,

$$
U(g) = \cos\tfrac{\theta}{2}\,\mathbb 1 - i\sin\tfrac{\theta}{2}\,\mathbf n\cdot\boldsymbol\sigma,
\qquad 0 \le \theta \le \pi .
$$

The character of a row of G on (U(g), g) is read in its double table. The
unbarred column X is taken for θ < π (X and -X both exist there). For θ = π
the class has one column, on which every row vanishes. The elements of
each oriented H are the same matrices with the same U. Their restricted
characters are reduced with the rows of the double table of H, in the
setting of that orientation:

$$
m_\Delta = \frac{\langle \chi_\Delta, \chi_\Gamma\!\downarrow\! H\rangle}{\langle \chi_\Delta, \chi_\Delta\rangle}.
$$

The norm in the denominator is 2 for a pair row. A multiplicity that is not
a non-negative integer, or dimensions that do not add up, stop the command
with an internal error.

**Fivefold and tenfold axes.** For 235, m-3-5 and the pentagonal and
decagonal groups the elements of H are those of the single-valued table:
the exact elements of the subgroup representative (235, m-3-5: one per
type) or of each orientation (pentagonal and decagonal G), in the Cartesian
axes of G. A row of G or of H is evaluated on (U(g), g) through the column of
its double table with the same determinant and the same w = cos(θ/2) = tr U/2
(each column's w is read from its exact SU(2) element, and for a
crystallographic H from the matrices of its classes). That two columns with
one determinant and one w carry the same characters is asserted when the
table is read, so the restricted character does not depend on how the
elements are named. The arithmetic is float64; every multiplicity is checked
to be a non-negative integer within 1e-6.

**k paths.** The segments and their labelling point kdelta are those of the
single-valued rows. The double-valued characters at the end point k0 and on
the line are those of section 02-32: every operation {R|t} of the little
group of kdelta carries the SU(2) matrix of its Seitz symbol, the same matrix
at both k. The character at k0 is carried to kdelta with the Bloch factor
exp(−2πi (kdelta − k0)·t) and reduced with the double-valued small irreps of
the line, which are checked to be orthonormal.
:::

:::{dropdown} The lift, and where it is checked
- For every element of G, and of each oriented H, the code asserts the
  following:
  - The SU(2) matrix maps onto the proper part of the rotation.
  - A class with θ < π has the two columns X and -X in the double table.
  - A class with θ = π has one column, on which every row is zero.
- The characters tr U of the elements, read on the columns chosen, are
  reduced over the rows of G and over those of H. The result must be exactly
  the row that the table names as spin 1/2: `E1/2` (`E1/2g` in a group with
  the inversion) once, a two-dimensional irrep or, in 2, m, 2/m, 3, -3, 4,
  -4, 4/m, 6, -6, 6/m, 5, -5, -10, 10 and 10/m, a pair row; in 1 and -1, where
  every double-valued irrep is one-dimensional, `A1/2` (`A1/2g`) twice. This
  is what ties the unbarred columns to the lift of non-negative trace; a
  decomposition into non-negative integers alone would not (with the other
  lift on the C4 class of 4, D(1/2) would read as E3/2).
- The real rows of the tables vanish on the lifts of the twofold rotations
  and mirrors: U² = −1 there, so the characters are imaginary, and a real
  character is 0.
- For 235, m-3-5 and the pentagonal and decagonal groups the column of
  every element is the one with its determinant and its w = tr U/2, and the
  same spin-1/2 check is made in G (over all its elements) and in every
  oriented H.
- On k paths the lift is the rule of section 02-32; its run-time assertion is
  exercised on every operation of the 230 space groups by the gated sweep of
  testsuite section 02-32.
:::

:::{dropdown} Time reversal
Neither block applies time reversal, as for the single-valued rows. A complex
small irrep on a line is listed alone (P4: `-LD5`, `-LD6`, ...); its partner
under time reversal is given by `* Time reversal *` of
`--table --sg SG --kpoint K --spinor` (section 02-32). At a point-group
level the pair rows of the double tables already hold a complex-conjugate
pair together.
:::

:::{dropdown} Which groups, and what is refused
* `--correlate --pg G --subgroup H --spinor`: the 32 crystallographic point
  groups, `235`, `m-3-5`, the pentagonal point groups (`5`, `-5`, `52`, `5m`,
  `-5m`, `-10`, `-10m2`), the decagonal point groups (`10`, `10/m`,
  `1022`, `10mm`, `10/mmm`) and the octagonal and dodecagonal point groups
  (`8`, ..., `8/mmm`, `12`, ..., `12/mmm`, section 02-35) and the 69 axial
  point groups of section 02-27 (`7`, ..., `18/mmm`, `-16`, ..., section
  02-38) as G, with every subgroup type H and every orientation of
  `--correlate --pg` (for 235 and m-3-5 one column, as the single-valued
  table); a subgroup type that G does not have gets the same error with and
  without `--spinor`.

* `--correlate-kpath --sg SG --kpoint K0 [K1] [--line L] --spinor`: every
  space group and every pair, single point or line that the command accepts
  without `--spinor`; its errors (the same point twice, no such line) are
  the same with `--spinor`.
* `--spinor` with `--correlate-double-group` (which is already
  double-valued), `--decompose`, `--product` and the other modes is refused
  with the sentence of section 02-14 (exit status 2).
:::

:::{dropdown} Validation
* Parity: removing `* Double-group correlation table *` gives the output
  without `--spinor` byte for byte; for k paths, removing the double-valued
  rows and the NOTE lines does (every pair and line of the sweeps).
* The 32 crystallographic point groups with all 222 subgroup types (279
  orientations, 1025 rows):
  - the dimensions of every row add up;
  - for 2J = 1, 3, ..., 15, g and u, D(J) of G carried through the table
    equals D(J) reduced in H directly (4464 checks), with the character
    sin((2J+1)θ/2)/sin(θ/2) on the lift;
  - D(J) reduced in G and in H equals the J-multiplet engine of
    `--ligand-field J=...` (4880 checks);
  - every row equals the restriction of the Bethe rows of the space-group
    double table at Γ of the reference space group (section 02-32): the
    test takes that table's characters, multiplies them on every column with
    θ < π by the sign of tr U of its lift (to bring them to the lift of
    non-negative trace), sets them to 0 on the θ = π elements (after
    checking that they vanish there), and reduces them over the rows of H
    (1025 rows);
  - the double-valued columns of every pair are identical, and D(1/2) is the
    spin-1/2 row of G and of every H.
* Koster et al. (1963): O_h → D_4h, O_h → D_3d, T_d → D_2d and D_6h → D_3h.
* 235, m-3-5, the pentagonal and the decagonal point groups (14 groups, all
  117 subgroup types, 135 orientations, 936 rows): the dimensions; for 2J =
  1, 3, ..., 29, g and u, D(J) of G carried through the table equals D(J)
  reduced in H (4050 checks); D(J) reduced in G (420) and in H (4050) equals
  the J-multiplet engine; every row of G occurs in some D(J); spin 1/2 is
  checked in G and in every H. Fixed rows: I_h → T_h and I → T (E1/2 → E1/2,
  E7/2 → E1/2, G3/2 → G3/2, I5/2 → E1/2 + G3/2), D_5h → C_5v, D_10h → D_5h
  (both orientations) and D_10h → D_2h.
* k paths over the 230 space groups (gated sweep of testsuite section 02-33,
  `CRYSTOD_SPINOR_COMPAT_SWEEP=1`): every special point as K0 with every line
  from it, 2497 segments and 13924 double-valued rows. For every
  single-valued irrep A at an end point (21830 checks), A × D(1/2) at the
  point, carried through the double-valued rows, equals the row of A followed
  by × D(1/2) on the line. Both use `--correlate-double-group`, so the test
  also checks the names.
* Which checks are independent of the lift used by this section: for the
  crystallographic, pentagonal and decagonal groups the J-multiplet engine
  (D(J) in G and in H) reads the double tables with its own evaluation of
  D(J) on their columns and checks D(1/2) against them, and the space-group
  route at Γ uses the lift of section 02-32 (`crystod.spinor_table`), so both
  test the lift of non-negative trace and the choice of columns made here.
  For 235 and m-3-5 the J-multiplet engine builds D(J) from the table's own
  E1/2 row, so that route is circular there; the lift is tied to the columns
  by the spin-1/2 check against the w = cos(θ/2) written for each class of
  the icosahedral double group (`crystod.icosahedral`). D(J) carried through the table against
  D(J) reduced in H uses the angle and the column chosen by this section on
  both sides; it tests the reduction, not the lift. On k paths the end point
  and the line take one lift (that of section 02-32), and the restriction does
  not depend on which lift it is; the A × D(1/2) identity tests the names and
  the Bloch phases, and section 02-32 tests the lift itself against matrices
  built from the printed Seitz symbols.
:::

:::{dropdown} From Python
`crystod.group.double_correlation_table(pg, subgroup)` returns a
`DoubleCorrelationTable` (`parent`, `subgroup`, `orientations` (the column
headers), `rows` (`{row of G: [[(row of H, multiplicity), ...] per
orientation]}`), `dimensions`). `format_spinor_correlation_table(pg,
subgroup)` returns the text of the command.

`crystod.group.spinor_compatibility_relations(sg, k0, k1=None, line=None)`
returns `SpinorCompatibility` records: the fields of `Compatibility`, with a
double-valued `k0_irrep` and `line_irreps`, and `notes`.
`format_spinor_compatibility(records, double)` renders the block from the
single-valued records of `compatibility_relations` and these. Errors are
`ValueError` with the message of the command. No MCP tool wraps them.

```python
>>> from crystod import group
>>> group.double_correlation_table("m-3m", "4/mmm").rows["G3/2g"]
[[('E1/2g', 1), ('E3/2g', 1)]]
>>> rows = group.spinor_compatibility_relations("Pm-3m", "GM", "X")
>>> [(r.k0_irrep, r.line_irreps) for r in rows if r.k0_irrep == "-GM8+"]
[('-GM8+', [('-DT6', 1), ('-DT7', 1)])]
```
:::

## 02-41. Basis functions centred on the Wyckoff positions of a structure (`--basis -c POSCAR`)

*Example directory: `example/02-41_site_basis_function` (testsuite section 02-41; not in the pip package)*

`--basis FUNC [FUNC ...] -c POSCAR` places the functions on the atomic sites
of a structure. For every special k point and every Wyckoff orbit it prints
the irreps of the little group of k carried by the Bloch sums of the
functions on that orbit, with the symmetry-adapted functions;
`--displacement` adds the atomic displacements that share an irrep with them.

| Option | Effect |
|---|---|
| `--element EL [EL ...]` | the sites of these elements carry the functions (default: every element) |
| `--center X Y Z [X Y Z ...]` | the orbits of these points (fractional coordinates of the input cell) carry the functions |
| `--displacement [EL ...]` | also the displacements of these elements (default: every element) that share an irrep with the functions |
| `--kpoint K` | one k point (a special-point name or three coordinates) instead of every special point |

:::{dropdown} Why a site, uses and details of the options
At k = 0 the irrep of a function does not depend on where it sits; at k != 0
it does. The octahedral tilts of SrTiO3 transform as the axial vector
(Rx, Ry, Rz) centred on Ti, which is R4+ with Ti at the origin and R5- with
Sr at the origin: an irrep label alone does not say which vector a mode
transforms as. This mode attaches the function to a site, so the answer is
the same in every setting of the structure, and the labels are those of the
input cell, as in `crystod`. Uses:

- **Which displacements transform as a given function on a given site**: the
  O displacements of a perovskite that transform as the axial vector
  (Rx, Ry, Rz) on the B site (at R the antiphase octahedral tilts), as a polar
  vector (x, y, z) on a cation, or as an e_g pair (x^2-y^2, 2z^2-x^2-y^2) on
  the centre of an octahedron.
- **The labels of a function on a site at every k point**, for comparing a
  mode analysis made with another origin (ISODISTORT, AMPLIMODES, a
  structure with another atom at the origin).
- **Functions on empty sites**: `--center X Y Z` places them on any point,
  for example the centre of an empty cage or an interstitial site.

`crystod-group --generate-basis -c POSCAR` runs the same analysis with every
monomial of orders 1 to 3 as the functions
([section 02-42](#02-42-basis-function-generation-on-the-wyckoff-positions-of-a-structure---generate-basis--c-poscar)).

Options:

- `--element EL [EL ...]`: the elements whose atomic sites carry the
  functions (default: every element).
- `--center X Y Z [X Y Z ...]` (or `--centre`): points of three fractional
  coordinates of the input cell whose orbits carry the functions. With
  `--center` and no `--element` only the points are shown; with both, both.
  An element symbol here ends with an error that names `--element`.
- `--displacement [EL ...]`: also print, at every k point where some irrep is
  shared, the atomic displacements of these elements (no element: every
  element) that transform as the functions.
- `--kpoint`: one special-point name (`R`) or three coordinates in the
  primitive reciprocal basis; `--tolerance`: the symmetry tolerance (default
  1e-5, that of `crystod`).

The functions are those of `--basis` (polynomials in x, y, z and the axial
components Rx, Ry, Rz). x, y, z are the Cartesian axes of the primitive cell
in which the k points and the atomic sites are printed, which are the axes of
the POSCAR unless the standardization of the cell turns it.
:::

```{seealso}
**Theory:** [Basis functions centred on the Wyckoff positions](theory-representations.md#basis-functions-centred-on-the-wyckoff-positions-crystod-group---basis--c-poscar):
the representation $M(g) = P^{\mathbf{k}}(g) \otimes D_V(R)$ of the Bloch
sums, the gauge of the Bloch sums, why the labels depend on the origin and
the comparison with the displacements.
```

| Input | Command | Output |
|---|---|---|
| functions and a structure | `crystod-group --basis Rx Ry Rz -c POSCAR` | terminal: `* Space group *`, `* Input basis functions *`, `* Atomic sites (primitive) *` and one block `* Irreducible representations for basis functions at K *` per special k point; the report is saved as `basis_<formula>_<functions>` |
| the same on some elements, one k point | `crystod-group --basis Rx Ry Rz -c POSCAR --element Ti --kpoint R` | the functions on the Ti sites at R; saved as `basis_<formula>_Rx_Ry_Rz_Ti_R` |
| the same with the displacements | `crystod-group --basis Rx Ry Rz -c POSCAR --element Ti --displacement O` | after each k block where an irrep is shared, `* Atomic displacements that transform as the basis functions at K *` with the O displacements; saved as `basis_<formula>_Rx_Ry_Rz_Ti_disp_O` |
| a point as the centre | `crystod-group --basis x y z -c POSCAR --center 1/2 1/2 0 --kpoint M` | the orbit of the point (sites Q1, Q2, ..., Wyckoff letter and site symmetry) only; saved as `basis_<formula>_x_y_z_at_0.5-0.5-0_M` |

```bash
crystod-group --basis Rx Ry Rz -c POSCAR_SrTiO3_Pm-3m_v2 --kpoint R --displacement O
```

```
 ### Inputed cell was converted into primitive cell. ###

* Space group *
 Pm-3m (221)

* Input basis functions *
 Rx, Ry, Rz

* Atomic sites (primitive) *
 Sr (1a, m-3m)  : Sr1 (0, 0, 0)
 Ti (1b, m-3m)  : Ti1 (1/2, 1/2, 1/2)
 O  (3c, 4/mm.m): O1 (1/2, 1/2, 0), O2 (0, 1/2, 1/2), O3 (1/2, 0, 1/2)

* Irreducible representations for basis functions at R(1/2, 1/2, 1/2) *
 Sr: R4+(3): [Rx, Ry, Rz]
 Ti: R5-(3): [Rx, Ry, Rz]
 O : R2+(1): [Rz(O1) + Rx(O2) + Ry(O3)]
     R3+(2): [Rz(O1) - 1/2 Rx(O2) - 1/2 Ry(O3), Rz(O1) - 2 Rx(O2) + Ry(O3)]
     R4+(3): [Rx(O1) + Rz(O2), Ry(O1) + Rz(O3), Ry(O2) + Rx(O3)]
     R5+(3): [Rx(O1) - Rz(O2), Ry(O1) - Rz(O3), Ry(O2) - Rx(O3)]

* Atomic displacements that transform as the basis functions at R(1/2, 1/2, 1/2) *
 O : R5-(3): [Rx, Ry, Rz] centred on Ti
```

How to read the output:

- **`* Atomic sites (primitive) *`**: one line per Wyckoff orbit (element,
  Wyckoff letter, site symmetry, sites of the primitive cell).
- **One block per k point**: rows `label: IRREP(d): [f1, f2, ...]`;
  `Rz(O1)` is the Bloch sum of Rz centred on the site O1.
- **Displacement block**: the O displacements share R5- with the axial
  vector centred on Ti.

:::{dropdown} Details of the example and the report file name
Here Sr is at the origin (Sr 1a, Ti 1b, O 3c). The axial vector centred on Ti
is R5- at R, and the O displacements contain R5- once: the O displacement
pattern R5- transforms as the axial vector centred on Ti. It is the irrep of
the antiphase octahedral tilts (a0a0c- in Glazer notation, the order
parameter of the I4/mcm phase), which in the cell with Ti at the origin
(`POSCAR_SrTiO3_Pm-3m`, Ti 1a, Sr 1b, O 3d) is labelled R4+; the README of
the example directory has the full survey of that cell and of
`POSCAR_CaTiF6_Fm-3m`.

The report file name is
`basis_<formula>_<functions>[_<elements>][_at_<points>][_disp[_<elements>]][_<k>]`:
each function with `+` written `p`, `-` written `m`, `/` written `d` and the
other signs dropped (`2z^2-x^2-y^2` gives `2z2mx2my2`), the elements of
`--element` and of `--displacement` once each, in the order of the structure,
the points of `--center` (`0.5-0.5-0`), and the k point by its name, or by
its coordinates when it has none. `--no-files` prints the same report and
saves nothing.
:::

### 02-41-A. Atomic sites and the rows

`* Atomic sites (primitive) *` lists one line per Wyckoff orbit, and each k
block has one row `label: IRREP(d): [f1, f2, ...]` per orbit, labelled by the
element symbol, or by `El (Wy)` when the element occupies several orbits.

:::{dropdown} Details of the sites, the blocks and the rows
`* Atomic sites (primitive) *` lists one line per Wyckoff orbit: the element,
the Wyckoff letter (with the multiplicity of the conventional cell, so `24e`
in Fm-3m), the site-symmetry symbol, and the sites of the orbit in the
primitive cell with their fractional coordinates in the primitive basis. The
`(` and the `:` of all lines stand in one column each. A conventional cell is
converted to the primitive cell, as in `crystod`, and the line
`### Inputed cell was converted into primitive cell. ###` says so.

There is one block per k point, titled with the name and the coordinates of
the point (`at R(1/2, 1/2, 1/2)`), or with the coordinates alone
(`at (1/4, 0, 0)`) when the point has no name. Each row is
`label: IRREP(d): [f1, f2, ...]`, in the order of the atomic-sites block.
The label is the element symbol when the element occupies one orbit, and
`El (Wy)` (`O (4c)`) when it occupies several; when two such orbits share a
Wyckoff letter, the label of the first site (`O1 (8e)`) is used. Sites are
named `El1`, `El2`, ... in the order of the primitive cell. A point of
`--center` gives the row `Q`, or `Q (Wy)` when there are several points, and
the sites `Q1`, `Q2`, ...; the Wyckoff letter of a point is that of the
structure with an atom added on its orbit. A point on an occupied orbit gives
the same functions as that element. The labels are padded to the widest
label of the run, and in each block the irreps are padded so that every `[`
stands in one column.
:::

### 02-41-B. The functions of each irrep

The row of an irrep lists m x d linearly independent functions, the
projection operator of the irrep applied to the site functions; `f(O1)`
stands for the Bloch sum of f centred on the site O1.

:::{dropdown} Coefficients, line breaks and the comparison with `--basis --sg`
The row of an irrep lists m x d linearly independent functions (m the
multiplicity, d the dimension) that span the part of that irrep; the numbers
of functions of a centre add up to the number of its sites times the
dimension of the closed function space. The functions are the projection
operator of the irrep applied to the site functions, in the order of the
sites and of the closed basis.

A function on a centre of one site is written as the polynomial itself
(`Rx + Ry + Rz`); on several sites as a sum of terms f(site), for example
`Ry(O1) - Rx(O2)`, where f(O1) stands for the Bloch sum
$\sum_{\mathbf{T}} e^{i\mathbf{k}\cdot\mathbf{T}} f(\mathbf{r} - \mathbf{q}_1 - \mathbf{T})$
of the function centred on the site q1 of the list. The coefficients are
written in closed form (rational numbers, square roots, `i`) where they are
recognised, otherwise with six decimals. A complex coefficient is written as
`(a + b i)` with real a and b (`(-sqrt(3)/16 - 3/16 i)`); a centre of one
site keeps the style of `--basis --sg`, where the unit is written `I`
(`IRy + Rz`). The coefficients come from the projector computed in floating
point, and a closed form is the one that matches the number to 1e-10: the
special points and the phases of k at 1/2, 1/3, 1/4, 1/6, 1/8 and 1/12 of a
period give closed forms; at other points of a line (`--kpoint 0 0 1/7`) the
Bloch phases have none and are written with six decimals
(`(0.900969 + 0.433884 i) z(Al2)`), and the API marks that k point with
`"exact": False`.

Unlike `crystod --axial`, which merges the two irreps of a complex-conjugate
pair into one real line, this mode lists the two irreps of a pair separately,
each with its complex functions.

A list longer than a line continues one column after its `[`, broken before a
function; a function longer than the room left is broken before one of its
site terms, the continuation two columns deeper; a site term longer than the
room left is broken inside the parentheses of its polynomial, before a `+` or
`-` of the polynomial, the continuation two columns deeper again, and the next
site term starts a line of its own. `centred on ...` goes to a line of its own
when it does not fit. Only a single monomial with its coefficient longer than
the room left can exceed 100 columns.

For a centre of one site at the origin in a cell that the standardization
does not turn, the functions are those of
`crystod-group --basis FUNC --sg SG --kpoint K` (checked on two cells each of
221 and 225, and on 191 and 229). In a cell that the standardization turns,
the irreps of a k point can exchange labels relative to `--basis --sg`: the
labels are those that CrystOD gives to the input cell (they equal the labels
of `crystod -c POSCAR --orbital`), while k, the sites and x, y, z refer to the
standardized primitive cell. Such a cell gets the block
`* Cartesian axes of the basis functions (in the axes of the input cell) *`
after the atomic sites: the row `x: (a, b, c)` says that the function printed
as `x` is $a x + b y + c z$ in the Cartesian axes of the input cell (API key
`axes`, with `turned`). Unlike that mode, no k point
is skipped: the Bloch sums of functions on sites always form a representation
of the little group, also at the zone-boundary points of a non-symmorphic
group (theory page).
:::

### 02-41-C. The displacements and the shared irreps

A row of the displacement block means that a displacement pattern of that
element (its p-shell SALC) has the same irrep of the same little group as the
functions, so a bilinear coupling of the two is allowed by symmetry.

:::{dropdown} Details of the displacement block
With `--displacement`, a block
`* Atomic displacements that transform as the basis functions at K *` follows
the block of each k point where an irrep is shared, one row per element and
irrep: `O : R5-(3): [Rx, Ry, Rz] centred on Ti`. The displacements of an
element are its p-shell SALC
(`crystod -c POSCAR --element EL --orbital p --kpoint K`). A shared irrep
means that a displacement pattern of that element transforms as those
functions: it is the same irrep of the same little group, so a bilinear
coupling of the two is allowed by symmetry. When the irrep occurs once in the
displacements, the displacement pattern of that irrep is unique; when it
occurs several times, the row names the irrep, not one pattern.
:::

### 02-41-D. The two origins of SrTiO3

The functions on Ti in one cell and on Sr in the other carry the same labels:
a shift of the origin by (1/2, 1/2, 1/2) exchanges R4+ and R5-, X3+ and
X1-, X5+ and X5-, M3+ and M2+.

| k | Rx Ry Rz on Ti, Ti at the origin | Rx Ry Rz on Ti, Sr at the origin | Rx Ry Rz on Sr, Ti at the origin | O displacements, Ti at the origin | O displacements, Sr at the origin |
|---|---|---|---|---|---|
| GM | GM4+ | GM4+ | GM4+ | 2 GM4- + GM5- | 2 GM4- + GM5- |
| R | R4+ | R5- | R5- | R1+ + R3+ + R4+ + R5+ | R2- + R3- + R4- + R5- |
| X | X3+ + X5+ | X1- + X5- | X1- + X5- | X1+ + X3- + X4- + X5+ + 2 X5- | X1+ + X2+ + X3- + 2 X5+ + X5- |
| M | M3+ + M5+ | M2+ + M5+ | M2+ + M5+ | M1+ + M2+ + M3+ + M3- + M4+ + M5+ + M5- | M1+ + M2+ + M2- + M3+ + M4+ + M5+ + M5- |


:::{dropdown} The two cells and the shared irreps
The two cells of the example describe the same SrTiO3: the first has Ti at
the origin, the second Sr. The irreps of the axial vector centred on each
atom and of the O displacements are:

The functions on Ti in one cell and on Sr in the other carry the same labels:
a shift of the origin by (1/2, 1/2, 1/2) exchanges R4+ and R5-, X3+ and
X1-, X5+ and X5-, M3+ and M2+. In both cells the O displacements share the
irreps of the axial vector on Ti at R (R4+, R5-) and at M (M3+ and M5+, M2+
and M5+), among them those of the antiphase and the in-phase octahedral tilts
(R4+ and M3+ with Ti at the origin, R5- and M2+ with Sr at the origin).
:::

:::{dropdown} Errors
A missing or unreadable file (a CIF, for example), an element not in the
cell, a malformed point of `--center` or an element symbol there, and a
function with an unknown symbol end with one `ERROR:` sentence on stderr
(exit status 1); a k-point name that is not a special point of the space
group, `--kpoint` with two numbers, and the options that do not combine with
`-c POSCAR` end with the usage and the line of argparse (exit status 2).
Sentences longer than 100 columns are broken, the continuation indented:

```
$ crystod-group --basis Rx -c POSCAR_SrTiO3_Pm-3m --element Ca
ERROR: Element "Ca" is not in the inputed cell.

$ crystod-group --basis Rx -c POSCAR_SrTiO3_Pm-3m --center Ti
ERROR: --center takes points of three fractional coordinates (X Y Z of the input cell); give element
  symbols with --element.

$ crystod-group --basis Rx+w -c POSCAR_SrTiO3_Pm-3m
ERROR: basis function "Rx+w" uses unsupported symbols: w

$ crystod-group --basis Rx -c POSCAR_SrTiO3.cif
ERROR: failed to read POSCAR file: 'POSCAR_SrTiO3.cif'

$ crystod-group --basis Rx -c POSCAR_SrTiO3_Pm-3m --kpoint Q 2>&1 | tail -2
crystod-group: error: --kpoint Q: not a special k point of this space group. Available labels: GM,
  R, X, M (the ISO-IR names that crystod-bz --show-kpoint prints); coordinates are accepted too.

$ crystod-group --basis Rx -c POSCAR_SrTiO3_Pm-3m --spinor 2>&1 | tail -2
crystod-group: error: --basis -c POSCAR does not take --spinor: the basis functions are
  single-valued.
```

`--element`, `--center` and `--displacement` without `--basis ... -c POSCAR`,
`--pg`/`--sg`, `--spinor` (the functions are single-valued),
`--show-irrep-table` (the tables are those of `--table --sg SG --kpoint K`),
`--order`, `--subgroup`, `--characters`, `--orbital` and the output options
of other modes are refused the same way. A negative decimal coordinate of
`--center` is read as a number (`--center -0.25 0 0`); a negative fraction
(`-1/4`) is read by argparse as an option: give `3/4` or `-0.25` instead.
:::

:::{dropdown} From Python (`crystod.group`)
`site_basis_functions(cell, functions, elements=None, centres=None,
kpoint=None, displacements=None, symprec=1e-5, matrices=False)` returns the
data of the report as a dict, and `site_basis_text(result, displacements=False)`
the text that the command prints (the module `crystod.site_basis_function`).
`cell` is a POSCAR path or a `PhonopyAtoms`; `elements` the elements whose
sites carry the functions; `centres` points (three numbers or texts such as
`"1/2"`); `kpoint` a name, three coordinates or one text of three
(`"1/2 1/2 1/2"`); `displacements` the elements of the displacement part.
The dict holds every centre and the displacements of every element whatever
the options; `row` is the label of the printed row. With `matrices=True`
every centre also holds the matrices M(g) of the little-group operations and
every k point the characters of the irreps, for checks of the functions.
Wrong input raises `ValueError`.

```python
>>> from crystod import group
>>> from crystod.examples import example_path
>>> result = group.site_basis_functions(          # Sr at the origin, Ti on 1b
...     example_path("221_PPOSCAR_SrTiO3"), ["Rx", "Ry", "Rz"], kpoint="R")
>>> [(c["row"], c["decomposition"]) for c in result["kpoints"][0]["centres"][:2]]
[('Sr', {'R4+(3)': 1}), ('Ti', {'R5-(3)': 1})]
>>> result["kpoints"][0]["displacements"][2]["shared"]
[{'irrep': 'R5-(3)', 'centre': 'Ti (1b)', 'row': 'Ti', 'functions': ['Rx', 'Ry', 'Rz']}]
>>> group.site_basis_text(result).splitlines()[3:5]
['* Space group *', ' Pm-3m (221)']
```
:::

:::{dropdown} Validation
Testsuite section 02-41 checks:

- the report of `--basis Rx Ry Rz -c POSCAR_SrTiO3_Pm-3m --kpoint 0 0 0` word
  for word;
- the irreps of the axial vector on every row of the two SrTiO3 cells and of
  CaTiF6 (conventional cell) at every special k point, the displacement
  decompositions and the irreps that the O displacements of SrTiO3 share with
  each row, against a table written from the specification;
- on 15 structures (space groups 2, 14, 62, 63, 136, 140, 166, 167, 186, 194,
  198, 221, 225, 227, 229) and every special k point, with the centres of an
  element added up: x y z gives the p-shell SALC of `crystod`, Rx Ry Rz its
  axial decomposition, the five quadratic functions its d shell, x^2+y^2+z^2
  its s shell and the seven cubic harmonics its f shell; every printed list
  of functions spans a space that M(g) maps onto itself with the character
  m chi of the irrep, and the numbers add up;
- the frame: SrTiO3 turned by general angles and 216 GaP (turned by the
  standardization) give the function lists of the cell they are turned from;
- the function lists of Ti and Sr in the two SrTiO3 cells, and those of the
  orbit at the origin against `--basis Rx Ry Rz --sg 221 --kpoint K`;
- complex coefficients on several sites (152 CdTe at K, 198, 176, 143) in the
  form `(a + b i)`;
- `--kpoint` by name, by coordinates and on another arm of the star,
  `--element`, `--center`, `--displacement` with and without elements;
- every error sentence word for word with its exit status, the saved reports
  and `--no-files`, the alignment of the blocks, every line within 100
  columns (but for one site term longer than a line) and ASCII, and the
  transcripts of the example README.
:::

## 02-42. Basis-function generation on the Wyckoff positions of a structure (`--generate-basis -c POSCAR`)

*Example directory: `example/02-42_site_generate_basis` (testsuite section 02-42; not in the pip package)*

`--generate-basis -c POSCAR` runs the analysis of
[section 02-41](#02-41-basis-functions-centred-on-the-wyckoff-positions-of-a-structure---basis--c-poscar)
with all monomials of each order 1 to 3 in x, y, z as the functions: the
structure form of `--generate-basis --sg SG --kpoint K`
([section 02-16](#02-16-basis-function-generation---generate-basis)).
`--order N [N ...]` picks the orders (default `1 2 3`); the other options are
those of section 02-41.

:::{dropdown} Orders and options
`--generate-basis -c POSCAR` is the structure form of
`--generate-basis --sg SG --kpoint K`
([section 02-16](#02-16-basis-function-generation---generate-basis)): for each
order it runs the analysis of
[section 02-41](#02-41-basis-functions-centred-on-the-wyckoff-positions-of-a-structure---basis--c-poscar)
with all monomials of that degree in x, y, z as the functions (1st order
`x, y, z`; 2nd order `x^2, y^2, z^2, xy, yz, xz`; 3rd order the ten cubic
monomials, in the order of `--generate-basis --sg`), at every special k point
of the space group or at the one of `--kpoint`. `--order N [N ...]` picks
orders 1 to 3 (default `1 2 3`); each order is analysed once, in ascending
order (`--order 3 1 3` gives 1 and 3). The options `--element`, `--center`
(`--centre`), `--kpoint`, `--displacement [EL ...]`, `--tolerance` and
`--no-files` mean what they mean in section 02-41. Rx, Ry, Rz are not
generated, as in `--generate-basis --sg`; give them with `--basis Rx Ry Rz -c
POSCAR`.
:::

| Input | Command | Output |
|---|---|---|
| a structure | `crystod-group --generate-basis -c POSCAR` | terminal: `* Space group *`, `* Input basis functions *` (one line per order), `* Atomic sites (primitive) *` and, per special k point and order, `* Irreducible representations for basis functions at K: TITLE *`; saved as `basis_<formula>_order1-2-3` |
| one order | `crystod-group --generate-basis -c POSCAR --order 2` | the 2nd order only; saved as `basis_<formula>_order2` |
| some elements, one k point | `crystod-group --generate-basis -c POSCAR --element Ti --kpoint R` | the three orders on the Ti sites at R; saved as `basis_<formula>_order1-2-3_Ti_R` |
| with the displacements | `crystod-group --generate-basis -c POSCAR --order 2 --element Ti --displacement O` | after each block where an irrep is shared, `* Atomic displacements that transform as the basis functions at K: TITLE *`; saved as `basis_<formula>_order2_Ti_disp_O` |

```bash
crystod-group --generate-basis -c POSCAR_SrTiO3_Pm-3m --element Ti --kpoint R
```

```
 ### Inputed cell was converted into primitive cell. ###

* Space group *
 Pm-3m (221)

* Input basis functions *
 1st order (linear)   : x, y, z
 2nd order (quadratic): x^2, y^2, z^2, xy, yz, xz
 3rd order (cubic)    : x^3, y^3, z^3, x^2 y, x^2 z, xy^2, y^2 z, xz^2, yz^2, xyz

* Atomic sites (primitive) *
 Ti (1a, m-3m): Ti1 (0, 0, 0)

* Irreducible representations for basis functions at R(1/2, 1/2, 1/2): 1st order (linear) *
 Ti: R4-(3): [x, y, z]

* Irreducible representations for basis functions at R(1/2, 1/2, 1/2): 2nd order (quadratic) *
 Ti: R1+(1): [x^2 + y^2 + z^2]
     R3+(2): [-2 x^2 + y^2 + z^2, x^2 - 2 y^2 + z^2]
     R5+(3): [xy, yz, xz]

* Irreducible representations for basis functions at R(1/2, 1/2, 1/2): 3rd order (cubic) *
 Ti: R2-(1): [xyz]
     R4-(3): [x^3, y^3, z^3, x^2 y + yz^2, x^2 z + y^2 z, xy^2 + xz^2]
     R5-(3): [-x^2 y + yz^2, -x^2 z + y^2 z, -xy^2 + xz^2]
```

How to read the output:

- **`* Input basis functions *`**: the monomials, one line per order.
- **One block per k point and order**, titled `at K: TITLE`; the rows are
  read as in section 02-41.

:::{dropdown} Details of the example and the report file name
Ti is at the origin of this cell, so its rows are those of
`crystod-group --generate-basis --sg 221 --kpoint 1/2 1/2 1/2`. On Sr (1b)
the same monomials carry the labels times the character of A2u at R
(R5+ for x, y, z; R2-, R3-, R4- for the quadratic ones), the shift of the
origin of section 02-41-D.

The report file name is `basis_<formula>_order<N>[-<N>...]` followed by the
suffixes of section 02-41 (`_<elements>`, `_at_<points>`,
`_disp[_<elements>]`, `_<k>`). `--no-files` prints the same report and saves
nothing.
:::

### 02-42-A. Layout

The blocks come per k point, and within a k point per order; each block is,
byte for byte, the block that
`crystod-group --basis <the monomials of that order> -c POSCAR` prints at the
same k point.

:::{dropdown} Details of the layout and the comparison with `--sg`
The blocks come per k point, and within a k point per order, as
`--generate-basis --sg --kpoint` prints the orders of one k point. In
`* Input basis functions *` the order titles are padded so that their colons
stand in one column, and only the requested orders are listed. Rows, padding,
the wrapping of long lists and the coefficients (`(a + b i)` on several sites)
follow section 02-41. When a block title with the full order title
(`2nd order (quadratic)`) would pass 100 columns, which happens for the
displacement blocks, the title ends with the order alone (`2nd order`).

Each block of an order is, byte for byte, the block that
`crystod-group --basis <the monomials of that order> -c POSCAR` prints at the
same k point. For an atom at the origin of a cell that the standardization
does not turn, the lists are those of
`crystod-group --generate-basis --order N --sg SG --kpoint K`. In a cell that
the standardization turns, the irreps of a k point can exchange labels
relative to `--sg`, because the labels are those CrystOD gives to the input
cell while k, the sites and x, y, z refer to the standardized primitive cell;
the block `* Cartesian axes of the basis functions (in the axes of the input
cell) *` after the atomic sites gives those axes (section 02-41-B).
:::

:::{dropdown} Errors
The errors of section 02-41 apply. `--order` outside 1 to 3, `--pg`/`--sg`
with `-c`, `--spinor` and `--show-irrep-table` end with the usage and the line
of argparse (exit status 2):

```
$ crystod-group --generate-basis -c POSCAR_SrTiO3_Pm-3m --order 4 2>&1 | tail -2
crystod-group: error: --order 4: --generate-basis -c POSCAR takes --order 1, 2 and 3 (those of
  --generate-basis --sg).

$ crystod-group --generate-basis -c POSCAR_SrTiO3_Pm-3m --order 0 2>&1 | tail -1
crystod-group: error: argument --order: invalid choice: 0 (choose from 1, 2, 3)
```
:::

:::{dropdown} From Python (`crystod.group`)
`site_generate_basis(cell, orders=None, elements=None, centres=None,
kpoint=None, displacements=None, symprec=1e-5, matrices=False)` returns the
data as a dict (keys `orders`, `titles`, `functions` per order, `centres`,
and `kpoints` with, per k point, the entry of `site_basis_functions` for
each order under `orders`), and `site_generate_basis_text(result,
displacements=False)` the text that the command prints. An order outside 1
to 3 raises `ValueError`.

```python
>>> from crystod import group
>>> from crystod.examples import example_path
>>> result = group.site_generate_basis(example_path("221_PPOSCAR_SrTiO3"), orders=[2],
...                                    elements=["Ti"], kpoint="R")
>>> result["titles"], result["functions"][2]
({2: '2nd order (quadratic)'}, ['x^2', 'y^2', 'z^2', 'xy', 'yz', 'xz'])
>>> functions = result["kpoints"][0]["orders"][2]["centres"][0]["functions"]
>>> list(functions), functions["R4-(3)"]
(['R2-(1)', 'R3-(2)', 'R4-(3)'], ['xy', 'yz', 'xz'])
```
:::

:::{dropdown} Validation
Testsuite section 02-42 checks:

- the decompositions of `POSCAR_SrTiO3_Pm-3m` at GM and R for the three
  orders against a table written from the specification (Ti those of m-3m,
  Sr those times A2u at R, O the 3 x dim functions of its sites);
- the row of the atom at the origin against
  `--generate-basis --order N --sg SG --kpoint K` on SrTiO3 (221), CaTiF6
  (225) and MgB2 (191) at every special k point (42 runs);
- every block against `--basis <the monomials> -c POSCAR` on SrTiO3 with Sr
  at the origin, the non-symmorphic 198 ZrW2O8 (complex phases) and 227 Si,
  and CaTiF6 (48 blocks);
- through the API, that every printed cubic list spans a space that M(g)
  maps onto itself, and the `orders` forms;
- the input block, the order of the blocks, `--order 2`, `--order 3 1 3`,
  `--element`, `--center`, `--displacement`, the errors word for word, the
  saved reports and `--no-files`, `--generate-basis --sg` / `--pg` unchanged,
  the 100-column rule of section 02-41, the alignment of every block and the
  transcripts of the example README.
:::
