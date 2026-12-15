# crystod-group

The point/space-group representation-theory calculator. One mode flag per task:
`--product`, `--parent`, `--supergroup-cif`, `--poscar2cif`, `--correlate`, `--correlate-kpath`,
`--correlate-double-group`, `--isotropy`, `--cif2poscar`, `--cif-axis`, `--table`, `--basis`,
`--generate-basis`, `--ligand-field`, `--multiplet`, `--coset`, `--jahn-teller`, `--decompose`,
`--tensor`; `--parent` also takes
`--invariants`, `--secondary`, `--child` and `--graph`, and `--isotropy` takes `--invariants`
(for the point groups that are not crystallographic).
Point groups are selected with `--pg`/`--pointgroup`/`--point-group` and
space groups with `--sg`/`--spacegroup`/`--space-group`, by symbol or by
number (labels starting with `-`, such as `-43m`, are accepted). A space-group
symbol is read without regard to blanks, case and the underscore of a screw
axis (`P4_2/mnm`, `P42/mnm` and `P 4_2/m n m` are all No. 136), in every mode.
A k point (`--kpoint`; `--qpoint` is the same option) is three coordinates in
the primitive basis (`0 1/2 0`, also `0,1/2,0`) or the name of a special point
as `crystod-bz --show-kpoint --sg SG` prints it (any case; `G` and `Gamma` for
`GM`), in every `--sg` mode and with `--parent`:
`crystod-group --basis x y z --sg 221 --kpoint R`. A name stands for the
ISO-IR vector that `crystod-bz --show-kpoint` prints. `--table --sg` (and the
other modes that took names before 0.5.1) print the same vector reduced into
[0, 1), which for 26 labels (groups 5, 8, 9, 12, 15: Y, M; 38-41: S, R, Y, T)
differs from it by a reciprocal-lattice vector: the table is the same up to
the order of its rows. Bloch basis functions at k and k + G can belong to
different irreps (39, 41: S, R): `--basis x y z --sg 39 --kpoint S` (the
vector (0, 0, -1/2)) gives S1: [y, z], S2: [x], and `--kpoint 0 0 1/2` gives
S2: [y, z], S1: [x]. No structure file is needed. The modes that write one named file (`--poscar2cif`,
`--cif2poscar`, `--multiplet --visualize`, `--graph`) take its path with
`-o`/`--output`, as the other commands do.

% Task table: one group of rows per mode flag (the bold rows). The order of the
% groups is the user's frequency of use, the most used first, and equals the
% mode list in the first paragraph; the numbered sections follow the same
% order (a section of several modes stands at its most used mode; sections
% 02-22 to 02-27 and 02-29, on the point groups that are not
% crystallographic, stand at the end; 02-28 is the command-line regression of
% the test suite and has no section; 02-30, --parent with a double-valued
% irrep, was added after the renumbering and takes the next free number, and so do 02-31 to
% 02-42). Inside a group: the point-group form,
% then the space-group or structure-file form, then `--spinor`, then the
% icosahedral / pentagonal / decagonal point groups, then the octagonal and
% dodecagonal point groups, then the axial point groups of order 7 to 18
% (`--table`, `--isotropy`, `--product`, `--jahn-teller`, `--decompose`,
% `--ligand-field`, `--multiplet`, `--correlate`, `--coset`, `--tensor`,
% `--basis` and `--generate-basis`),
% then the point groups of
% linear molecules (`--table` only); one command per row.
% A new variant of a mode goes into the group of that mode and a new mode gets
% its own group. Do not add rows by feature or by date.

The table lists the modes in the order above. The modes are listed from the
most frequently used to the least frequently used, and the numbered sections
follow the same order, with two exceptions: a section that covers several modes
stands at the place of its most frequently used mode, and sections 02-22 to
02-27 and 02-29, on the point groups that are not crystallographic, stand at
the end (02-28 is the command-line regression of the test suite and has no
section), and sections 02-30 to 02-42 (double-valued irreps, the point
groups of linear molecules, the correlations and cosets of the octagonal
and dodecagonal point groups, the generalized elasticity of the
quasicrystals with a quasiperiodic plane, the products, decompositions,
ligand fields, double groups, correlations, cosets, property tensors,
multi-electron terms and basis functions of the axial point groups with a
principal axis of order 7 to 18, and the basis functions, given or
generated order by order, centred on the Wyckoff positions of a structure),
added later, follow them.
Under each mode the point-group
form comes first, then the space-group or structure-file form, the double-group
form (`--spinor`), the form for the icosahedral, pentagonal and decagonal
point groups, the form for the octagonal and dodecagonal point groups and,
under `--table`, `--isotropy`, `--product`, `--jahn-teller`, `--decompose`,
`--ligand-field`, `--multiplet`, `--correlate`, `--coset`, `--tensor`,
`--basis` and `--generate-basis`, the
form for the axial point groups with a principal axis of order 7 to 18 and,
under `--table`, the form
for the point groups of linear molecules.

| I want to ... | command | section |
|---|---|---|
| **`--product`: direct products of irreps** | | |
| multiply irreps of a point group | `crystod-group --product T2g T2g T1u --pg m-3m` | [02-01](#02-01-direct-products---product) |
| the same with the irreps typed in Bethe notation | `crystod-group --product GM4+ GM4+ --pg m-3m` | [02-13](#02-13-bethe-notation-for-point-group-irreps---pg) |
| multiply irreps of a space group (full irreps at the special k points) | `crystod-group --product R4+ X5+ --sg Pm-3m` | [02-01](#02-01-direct-products---product) |
| split a square into its symmetric and antisymmetric parts | `crystod-group --product T2g T2g --pg m-3m --symmetric --antisymmetric` | [02-02](#02-02-symmetrized-squares-and-jahn-teller-modes---symmetric---antisymmetric---jahn-teller) |
| the same for an irrep of a space group | `crystod-group --product R4+ R4+ --sg Pm-3m --symmetric --antisymmetric` | [02-02](#02-02-symmetrized-squares-and-jahn-teller-modes---symmetric---antisymmetric---jahn-teller) |
| multiply irreps of an icosahedral, pentagonal or decagonal point group | `crystod-group --product E1 E1 --pg 5m` | [02-23](#02-23-pentagonal-point-groups---point-group-5-5m-52--5m--10m2) |
| the same for an octagonal or dodecagonal point group | `crystod-group --product E1 E1 --pg 822 --symmetric --antisymmetric` | [02-26](#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm) |
| the same for an axial point group with a principal axis of order 7 to 18, here the selection rule of a transition of a D9h molecule (C9H9-) | `crystod-group --product "E1'" "E2'" --pg -18m2` | [02-37](#02-37-character-modes-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---product---jahn-teller---decompose---ligand-field---table---spinor) |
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
| get the correlation table of an icosahedral, pentagonal or decagonal point group and a subgroup | `crystod-group --correlate --pg 10/mmm --subgroup -10m2` | [02-25](#02-25-decagonal-point-groups---point-group-10-10m-1022-10mm-10mmm) |
| the same for an octagonal or dodecagonal point group, one column per orientation (with `--spinor` also the double-valued rows) | `crystod-group --correlate --pg 8/mmm --subgroup 4/mmm` | [02-35](#02-35-correlations-and-cosets-of-the-octagonal-and-dodecagonal-point-groups---correlate---coset) |
| the same for an axial point group with a principal axis of order 7 to 18, here the levels of a D7h molecule (C7H7+) in C7v | `crystod-group --correlate --pg -14m2 --subgroup 7m` | [02-38](#02-38-correlations-and-cosets-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---correlate---coset) |
| **`--correlate-kpath`: compatibility relations along a line** | | |
| get the compatibility relations along a symmetry line | `crystod-group --correlate-kpath --sg Pm-3m --kpoint GM X` | [02-09](#02-09-correlation-and-compatibility---correlate---correlate-kpath) |
| the same for the double-valued (spin-orbit) small irreps | `crystod-group --correlate-kpath --sg Pm-3m --kpoint GM X --spinor` | [02-33](#02-33-compatibility-relations-of-double-valued-irreps---correlate---correlate-kpath---spinor) |
| **`--correlate-double-group`: band irreps with spin-orbit coupling** | | |
| see what each band irrep becomes with spin-orbit coupling (double-valued irreps) | `crystod-group --correlate-double-group --sg Pm-3m --kpoint R` | [02-10](#02-10-spin-orbit-compatibility---correlate-double-group) |
| **`--isotropy`: isotropy subgroups of a point group (crystallographic, icosahedral or axial)** | | |
| know which symmetry an order parameter leaves in a crystallographic point group, with the point group and the space group of every isotropy subgroup | `crystod-group --isotropy --pg m-3m --irrep T2g` | [02-11](#02-11-isotropy-subgroups-of-the-crystallographic-point-groups---isotropy) |
| know which symmetry an order parameter leaves in a point group with a fivefold or tenfold axis (the H x h Jahn-Teller problem of C60, the phason strain of a quasicrystal) | `crystod-group --isotropy --pg m-3-5 --irrep Hg` | [02-12](#02-12-isotropy-subgroups-of-the-point-groups-with-a-fivefold-axis---isotropy) |
| list the Landau free-energy terms of an irrep of such a point group | `crystod-group --isotropy --pg m-3-5 --irrep T1u --invariants --degree 6` | [02-12](#02-12-isotropy-subgroups-of-the-point-groups-with-a-fivefold-axis---isotropy) |
| know which symmetry an order parameter leaves in an octagonal or dodecagonal point group (with `--invariants` the Landau free-energy terms) | `crystod-group --isotropy --pg 8mm --irrep E1` | [02-29](#02-29-isotropy-subgroups-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---isotropy) |
| the same in an axial point group with a principal axis of order 7, 9, 11 or 13 to 18, or `-16`, `-162m`, `-20`, `-202m`, `-24`, `-242m` | `crystod-group --isotropy --pg 72 --irrep E1` | [02-29](#02-29-isotropy-subgroups-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---isotropy) |
| **`--cif2poscar`, `--cif-axis`: CIF to POSCAR and the axis setting** | | |
| convert a CIF into a POSCAR | `crystod-group --cif2poscar -c FILE.cif` | [02-08](#02-08-poscar---cif---poscar2cif----cif2poscar) |
| see which axis setting my CIF is in | `crystod-group --cif-axis -c FILE.cif` | [02-08](#02-08-poscar---cif---poscar2cif----cif2poscar) |
| rewrite it in another axis setting | `crystod-group --cif2poscar -c FILE.cif --spacegroup-set Amam` | [02-08](#02-08-poscar---cif---poscar2cif----cif2poscar) |
| **`--table`: character tables** | | |
| see the character table of a point group | `crystod-group --table --pg 3m` | [02-01](#02-01-direct-products---product) |
| see the characters of the small irreps of a space group at a k point | `crystod-group --table --space-group Pm-3m --kpoint 0 0.5 0.5` | [02-01](#02-01-direct-products---product) |
| see the double-group (spinor) character table of a point group | `crystod-group --table --pg m-3m --spinor` | [02-14](#02-14-double-group-tables-of-the-point-groups---table---spinor) |
| see the double-valued (spinor) characters of the little group of a k point, with the time-reversal degeneracies | `crystod-group --table --sg Pm-3m --kpoint R --spinor` | [02-32](#02-32-double-group-character-tables-of-the-little-group---table---sg---kpoint---spinor) |
| see the exact character table of an icosahedral point group, I (`235` = `532`) or I_h (`m-3-5`) | `crystod-group --table --pg m-3-5` | [02-22](#02-22-icosahedral-point-groups---point-group-235-m-3-5) |
| see the exact character table of a pentagonal point group (`5`, `-5`, `52`, `5m`, `-5m`, `-10`, `-10m2`) | `crystod-group --table --pg -5m` | [02-23](#02-23-pentagonal-point-groups---point-group-5-5m-52--5m--10m2) |
| see the exact character table of a decagonal point group (`10`, `10/m`, `1022`, `10mm`, `10/mmm`) | `crystod-group --table --pg 10/mmm` | [02-25](#02-25-decagonal-point-groups---point-group-10-10m-1022-10mm-10mmm) |
| see the exact character table of an octagonal or dodecagonal point group (`8`, `-8`, `8/m`, `822`, `8mm`, `-82m`, `8/mmm`, `12`, `-12`, `12/m`, `1222`, `12mm`, `-122m`, `12/mmm`) | `crystod-group --table --pg 8/mmm` | [02-26](#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm) |
| see the exact character table of an axial point group with a principal axis of order 7, 9, 11 or 13 to 18 (`7`, `-7`, `-14`, `72`, ..., `18/mmm`), or of `-16`, `-162m`, `-20`, `-202m`, `-24`, `-242m` | `crystod-group --table --pg 72` | [02-27](#02-27-axial-point-groups-with-a-principal-axis-of-order-7-to-18---table---point-group-7--18mmm) |
| see the double-group (spinor) character table of an axial point group with a principal axis of order 7 to 18 | `crystod-group --table --pg 72 --spinor` | [02-37](#02-37-character-modes-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---product---jahn-teller---decompose---ligand-field---table---spinor) |
| see the Character Table of a point group of linear molecules, D\*h (`D_infh`, `Dinfh`, `"D*h"`) or C\*v (`C_infv`, `Cinfv`, `"C*v"`), to check by hand the decompositions of `crystod-mol` | `crystod-group --table --pg D_infh` | [02-34](#02-34-point-groups-of-linear-molecules-cv-dh) |
| **`--basis`: irreps of given functions** | | |
| classify basis functions in a point group | `crystod-group --basis x y z --pg m-3m` | [02-15](#02-15-basis-functions---basis) |
| classify them in the little group of a k point of a space group | `crystod-group --basis x y z --sg Pm-3m --kpoint 0 0 0` | [02-15](#02-15-basis-functions---basis) |
| classify functions centred on the Wyckoff positions of a structure at every special k point, and see which atomic displacements transform as them (here the octahedral tilts of SrTiO3 as the axial vector centred on Ti) | `crystod-group --basis Rx Ry Rz -c POSCAR --element Ti --displacement O` | [02-41](#02-41-basis-functions-centred-on-the-wyckoff-positions-of-a-structure---basis--c-poscar) |
| classify basis functions in an icosahedral, pentagonal or decagonal point group | `crystod-group --basis x y z --pg 5` | [02-23](#02-23-pentagonal-point-groups---point-group-5-5m-52--5m--10m2) |
| classify basis functions in an octagonal or dodecagonal point group | `crystod-group --basis x y z --pg -82m` | [02-26](#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm) |
| classify basis functions in an axial point group with a principal axis of order 7 to 18 (rational coefficients, degrees up to 19) | `crystod-group --basis x^3 --pg 9m` | [02-40](#02-40-basis-functions-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---basis---generate-basis) |
| **`--generate-basis`: basis functions of every irrep** | | |
| list the basis functions of every irrep of a point group, order by order | `crystod-group --generate-basis --point-group m-3m --order 2` | [02-16](#02-16-basis-function-generation---generate-basis) |
| the same for the little group of a k point of a space group | `crystod-group --generate-basis --sg Pm-3m --kpoint 0 0 0` | [02-16](#02-16-basis-function-generation---generate-basis) |
| the same centred on the Wyckoff positions of a structure, at every special k point (orders 1 to 3) | `crystod-group --generate-basis -c POSCAR --order 2` | [02-42](#02-42-basis-function-generation-on-the-wyckoff-positions-of-a-structure---generate-basis--c-poscar) |
| the same for an icosahedral, pentagonal or decagonal point group (orders 1 to 15 with `--order`) | `crystod-group --generate-basis --point-group 532` | [02-22](#02-22-icosahedral-point-groups---point-group-235-m-3-5) |
| the same for an octagonal or dodecagonal point group (orders 1 to 15 with `--order`) | `crystod-group --generate-basis --point-group 8/mmm --order 4` | [02-26](#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm) |
| the same for an axial point group with a principal axis of order 7 to 18 (orders 1 to 19 with `--order`), here the first A1u function of D18h | `crystod-group --generate-basis --point-group 18/mmm --order 19` | [02-40](#02-40-basis-functions-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---basis---generate-basis) |
| **`--ligand-field`: crystal-field splitting** | | |
| split an orbital in a crystal field | `crystod-group --ligand-field d --pg m-3m` | [02-17](#02-17-ligand-field-splitting---ligand-field) |
| the same in the double group (the levels with spin-orbit coupling) | `crystod-group --ligand-field d --pg m-3m --spinor` | [02-17](#02-17-ligand-field-splitting---ligand-field) |
| split the J multiplet of a rare-earth ion in a crystal field and list its allowed crystal-field parameters | `crystod-group --ligand-field J=15/2 --pg m-3m` | [02-17](#02-17-ligand-field-splitting---ligand-field) |
| the same from an f^n configuration (its Hund's-rule ground multiplet), here in the icosahedral group I_h | `crystod-group --ligand-field f9 --pg m-3-5` | [02-17](#02-17-ligand-field-splitting---ligand-field) |
| split an orbital in an icosahedral, pentagonal or decagonal point group, here in the double group | `crystod-group --ligand-field d --pg -10m2 --spinor` | [02-23](#02-23-pentagonal-point-groups---point-group-5-5m-52--5m--10m2) |
| split an orbital in an octagonal or dodecagonal point group, here in the double group | `crystod-group --ligand-field p --pg -82m --spinor` | [02-26](#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm) |
| split an orbital in an axial point group with a principal axis of order 7 to 18 (molecules of D7h, D8d, D9h), here in the double group | `crystod-group --ligand-field d --pg -14m2 --spinor` | [02-37](#02-37-character-modes-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---product---jahn-teller---decompose---ligand-field---table---spinor) |
| **`--multiplet`: multi-electron terms** | | |
| get the term symbols of a configuration | `crystod-group --multiplet T2g2 --pg m-3m --orbital d` | [02-18](#02-18-multi-electron-terms---multiplet) |
| draw the eigenstates of the terms (HTML viewer) | `crystod-group --multiplet "T2g^2" --pg m-3m --orbital d --visualize` | [02-18](#02-18-multi-electron-terms---multiplet) |
| get the terms of a configuration in an icosahedral, pentagonal or decagonal point group | `crystod-group --multiplet "E1''^2" --pg -10m2` | [02-23](#02-23-pentagonal-point-groups---point-group-5-5m-52--5m--10m2) |
| get the terms of a configuration in an octagonal or dodecagonal point group | `crystod-group --multiplet "E2^2" --pg 8mm --orbital d` | [02-26](#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm) |
| the same in an axial point group with a principal axis of order 7 to 18, here two electrons in the d(xz, yz) pair E1 of D7 with their Coulomb energies | `crystod-group --multiplet "E1^2" --pg 72 --orbital d` | [02-39](#02-39-property-tensors-and-multi-electron-terms-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---tensor---multiplet) |
| **`--coset`: coset decomposition** | | |
| decompose a point group into the cosets of a subgroup | `crystod-group --coset --point-group m-3m --subgroup 4/mmm` | [02-19](#02-19-coset-decomposition---coset) |
| get the little co-group of a k point of a space group and one coset per arm of its star | `crystod-group --coset --sg Pm-3m --kpoint 0.5 0.5 0` | [02-19](#02-19-coset-decomposition---coset) |
| get the cosets of a subgroup in an icosahedral, pentagonal or decagonal point group | `crystod-group --coset --pg -10m2 --subgroup m` | [02-24](#02-24-tensors-and-cosets-of-the-point-groups-with-a-fivefold-axis---tensor---coset) |
| the same in an octagonal or dodecagonal point group | `crystod-group --coset --pg 8/mmm --subgroup 4/mmm` | [02-35](#02-35-correlations-and-cosets-of-the-octagonal-and-dodecagonal-point-groups---correlate---coset) |
| the same in an axial point group with a principal axis of order 7 to 18 | `crystod-group --coset --pg 18/mmm --subgroup 6/mmm` | [02-38](#02-38-correlations-and-cosets-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---correlate---coset) |
| **`--jahn-teller`: Jahn-Teller active modes** | | |
| find the Jahn-Teller active modes of a degenerate level | `crystod-group --jahn-teller Eg --pg m-3m` | [02-02](#02-02-symmetrized-squares-and-jahn-teller-modes---symmetric---antisymmetric---jahn-teller) |
| find the pseudo-Jahn-Teller modes that couple two levels | `crystod-group --jahn-teller Eg T2g --pg m-3m` | [02-02](#02-02-symmetrized-squares-and-jahn-teller-modes---symmetric---antisymmetric---jahn-teller) |
| find the Jahn-Teller active modes in an icosahedral, pentagonal or decagonal point group | `crystod-group --jahn-teller E1 --pg 5m` | [02-23](#02-23-pentagonal-point-groups---point-group-5-5m-52--5m--10m2) |
| the same in an octagonal or dodecagonal point group | `crystod-group --jahn-teller E2 --pg 8mm` | [02-26](#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm) |
| the same in an axial point group with a principal axis of order 7 to 18 | `crystod-group --jahn-teller E1 --pg 72` | [02-37](#02-37-character-modes-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---product---jahn-teller---decompose---ligand-field---table---spinor) |
| **`--decompose`: reduction of a representation** | | |
| decompose a representation into irreps from its characters | `crystod-group --decompose --point-group 3m --characters 3 0 1` | [02-20](#02-20-representation-decomposition---decompose) |
| the same in an icosahedral, pentagonal or decagonal point group (the characters may contain the golden ratio `tau`) | `crystod-group --decompose --pg -10m2 --characters 3 tau 1-tau -1 1 tau-2 -1-tau 1` | [02-23](#02-23-pentagonal-point-groups---point-group-5-5m-52--5m--10m2) |
| the same in an octagonal or dodecagonal point group (the characters may contain `sqrt(2)` or `sqrt(3)`) | `crystod-group --decompose --pg 822 --characters 3 sqrt2-1 1 -1-sqrt2 -1 1 -1` | [02-26](#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm) |
| the same in an axial point group with a principal axis of order 7 to 18 (the characters may contain the symbols ck = 2cos(2 pi k / M) of its table) | `crystod-group --decompose --pg 72 --characters 3 1+c1 1+c2 1+c3 -1` | [02-37](#02-37-character-modes-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---product---jahn-teller---decompose---ligand-field---table---spinor) |
| **`--tensor`: allowed form of property tensors** | | |
| get the allowed form of a property tensor (piezoelectric, elastic, Raman, ...) of a point group | `crystod-group --tensor piezoelectric --pg 4mm` | [02-21](#02-21-property-tensors---tensor) |
| the same from a space group | `crystod-group --tensor elastic --sg P6_3mc` | [02-21](#02-21-property-tensors---tensor) |
| the same from a structure file | `crystod-group --tensor piezoelectric -c POSCAR` | [02-21](#02-21-property-tensors---tensor) |
| get the Raman tensor of every Raman-active irrep | `crystod-group --tensor raman --pg m-3m` | [02-21](#02-21-property-tensors---tensor) |
| get a property tensor of an icosahedral, pentagonal or decagonal point group | `crystod-group --tensor elastic --pg m-3-5` | [02-24](#02-24-tensors-and-cosets-of-the-point-groups-with-a-fivefold-axis---tensor---coset) |
| get the phason and phonon-phason elastic constants of an icosahedral quasicrystal | `crystod-group --tensor phason-elastic --pg m-3-5` | [02-24](#02-24-tensors-and-cosets-of-the-point-groups-with-a-fivefold-axis---tensor---coset) |
| get the phason elastic constants of a pentagonal, decagonal, octagonal or dodecagonal quasicrystal (a quasiperiodic plane and a periodic axis) | `crystod-group --tensor phason-elastic --pg 10/mmm` | [02-36](#02-36-generalized-elasticity-of-the-quasicrystals-with-a-quasiperiodic-plane---tensor-phason-elastic-phonon-phason) |
| get its phonon-phason coupling constants | `crystod-group --tensor phonon-phason --pg 10/mmm` | [02-36](#02-36-generalized-elasticity-of-the-quasicrystals-with-a-quasiperiodic-plane---tensor-phason-elastic-phonon-phason) |
| get a property tensor of an octagonal or dodecagonal point group | `crystod-group --tensor piezoelectric --pg -82m` | [02-26](#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm) |
| the same for an axial point group with a principal axis of order 7 to 18 (the form of its cylindrical limit group, here D_infinity) | `crystod-group --tensor elastic --pg 72` | [02-39](#02-39-property-tensors-and-multi-electron-terms-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---tensor---multiplet) |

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

(`--product T2g T2g` alone gives `1(A1g) + 1(Eg) + 1(T1g) + 1(T2g)`; its
symmetric and antisymmetric parts are printed with `--symmetric` and
`--antisymmetric`, section 02-02, and are the singlet and triplet terms of
`--multiplet T2g2`, section 02-18.)

An irrep can also be typed in Bethe notation, the Gamma label of the reference
space group of the point group: `--product GM5+ GM5+ GM4- --point-group m-3m`
prints the output above ([section 02-13](#02-13-bethe-notation-for-point-group-irreps---pg)).
Beside the 32 crystallographic point groups, `--product` takes the icosahedral
point groups `235` and `m-3-5`
([section 02-22](#02-22-icosahedral-point-groups---point-group-235-m-3-5)) and
the seven pentagonal point groups `5`, `-5`, `52`, `5m`, `-5m`, `-10` and
`-10m2` (`--product E1 E2 --pg 5m` gives ` 1(E1) + 1(E2)`;
[section 02-23](#02-23-pentagonal-point-groups---point-group-5-5m-52--5m--10m2))
and the five decagonal point groups `10`, `10/m`, `1022`, `10mm` and `10/mmm`
(`--product E1 E1 --pg 1022` gives ` 1(A1) + 1(A2) + 1(E2)`;
[section 02-25](#02-25-decagonal-point-groups---point-group-10-10m-1022-10mm-10mmm)),
and the seven octagonal and the seven dodecagonal point groups `8`, `-8`,
`8/m`, `822`, `8mm`, `-82m`, `8/mmm`, `12`, `-12`, `12/m`, `1222`, `12mm`,
`-122m` and `12/mmm` (`--product E2 E2 --pg 822` gives
` 1(A1) + 1(A2) + 1(B1) + 1(B2)`;
[section 02-26](#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm)),
with exact characters.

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
- Products landing on symmetry lines outside the tabulated special points
  (DT, SM, LD, ...) are decomposed with on-the-fly `spgrep` small irreps and
  marked `[non-tabulated]`.
- When the stars of k and -k are distinct (a line that no symmetry element
  reverses), the star at the positive line parameter keeps the ISO-IR name
  and the other one carries the name ISOTROPY gives the -k partner, with the
  conjugate irreps (`P1 x X1 = LD1 + LD2 + LE1 + LE2` in I4: `LE1` is the
  conjugate of `LD1`). At a special point whose -k star is not tabulated (PA
  of I-4, KA and HA of P3) and on such lines `crystod`, `--atomic-orbital`,
  `crystod-phonon` and `crystod-mag` use the same names (`PA1` is the complex
  conjugate of `P1`); see
  [Irrep labels and the frame of a structure](theory-representations.md#irrep-labels-and-the-frame-of-a-structure).

This is the offline counterpart of the **DIRPRO** program of the Bilbao
Crystallographic Server. If you use this feature in a publication, please
cite M. I. Aroyo, A. Kirov, C. Capillas, J. M. Perez-Mato and H. Wondratschek,
*Acta Cryst.* **A62**, 115-128 (2006), and the ISO-IR tables: H. T. Stokes,
B. J. Campbell and R. Cordes, *Acta Cryst.* **A69**, 388-395 (2013).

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

The columns are the conjugacy classes with their sizes in parentheses. The
characters of the 32 crystallographic point groups are computed with spgrep;
the class names, the matrices and the irrep names follow phonopy's convention
([Character tables of the 32 crystallographic point groups](theory-representations.md#character-tables-of-the-32-crystallographic-point-groups-in-bethe-notation)).
Every row has the Mulliken name and the Bethe notation in brackets: the Gamma
label of the reference space group of the point group (P3m1 for 3m), the label
that `--pg` also reads ([section 02-13](#02-13-bethe-notation-for-point-group-irreps---pg)). A
complex-conjugate pair, one row, carries its pair label (` E [GM3GM4]` in 4).
The other blocks of the point-group modes print the Mulliken names alone.
The icosahedral point groups `235` (= `532`) and `m-3-5` have exact tables with
tau = (1 + sqrt(5))/2, and their irreps can be multiplied in the same way
([section 02-22](#02-22-icosahedral-point-groups---point-group-235-m-3-5)).
The seven pentagonal point groups `5`, `-5`, `52`, `5m`, `-5m`, `-10` and
`-10m2` (C5, S10, D5, C5v, D5d, C5h, D5h) have exact tables as well, and
their irreps are multiplied in the same way; they serve `--table`, `--basis`,
`--generate-basis`, `--product`, `--jahn-teller`, `--decompose`,
`--ligand-field`, `--multiplet`, `--correlate`, `--tensor`, `--coset` and
`--isotropy`, the modes that 235 and m-3-5 serve
([section 02-23](#02-23-pentagonal-point-groups---point-group-5-5m-52--5m--10m2);
`--tensor` and `--coset` in
[section 02-24](#02-24-tensors-and-cosets-of-the-point-groups-with-a-fivefold-axis---tensor---coset),
`--isotropy` in
[section 02-12](#02-12-isotropy-subgroups-of-the-point-groups-with-a-fivefold-axis---isotropy)),
and so do the five decagonal point groups `10`, `10/m`, `1022`, `10mm` and
`10/mmm` (C10, C10h, D10, C10v, D10h;
[section 02-25](#02-25-decagonal-point-groups---point-group-10-10m-1022-10mm-10mmm)).
The fourteen octagonal and dodecagonal point groups `8`, `-8`, `8/m`, `822`,
`8mm`, `-82m`, `8/mmm` and `12`, `-12`, `12/m`, `1222`, `12mm`, `-122m`,
`12/mmm` (C8, S8, C8h, D8, C8v, D4d, D8h, C12, S12, C12h, D12, C12v, D6d,
D12h) serve these modes as well
([section 02-26](#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm);
`--correlate` and `--coset` in
[section 02-35](#02-35-correlations-and-cosets-of-the-octagonal-and-dodecagonal-point-groups---correlate---coset),
`--isotropy` in
[section 02-29](#02-29-isotropy-subgroups-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---isotropy)).
69 more axial point groups are served by `--table`, `--isotropy`
([section 02-29](#02-29-isotropy-subgroups-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---isotropy)),
`--product`, `--jahn-teller`, `--decompose` and `--ligand-field`
([section 02-37](#02-37-character-modes-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---product---jahn-teller---decompose---ligand-field---table---spinor)),
`--correlate` and `--coset`
([section 02-38](#02-38-correlations-and-cosets-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---correlate---coset)),
`--tensor` and `--multiplet`
([section 02-39](#02-39-property-tensors-and-multi-electron-terms-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---tensor---multiplet)):
those with a principal axis of order 7, 9, 11 and 13 to 18 (`7`, `-7`, `-14`, `72`, ..., `18/mmm`) and
`-16`, `-162m`, `-20`, `-202m`, `-24`, `-242m` (S16, D8d, S20, D10d, S24,
D12d); their tables print the values that have no short closed form as `c1`,
`c2`, ... with a legend
([section 02-27](#02-27-axial-point-groups-with-a-principal-axis-of-order-7-to-18---table---point-group-7--18mmm)).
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

- The header names the k point (`M`) also for a non-representative arm such
  as `(0, 1/2, 1/2)`; the rows carry the ISO-IR labels transported from the
  tabulated arm (`irrep_N` is the internal `spgrep` name, `MN+/-` the
  physical label).
- The columns are individual symmetry operations in Seitz notation, not
  classes as in a point-group table. These are exactly the characters
  against which the SALC, phonon, and spin analyses are reduced.
- Any coordinates of a k point are accepted, and every spelling of one k
  point gets the same labels. A k point whose star ISO-IR tabulates only
  through -k (`PA`), and the -k partner on a line that no symmetry element
  reverses (`DU`), carry ISOTROPY's partner name and the complex-conjugate
  rows; see
  [Irrep labels and the frame of a structure](theory-representations.md#irrep-labels-and-the-frame-of-a-structure)
  and the examples in
  [k-point spellings in the space-group character tables](theory-representations.md#k-point-spellings-in-the-space-group-character-tables).
- `--kpoint` also takes the name of a special point (`--kpoint R`). With
  `--spinor` the double-valued characters and the time-reversal cases
  follow the table ([section 02-32](#02-32-double-group-character-tables-of-the-little-group---table---sg---kpoint---spinor)).

## 02-02. Symmetrized squares and Jahn-Teller modes (`--symmetric`, `--antisymmetric`, `--jahn-teller`)

*Example directory: `example/02-02_symmetric_square` (testsuite section 02-02); after pip install: `crystod-example 02-02`*

`--symmetric` and `--antisymmetric` split the square of one irrep into its two
parts, and `--jahn-teller` reads the vibronic selection rules off them. They
answer which quadratic forms, strains or two-electron terms an irrep carries,
and which vibrations can distort a degenerate electronic level: questions of
ligand-field, Jahn-Teller and Landau analyses. The squares of a
double-valued irrep (`--product -GM8+ -GM8+ --sg Pm-3m --symmetric
--antisymmetric`) are in [section 02-31](#02-31-direct-products-with-double-valued-irreps---product).

```{seealso}
**Theory:** [Symmetrized squares and vibronic selection rules](theory-representations.md#symmetrized-squares-and-vibronic-selection-rules-crystod-group---symmetric---antisymmetric---jahn-teller) —
the characters of the two parts of a square, why the Jahn-Teller and
pseudo-Jahn-Teller modes are read off them, and why the identity irrep enters
the antisymmetric square of a complex-type irrep; with worked physical
examples: the square of a vector as scalar product, quadrupole and vector
product, operators even and odd under time reversal, and the strain coupling,
angular momentum, overtones and Raman tensors of phonons.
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

- `* Result *` is the plain product of section 02-01-A; each flag adds one block.
  The two irreps given to `--product` must be the same.
- `[T2g x T2g]` and `{T2g x T2g}` are the symmetric and antisymmetric parts;
  the `dimension:` line checks that they add up to n(n+1)/2 and n(n-1)/2.
- The symmetric part holds the quadratic forms of the components, the
  vibronic couplings and the orbital parts of two-electron singlets; the
  antisymmetric part holds the two-electron triplets. They are the spin
  singlets and triplets of two electrons in the level: `--multiplet T2g2`
  (section 02-18) gives `^3T1g` from the antisymmetric square and
  `^1A1g + ^1Eg + ^1T2g` from the symmetric one.
- For a vector irrep such as T1u the symmetric part is the scalar product and
  the quadrupole (`[T1u x T1u] = A1g + Eg + T2g`) and the antisymmetric part
  the vector product, an axial vector (`{T1u x T1u} = T1g`); see
  [The square of a vector](theory-representations.md#the-square-of-a-vector-scalar-product-quadrupole-and-vector-product).
- The point-group tables list a pair of complex-conjugate irreps as one real
  irrep (`E` of 3, 4, 6, `Eg` of m-3, ...), counted once per real copy:
  `--product E E --pg 3` gives `2(A) + 1(E)`, with `[E x E] = A + E` and
  `{E x E} = A`.
- An irrep can also be typed in Bethe notation: `--product GM5+ GM5+ --pg m-3m
  --symmetric --antisymmetric` prints the output above, `--jahn-teller GM3+
  --pg m-3m` is `--jahn-teller Eg --pg m-3m`, and a complex-conjugate pair is
  typed as its pair label (`GM2GM3` for E of 3;
  [section 02-13](#02-13-bethe-notation-for-point-group-irreps---pg)).

### 02-02-B. Jahn-Teller and pseudo-Jahn-Teller modes

With one degenerate level, `--jahn-teller` lists the **Jahn-Teller active**
modes, the vibrations that couple linearly to the level; with two levels, the
**symmetry-allowed pseudo-Jahn-Teller coupling modes** that can mix them:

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

- `JT-active` (one irrep) is `[Gamma x Gamma]` without the identity irrep:
  the modes that couple linearly to the degenerate level. For `Eg` this is
  the E x e problem of an octahedral Eg level (the Q2, Q3 modes);
  `--jahn-teller T1u --pg m-3m` gives `JT-active: Eg + T2g`, and a
  nondegenerate level prints `JT-active: none`.
- `symmetry-allowed coupling modes` (two irreps) are the non-totally-symmetric
  irreps of the plain product: the modes that can mix the two levels. This is
  a necessary condition only; whether the mixing makes the high-symmetry
  structure unstable depends on the energy gap and the vibronic coupling
  constant, which symmetry does not give (I. B. Bersuker, *The Jahn-Teller
  Effect*, Cambridge University Press, 2006).
- With two identical labels (`--jahn-teller T1u T1u --pg m-3m`) an extra line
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

### 02-02-C. Space groups

With `--sg`, the squares of a full space-group irrep are reduced into the full
irreps at the stars of `k_a + k_b` (sums of two arms of the star), with the
ISO-IR labels of section 02-01-B:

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

- For R, `2k` is a reciprocal-lattice vector, so every term is at Gamma: the
  strains the octahedral tilt drives (GM3+ and GM5+, see `--secondary` in
  section 02-04) and the single quadratic invariant (GM1+, `I2_1` of section 02-04).
- For a star of several arms the square also has terms at the sums of two
  arms: `[X5+ x X5+]` of Pm-3m has `GM1+ + GM2+ + 2GM3+ + GM5+` at Gamma and
  `M1+ + M4+ + M5+` at M (X + X' = M).
- A complex-type irrep is squared in its physically irreducible real form
  `D + D*`, which a `note:` line names (`--product P1 P1 --sg I4/mcm
  --symmetric` squares `P1P3`, dimension 4). The identity irrep then also
  occurs in the antisymmetric square.

**Limits.** `--jahn-teller` takes point groups only, and both modes treat
spinless (single-valued) irreps. With `--sg` the squared irrep must be a
tabulated irrep of a special k point. Both modes also take the icosahedral
point groups `235` and `m-3-5` ([section 02-22](#02-22-icosahedral-point-groups---point-group-235-m-3-5))
and the seven pentagonal point groups `5`, `-5`, `52`, `5m`, `-5m`, `-10`
and `-10m2` (`--jahn-teller E1 --pg 5m` gives `JT-active: E2`;
[section 02-23](#02-23-pentagonal-point-groups---point-group-5-5m-52--5m--10m2)),
and the five decagonal point groups `10`, `10/m`, `1022`, `10mm` and `10/mmm`
(`--jahn-teller E3g --pg 10/mmm` gives `JT-active: E4g`;
[section 02-25](#02-25-decagonal-point-groups---point-group-10-10m-1022-10mm-10mmm)),
and the fourteen octagonal and dodecagonal point groups
(`--jahn-teller E2 --pg 8mm` gives `JT-active: B1 + B2`;
[section 02-26](#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm)).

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
order parameter; the command lists every direction with its subgroup, or
gives one subgroup in full. The value the flag takes is the **parent** group.

```{seealso}
**Theory:** [Isotropy subgroup of an order-parameter direction](theory-isotropy-subgroups.md#isotropy-subgroup-of-an-order-parameter-direction-crystod-group---parent) —
the definition H(eta) = {g : D(g) eta = eta}; [Complex- and pseudoreal-type irreps](theory-isotropy-subgroups.md#complex--and-pseudoreal-type-irreps-doubled-real-form) —
the realification of D + D*, and the conjugate-gauge and origin matching
behind these pair labels.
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

— the complete Howard-Stokes octahedral-tilt classification of perovskites, in
one command. Give a direction to get that subgroup in full, with the cell
relation you need to build it. With a direction (and with `--invariants`,
`--degree` and `--secondary`), three lines under the irrep give the two
symmetry conditions for a continuous (second-order) transition: the
**Landau condition** (no cubic invariant of the order parameter) and the
**Lifshitz condition** (no invariant of the form Q_i dQ_j/dx - Q_j dQ_i/dx,
which would make the order parameter modulate away from its k point); both
are explained in [section 02-04](#02-04-invariant-polynomials---invariants):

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

- `irrep`: the irrep with the order-parameter direction; `subgroup`: the
  number and symbol of the isotropy subgroup; `size`: the cell size; `index`:
  the index [G:H].
- Zone-boundary irreps carry their full star (order-parameter dimension =
  arms x small dimension) and the cell enlargement is detected automatically.
- Following ISOTROPY, the order-parameter components are grouped arm by
  arm: `;` separates the star arms and `,` the components within one arm
  (R4+ of Pm-3m: one arm x small dim 3 -> `(a,a,b)`; M3+: three arms x small
  dim 1 -> `(a;b;c)`; X5+: three arms x small dim 2 -> `(a,b;0,0;0,0)`).
- A decimal is printed with as many digits as it takes not to read as an
  exact fraction it is not (`0.7504a`, never `0.75a` = 3/4 a), and a ratio is
  printed as small integers only when it is exactly that ratio, so every
  direction a table prints either reads back to its own subgroup or is
  refused.
- When the induced irrep is of complex or pseudoreal type (Frobenius-Schur
  indicator 0 or -1), the order parameter lives in the physically
  irreducible **doubled real form**: the order-parameter dimension doubles
  and the irrep is reported under an ISOTROPY-style pair label
  (`crystod-group --parent Ia-3d --irrep P2` prints `P1P2`, order-parameter
  dimension 8). Separately tabulated +k/-k stars pair across the stars in the
  same way (`P1` of I-42d -> `P1PA1`, `H1` of P3 -> `H1HA1`); the pair labels
  are those of the ISOSUBGROUP tables (`K2KA2` and `K3KA3` at K of P3, `H3H6`
  and `H4H5` at H of P6_3/m).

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
special k point** are printed as a single table, in the order of the ISO-IR
tables — the survey to start from when the irrep of the distortion is not
known yet.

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

- Each irrep contributes exactly the rows of its own `--irrep` table, so
  `GM4-` above is the ferroelectric table (P4mm, R3m, Amm2, ...) and `GM3+`
  the Jahn-Teller one.
- The second line of the `* Kpoint *` block gives the tabulated arm and the
  number of arms of the star.
- The two members of a complex-conjugate pair share one physically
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
- The label column is as wide as the longest label of the k point. The notes
  of the single-irrep mode are collected under the table. If the enumeration
  of one irrep fails, the others are still printed and the failed irrep is
  named in a `note: LABEL: not enumerated (...)` line; the command exits with
  an error only when no irrep of the k point could be enumerated.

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
**coupled** order parameters — the stabilizers on the direct sum of the
irreps, i.e. the space groups reached when several distortions condense
simultaneously.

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

- The single-irrep tables of every given irrep are printed first, then the
  coupled table.
- The first column of the coupled table groups the components irrep by
  irrep, and every irrep keeps its own free-parameter letters (X3-: a, b;
  X2+: c, d -- the amplitudes of different irreps are always independent).
- Every coupled direction condenses *all* the irreps with nonzero amplitude
  (a zero irrep would just reproduce the single-irrep tables above).
- The arm combinations matter: for the n = 2 Ruddlesden-Popper structure
  above, condensing the octahedral rotation (X2+) and tilt (X3-) at the
  *same* X arm gives the polar hybrid-improper ferroelectric ground state
  `Cmc2_1` (= A2_1am, as in Ca3Ti2O7), while *crossed* arms give nonpolar
  `Pnma`.

`--order-parameter` then takes the concatenated components
(`--order-parameter 0 a 0 c` above resolves to Cmc2_1), and
`--parent Pm-3m --irrep R4+ M3+` reproduces the full Howard-Stokes table of
*mixed* perovskite tilt systems (a-a-c+ = `R4+(0,a,a) M3+(a;0;0)` -> Pnma,
a+a+c- -> P4_2/nmc, a0b-c+ -> Cmcm, ...).

`--parent` is the offline counterpart of **ISOSUBGROUP** of the ISOTROPY
Software Suite (https://iso.byu.edu) and reproduces its published strata
tables. Where a stratum's enantiomorphic partner differs from the ISOTROPY
software, a note is printed under the output.

```{seealso}
**Theory:** [Validation against ISOSUBGROUP](theory-isotropy-subgroups.md#validation-of-crystod-group---parent-against-isosubgroup) — the exhaustive validation sweep, the known exceptions, and the citation to give if you use this feature.
```

## 02-04. Invariant polynomials (`--invariants`)

*Example directory: `example/02-04_invariants` (testsuite section 02-04); after pip install: `crystod-example 02-04`*

`--invariants` writes down the Landau free energy of a structural (or any
other) order parameter: the terms allowed in the expansion, whether a
continuous transition is possible, how several order parameters couple and
which secondary distortions a given direction drives. It is meant for anyone
who models a phase transition or interprets a distortion found by a
calculation or a refinement. The command lists a basis of the **invariant
polynomials** of the order-parameter components degree by degree, up to
`--degree N` (default 4), in place of the isotropy-subgroup table.

```{seealso}
**Theory:** [Landau free-energy invariants and the Landau and Lifshitz conditions](theory-representations.md#landau-free-energy-invariants-and-the-landau-and-lifshitz-conditions-crystod-group---invariants) —
the free energy as an invariant polynomial, how the invariants are found and
checked against the Molien series, why ISOTROPY INVARIANTS can print other
polynomials, how the cubic and Lifshitz invariants are counted, and how
`n_free` of the secondary order parameters is computed.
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

- `Q1, Q2, ...` are the order-parameter components in the real basis of the
  direction patterns of `--parent` (component `Q1` is the letter `a` of the
  first slot, and so on, arm by arm; a complex-type pair such as `R4R5` of
  P-43n has its real and imaginary components arm by arm).
- For every degree the number of linearly independent invariants is given.
  Products of lower-degree invariants (`I2_1^2`) are listed by name; the
  remaining **new** invariants are named `I<degree>_<n>` and written out in
  reduced row-echelon form (graded lexicographic order, `Q1^n` first), with
  exact coefficients (fractions, multiples of `sqrt(2)`, `sqrt(3)`,
  `sqrt(6)`) where they exist and six decimals otherwise.
- The number of invariants at every degree is checked against the **Molien
  series** (the line `Numbers of invariants checked against the Molien
  series.`); a mismatch stops the command with an error.
- `degree 3: none` is the **Landau condition**, one of the two symmetry
  requirements for a continuous transition; it is necessary but not
  sufficient. The other is the **Lifshitz condition** (below). The three-arm
  M1+ of Pm-3m, for instance, has the cubic invariant `I3_1 = Q1*Q2*Q3`
  (`example/02-04_invariants`), while the in-phase tilt M3+ has none.
- Coefficients printed with six decimals are not exact: they appear when the
  real basis chosen for the irrep (at the W points of Fm-3m, for example)
  makes the coefficients irrational, so they depend on that basis. The
  Python objects keep the full-precision values.
- The last two lines name the conventions and validation reference, ISOTROPY
  INVARIANTS. Its polynomials can look different (permuted or rotated
  components), while the numbers of invariants agree.

**Limits.** `--invariants` takes the tabulated irreps of the special k points
(not `--kpoint` and not the symmetry lines). A degree whose linear problem
has more than 20000 monomials (a 12-component irrep at degree 8, for
example) is refused before any work with `ERROR: ... lower --degree`; above
5000 a warning is printed.

### Landau and Lifshitz conditions

The runs with `--invariants`, `--order-parameter`, `--degree` or
`--secondary` print both conditions under the irrep; the plain enumeration
`--parent SG --irrep IR [IR2 ...]` and the `--parent SG --kpoint K` table
leave them out. The breathing irrep M1+ of Pm-3m fails the Landau condition:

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

- **Landau condition**: the number of cubic invariants (the `degree 3`
  count above). A cubic term makes the transition first order.
- **Lifshitz condition**: the number of independent Lifshitz invariants
  Q_i dQ_j/dx - Q_j dQ_i/dx. A Lifshitz term makes a modulated
  (incommensurate) phase near the k point more favourable than the
  commensurate one; at W of Fm-3m, for example, W5 has one.
- The verdict line says whether a continuous transition is allowed, or
  which condition forbids it (`(Landau)`, `(Lifshitz)`, `(Landau and
  Lifshitz)`).
- Both conditions are symmetry requirements: necessary, not sufficient. A
  transition that satisfies both can still be first order.

### Direct sums and coupling terms

Several `--irrep` labels give the invariants of the **direct sum**: the
variables are named `<label>_<n>`, and the invariants are listed by
**multidegree** (the degree in the components of every irrep), in the order
of total degree and then from the first irrep to the last. A multidegree
whose every entry is at least 1 is a **coupling term**; the lowest one is
named after the list. With two octahedral modes and a polar mode of the
n = 2 Ruddlesden-Popper parent, this is the trilinear term of hybrid improper
ferroelectricity (Benedek and Fennie, Phys. Rev. Lett. 106, 107204 (2011)):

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

The components line separates the irreps with ` | `. The coupling term
counts every invariant of its multidegree, products of lower-degree
invariants included: for the two perovskite tilts `--irrep R4+ M3+` the
lowest coupling is the biquadratic `degree (2, 2), 2 invariants`, and up to
degree 3 the line reads `No coupling term up to total degree 3`. A coupling
invariant may still vanish for a particular order-parameter direction (the
amplitudes may sit on star arms that the term does not connect);
`--secondary` below tests the coupling in a given direction.

### Free energy along a direction

With `--order-parameter`, `--invariants` also prints the free energy
restricted to that direction: every invariant is evaluated on the direction
pattern, polynomials that vanish or depend linearly on the others are
dropped, and the rest is given per degree (separated by `; `):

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

`(a,0,0)` [I4/mcm] and `(a,a,a)` [R-3c] both reduce to `a^2` and `a^4`: a
one-parameter direction has a single term per even degree. The bracket names
the isotropy subgroup of the direction.

### Secondary order parameters (`--secondary`)

When an order parameter condenses along a direction, every other irrep with
a component fixed by the isotropy subgroup H may appear as well, driven by a
coupling term `Q^m eta`. `--secondary` (with `--order-parameter`) lists these
**secondary order parameters** after the isotropy subgroup.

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

- `irrep`, `k`, `dim`: the ISO-IR label (pair label for a complex pair), the
  tabulated k vector of its star (primitive basis) and the order-parameter
  dimension.
- `n_free`: the number of free parameters of the irrep fixed by H, i.e. the
  dimension of its fixed space.
- `direction`: that fixed space as a direction pattern of the irrep (its own
  letters, starting from `a`).
- `coupling`: the lowest coupling term to the primary order parameter Q that
  does not vanish when Q lies in the fixed space of H (the stratum of the
  direction, which is the direction itself unless it is non-generic, such as
  Fm-3m W1 `(a;0;0;0;0;0)` whose fixed space is `(a;b;0;0;0;0)`),
  `Q^m eta` (`Q1^i Q2^j eta` for two primary irreps; equally low terms are
  separated by `, `); `> N` when there is none up to total degree N
  (`--degree`, default 4), and `> N (monomial limit)` when the search stopped
  because the next degree has more than 20000 monomials. It is `-` for the
  primary irreps.
- `type`: `primary` (a given irrep), `polar` (a Gamma irrep other than the
  identity in the polar vector representation: the subgroup is polar),
  `strain` (the identity irrep, or a Gamma irrep in the symmetric square of
  the vector representation: a spontaneous strain), `other`.
- A listed irrep is *allowed* to appear: its component is not forbidden by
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

**Limits.** The candidates are the irreps of the Gamma point and of the tabulated special
k points with a star arm in the reciprocal lattice of the subgroup's
translations (the others average to zero over those translations). Points of
that reciprocal lattice on symmetry lines or planes have no tabulated irreps
and are not covered; when there are any, a `not covered` line lists them.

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

Section 02-03 goes from an irrep to its subgroups. `--child` goes the other
way: given the parent G and the space-group type H of an observed
low-symmetry phase (symbol or number), it lists every order-parameter
direction of every irrep at the special k points of G whose isotropy
subgroup has type H, and with `--coupled` the pairs of irreps that give H
together. It answers "which distortion of the parent can produce this
phase?", the offline counterpart of the reverse search of ISOSUBGROUP.

```{seealso}
**Theory:** [Reverse lookup of isotropy subgroups: coupled pairs and enantiomorphs](theory-isotropy-subgroups.md#reverse-lookup-of-isotropy-subgroups-coupled-pairs-and-enantiomorphs-crystod-group---child) —
how the coupled pairs are searched, and why an enantiomorphic partner type
counts as a match in a parent with improper operations but not in a Sohncke
parent.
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

- Each row is a stratum: the set of order-parameter directions with one
  isotropy subgroup, up to conjugacy in G.
- `irrep`, `k`, `direction`: the stratum, exactly as
  `--parent Pm-3m --kpoint K` lists it; `--parent SG --irrep IR
  --order-parameter ...` with that direction reproduces the row. The
  octahedral tilt `R4+(0,0,a)` of the perovskites is the second row.
- `size`, `index`: the cell size (primitive volume ratio) and the index
  [G:H].
- `conventional basis`, `origin`: the setting of the subgroup (rows in
  parent conventional units), as `--order-parameter` prints it; the origin is
  reduced into [0,1) by a parent lattice translation, so `--order-parameter`
  may print it shifted by whole cell vectors.
- The progress lines and the `* Isotropy table *` block report the cached
  table the lookup reads (below).

**Limits.** Only the special k points of the ISO-IR tables are covered (no
symmetry lines or planes), and `--coupled` searches pairs of two distinct
irreps (not three or more order parameters, and not two copies of one
irrep).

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
several, as a group-subgroup lattice: the parent at the top, every stratum,
and the kernel (the subgroup of the generic order parameter) at the bottom,
in layers by index. It shows at a glance which phases a set of order
parameters can produce and which of them are group-subgroup related (a
requirement for a continuous transition between two of them), the picture
behind tilt classifications such as that of Howard and Stokes.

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
  [G:H]); `edges` counts the lines, `dashed` those from the parent that
  cannot be continuous (below).
- `* Nodes *` has one row per stratum: every stratum of the representation,
  including those in which only some of the irreps condense (the
  single-irrep tables of section 02-03, `R4+(0,0,a)` = I4/mcm, `M3+(0;0;d)` =
  P4/mbm, ...). Two nodes of one type (P4/mbm with cell size 2 and 4) are
  different embeddings, told apart by their directions.
- `maximal in` lists the nodes a node hangs from: B lies below A when some
  parent image of the fixed space of A lies inside the fixed space of B (for
  isotropy subgroups, H_B is a subgroup of a conjugate of H_A); the inclusion
  is transitively reduced.
- `from parent` is `solid` or `dashed` for a line from the parent and `-`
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

**Python API.** `group.subgroup_graph("Pm-3m", ["R4+", "M3+"])` returns a
`SubgroupGraph` with the `GraphNode` and `GraphEdge` records, the full
inclusion relation (`inclusions`, `contains(a, b)`) and the Landau and
Lifshitz records of the irreps; `subgroup_graph.format_html` and
`format_dot` render it. The MCP tool is `crystod_subgroup_graph` (`parent`,
`irreps`; the nodes by index layer and the solid or dashed edge list, as
text).

## 02-07. Symmetry-mode analysis (`--supergroup-cif`)

*Example directory: `example/02-07_symmetry_mode` (testsuite section 02-07); after pip install: `crystod-example 02-07`*

Decompose the distortion between a high-symmetry and a low-symmetry
structure of the same compound into symmetry-adapted modes of the parent
space group: which irreps of the parent are present, with which amplitude,
and which isotropy subgroup each mode has. It is the offline counterpart of
**AMPLIMODES** of the Bilbao Crystallographic Server.

```{seealso}
**Theory:** [Symmetry-mode analysis internals](theory-isotropy-subgroups.md#symmetry-mode-analysis-algorithm-internals-and-amplimodes-validation) —
the lattice and origin handling, the group-subgroup remapping, the
completeness checks, the validation against Bilbao AMPLIMODES, and the
citation to give if you use this feature;
[Symmetry-mode analysis: settings, domains and comparison with AMPLIMODES](theory-isotropy-subgroups.md#symmetry-mode-analysis-settings-domains-and-comparison-with-amplimodes-crystod-group---supergroup-cif) —
which setting and which order-parameter direction are printed, the gauge and
the AMPLIMODES agreement of modes at non-special k points, and the
conventions that read differently in AMPLIMODES and ISODISTORT.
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
  25 (`sym_mode_K2SeO4`, `sym_mode_SrTiO3`, `sym_mode_La3Ni2O7`, ...), so a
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

In Python, `crystod.group.SymmetryModeAnalysis` returns the same
decomposition and writes no files. Each entry of
`SymmetryModeAnalysis(...).modes` returns the printed direction, subgroup and
index from `label_info()`; `domain_label` is the direction of the child as
given and `representative_label` the representative of its stratum on its
own.

### Order parameters at non-special k points

A few materials condense modes at k points that are **not special points**
of the parent — points on symmetry lines with a fractional free parameter.
The classic case is the PbZrO3 antiferroelectric, whose Pbam ground state
(8x the cubic primitive cell) involves the Sigma point (1/4,1/4,0) and the
S point (1/4,1/2,1/4). Its two structures are in `debug2_PbZrO3/` of the
example directory, which is not in the pip package (it stays in the CrystOD
development tree):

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

At zone-boundary points of non-symmorphic groups, and at Γ of groups whose
point group has complex irreps (3, -3, 4, -4, 4/m, 6, -6, 6/m, 23, m-3), an
irrep can be of **complex type**: its characters are not real, and its
complex conjugate is another tabulated irrep; the two form one physically
irreducible order parameter. The decomposition lists such a pair on **one
line**, labelled by both names as ISODISTORT does (`GM2+GM3+`, `R1+R3+`,
`B1BA1` when the conjugate lives on the -k star). Pyrite-type FeS2 (Pa-3) with
small random displacements in the fcc-type double cell, whose folding stars Γ
and R carry both kinds (`example/02-07_symmetry_mode`):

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

### When the mapping is redone in a group-subgroup setting (the NOTE line)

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

## 02-08. POSCAR <-> CIF (`--poscar2cif` / `--cif2poscar`)

*Example directory: `example/02-08_poscar2cif` (testsuite section 02-08); after pip install: `crystod-example 02-08`*

Convert a POSCAR into a CIF laid out like the files of the Bilbao
Crystallographic Server, and back.

```{seealso}
**Theory:** [Validation of the Bilbao-style CIF writer](theory-representations.md#validation-of-the-bilbao-style-cif-writer) —
the reference files and round trips the conversion was checked against.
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

A CIF or POSCAR is usually written in the default setting of its space
group, but a space group with a choice of axes, unique axis, cell choice,
origin or rhombohedral/hexagonal axes has several settings, the Hall-symbol
entries of the International Tables (90 of the 230 groups, up to 18 for the
monoclinic ones). `--cif-axis` lists every setting of the space group of a
CIF or POSCAR, in the order of VESTA's "Setting" list and the International
Tables, with the lattice parameters the file's own cell has in each of them;
`--cif2poscar --spacegroup-set` writes the structure in one of them.

```{seealso}
**Theory:** [How the axis settings of `crystod-group --cif-axis` are derived](theory-representations.md#how-the-axis-settings-of-crystod-group---cif-axis-are-derived) —
the transformation of the coordinates and lattice vectors, and how the
settings follow from spglib's standardization and the matrices of the
International Tables.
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

`--cif2poscar --spacegroup-set SETTING` writes the structure in one of the
listed settings. `SETTING` is the symbol (spaces, `/` and `_` may be left
out: `Amam`, `'A m a m'`, `P21n`), the No. of the table (`4`) or spglib's
choice string (`-cba`, `b2`, `2`, `R`, `2ba-c`); the input may be a CIF or a
POSCAR:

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
symmetry line. It has three forms, one example each below.

```{seealso}
**Theory:** [Subduction: correlation tables and compatibility relations](theory-representations.md#subduction-correlation-tables-and-compatibility-relations-crystod-group---correlate---correlate-kpath) —
the subduction behind the three forms, how the point-group correlation table
is generated and checked, and how the compatibility relations are evaluated
at `kdelta` and compare with the Delta labels of Bouckaert, Smoluchowski and
Wigner.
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
into A1g + B1g. The icosahedral point groups `235` and `m-3-5` can be G as
well (`--correlate --pg m-3-5 --subgroup m-3`, [section 02-22](#02-22-icosahedral-point-groups---point-group-235-m-3-5)),
with their crystallographic and pentagonal subgroups, and so can the seven
pentagonal point groups `5`, `-5`, `52`, `5m`, `-5m`, `-10` and `-10m2`
(`--correlate --pg -10m2 --subgroup mm2`,
[section 02-23](#02-23-pentagonal-point-groups---point-group-5-5m-52--5m--10m2))
and the five decagonal point groups `10`, `10/m`, `1022`, `10mm` and `10/mmm`,
with their crystallographic, pentagonal and decagonal subgroups
(`--correlate --pg 10/mmm --subgroup -10m2`,
[section 02-25](#02-25-decagonal-point-groups---point-group-10-10m-1022-10mm-10mmm)),
and the fourteen octagonal and dodecagonal point groups `8`, ..., `8/mmm` and
`12`, ..., `12/mmm`, with their crystallographic, octagonal and dodecagonal
subgroups (`--correlate --pg 8/mmm --subgroup 4/mmm`,
[section 02-35](#02-35-correlations-and-cosets-of-the-octagonal-and-dodecagonal-point-groups---correlate---coset)).

How to read the output:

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

Given the structure files of a high-symmetry phase and of a low-symmetry
phase, this form lists, for every special k point of the parent space group
G, the small irreps of the space group H of the low-symmetry phase that every
irrep of G becomes; `--spinor` adds the double-valued irreps.

```{seealso}
**Theory:** [Wave-vector sectors in the group-subgroup correlation](theory-representations.md#wave-vector-sectors-in-the-group-subgroup-correlation)
and the sections after it — how parent arms are grouped into the stars of H,
the checks on every row, the frame of the labels of H, the comparison with
DCORREL (with the BaTiO3 and AlF3 pairs) and the double-valued
correspondence with the Bilbao numbers.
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
splits into; every band of a calculation with spin-orbit coupling carries
one of them. No structure file is needed. For the levels of an orbital shell
in a point-group field the same relations, with the names of the
double-group tables, are printed by `--ligand-field ORB --pg PG --spinor`
([section 02-17](#02-17-ligand-field-splitting---ligand-field)). The characters of the
double-valued irreps at one k point, with their time-reversal degeneracies,
are printed by `--table --sg SG --kpoint K --spinor`
([section 02-32](#02-32-double-group-character-tables-of-the-little-group---table---sg---kpoint---spinor)),
and how the double-valued irreps connect along a line by
`--correlate-kpath --sg SG --kpoint K0 K1 --spinor` ([section 02-33](#02-33-compatibility-relations-of-double-valued-irreps---correlate---correlate-kpath---spinor)).

```{seealso}
**Theory:** [Spin-orbit compatibility relations of single-valued irreps](theory-representations.md#spin-orbit-compatibility-relations-of-single-valued-irreps-crystod-group---correlate-double-group) —
how the relations are computed from a generic structure and checked over all
230 space groups, how they read in Koster's notation, and why a tied pair of
double-valued irreps does not change them.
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
  complex-conjugate pair (ordered after the single-valued ISO-IR labels):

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

## 02-11. Isotropy subgroups of the crystallographic point groups (`--isotropy`)

*Example directory: `example/02-11_crystallographic_point_group_isotropy` (testsuite section 02-11)*

`--isotropy --point-group PG --irrep IR` (section 02-12) takes the 32
crystallographic point groups as well. For them it prints the table of
`crystod-group --parent SG --irrep GMn` (section 02-03), where SG is the
reference space group of the Bethe notation (section 02-13: Pm-3m for m-3m,
P6/mmm for 6/mmm, P-42m for -42m) and GMn the Bethe label of the irrep. The
directions, the rows, their order and the indices are exactly those of
`--parent`; every row gets the point group of its isotropy subgroup and the
order of that point group, and the last column keeps the space-group type
that `--parent` prints. So `--isotropy --pg m-3m --irrep T2g` answers in the
language of the point group what `--parent Pm-3m --irrep GM5+` answers for
the crystal: which symmetry an order parameter of T2g (a shear strain, or a
quadrupole of the xy, yz, zx type) leaves, and in how many domains.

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

How to read the output:

- `* Point group *` is the symbol as typed, one of the 32 Hermann-Mauguin
  symbols of `--table` (the spellings of `--table`, `-42m`, `32`, `3m`, `-3m`,
  `-6m2`; a Schoenflies symbol such as `Oh` is not taken for these groups).
  `* Irrep *` is the Mulliken name of the irrep, typed as a Mulliken name, in
  Bethe notation (`GM5+`), as a pair label (`GM2GM3` of 3) or in the bracket
  form (`"GM5+ [T2g]"`), with the dimension of the order parameter. The
  parenthesis that `--parent` adds for a pair irrep is not printed.
- There is no `* Basis of the order parameter *` block: the components are
  those of the matrices of the irrep in ISO-IR, as `--parent` uses them, and
  `T2g(a,a,a)` is the direction `GM5+(a,a,a)` of `--parent` under the Mulliken
  name.
- `subgroup` is the point group of the isotropy subgroup, in the spelling of
  `--table`, and `order` its order. `index` = |G|/|H| is the number of domains,
  the index of `--parent`.
- `in Pm-3m` names the reference space group; every entry is the isotropy
  subgroup as `--parent` prints it, the number and the symbol of its
  space-group type. The isotropy subgroup keeps every lattice translation, so
  the `size` column of `--parent` would be 1 in every row and is not printed.
- The rows come in the order of `--parent`: by the number of free parameters
  of the direction, then by the index, then by the space-group number. The
  last row is the general direction; its point group is the kernel of the
  irrep (-1 for T2g: the inversion acts trivially on an even irrep).
- The citation lines are those of `--parent`, because the rows are the rows of
  its engine (section 02-03).
- Before it prints, the command checks that every row has the size 1, that
  order x index = |G|, that the number of free parameters of every direction
  lies between 1 and the dimension, and that the last row has the largest
  index.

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

## 02-12. Isotropy subgroups of the point groups with a fivefold axis (`--isotropy`)

*Example directory: `example/02-12_point_group_isotropy` (testsuite section 02-12)*

`--isotropy --point-group PG --irrep IR` answers which symmetry an order
parameter of one irrep leaves in a point group with a fivefold or tenfold
axis: 235 (I), m-3-5 (I_h), the seven pentagonal groups 5, -5, 52, 5m, -5m,
-10, -10m2 and the five decagonal point groups 10, 10/m, 1022, 10mm, 10/mmm
(sections 02-22, 02-23 and 02-25). These groups have no lattice, so the space-group
mode `--parent` (section 02-03) cannot reach them; the typical questions are
molecular and quasicrystalline: the H x h Jahn-Teller problem of C60, whose
distorted minima have D5d or D3d symmetry, the phason strain of an
icosahedral quasicrystal (Gg + Hg of I_h) freezing into a T_h, D5d or D3d
phase, or the nematic order E2g of a decagonal quasicrystal (section 02-25). The command lists one row per conjugacy class of isotropy subgroups,
with the order-parameter direction in exact coefficients (tau = (1 +
sqrt(5))/2), the order of the subgroup and its index (the number of
domains). With `--invariants` it prints the Landau condition and the
invariant polynomials of the order parameter, the terms of the Landau free
energy, checked against the Molien series, in the format of `--parent SG
--irrep IR --invariants` (section 02-04). The same command takes the 32
crystallographic point groups as well; for them it prints the table of
`--parent` for the reference space group of the Bethe notation (section
02-11). The octagonal and dodecagonal point groups and the other axial point
groups with a principal axis of order 7 to 18 get the form of this section,
`--invariants` included (section 02-29).

```{seealso}
**Theory:** [Isotropy subgroups and invariants of the point groups with a fivefold axis](theory-representations.md#isotropy-subgroups-and-invariants-of-the-point-groups-with-a-fivefold-axis-crystod-group---isotropy):
the fixed space Fix(H), the condition for an isotropy subgroup, its dimension
from the characters, the Molien function and the chain of the Hg row of I_h.
```

| Input | Command | Output |
|---|---|---|
| point group and one irrep | `crystod-group --isotropy --point-group m-3-5 --irrep Hg` | terminal: the basis of the order parameter and one row per isotropy subgroup (direction, subgroup type, order, index) |
| the same, an alias and the Bethe notation | `crystod-group --isotropy --pg Ih --irrep GM4+` | the same for Gg of m-3-5 |
| point group, one irrep and the Landau expansion | `crystod-group --isotropy --pg m-3-5 --irrep T1u --invariants [--degree N]` | terminal: the Landau condition and the invariant polynomials up to degree N (default 4, at most 6) (dropdown "Invariant polynomials (`--invariants`)") |
| a pentagonal point group | `crystod-group --isotropy --pg -10m2 --irrep "E1''"` | terminal: the same table (dropdown "The pentagonal point groups") |
| a decagonal point group | `crystod-group --isotropy --pg 10/mmm --irrep E2g` | terminal: the same table (section 02-25, dropdown "Isotropy subgroups") |
| a crystallographic point group | `crystod-group --isotropy --pg m-3m --irrep T2g` | terminal: the table of `--parent Pm-3m --irrep GM5+` with the point group of every isotropy subgroup (section 02-11) |
| an octagonal or dodecagonal point group, or an axial point group with a principal axis of order 7 to 18 | `crystod-group --isotropy --pg 72 --irrep E1` | terminal: the same table (section 02-29) |

```bash
crystod-group --isotropy --pg m-3-5 --irrep Hg
```

```
* Point group *
m-3-5

* Irrep *
Hg: order parameter dimension 5

* Basis of the order parameter *
Hg: [xy, yz, -x^2 - y^2 + 2 z^2, xz, x^2 - y^2]

* Order parameter directions and isotropy subgroups *
irrep                         subgroup  order  index
Hg(12a,0,(-1 + 2tau) a,0,3a)  -5m       20     6
Hg(a,a,0,a,0)                 -3m       12     10
Hg(0,0,a,0,b)                 mmm       8      15
Hg(0,0,a,b,c)                 2/m       4      30
Hg(a,b,c,d,e)                 -1        2      60
```

How to read the output:

- `* Point group *` is the canonical symbol (`--pg Ih` prints `m-3-5`), and
  `* Irrep *` the Mulliken name of the irrep, typed as a Mulliken name, in
  Bethe notation (`GM5+`) or in the bracket form (`"GM5+ [Hg]"`), with the
  dimension of the order parameter.
- **Basis of the order parameter.** The partner functions f1 ... fd that
  define the components: the order parameter is eta = a1 f1 + ... + ad fd.
  For 235 and m-3-5 they are the harmonic partner set of the lowest degree
  that contains the irrep, each divided by its common factor, as
  `--generate-basis` prints them (section 02-22-C); for T1g of m-3-5 they are
  the axial vector [Rx, Ry, Rz]. For the pentagonal and decagonal point groups
  they are the functions of `--generate-basis` of the lowest order that contains
  the irrep.
  The identity irrep has the constant `1`. A long list is wrapped as
  `--generate-basis` wraps it.
- **Rows.** `Hg(a,a,0,a,0)` is the direction: the general vector of the fixed
  space of one representative subgroup, in the coefficients of f1 ... f5, with
  the parameters a, b, c, ...; `subgroup` is its type, `order` its order and
  `index` = |G|/|H| the number of domains (equivalent directions). Here
  (a,a,0,a,0) = a (xy + yz + xz), a quadrupole along [111], has the
  symmetry -3m (D3d).
- **One row per conjugacy class**, sorted by the index and then by the order
  of the subgroup types in the tables (1, -1, 2, m, 2/m, 222, mm2, mmm, 3, -3,
  32, 3m, -3m, 23, m-3, 5, -5, 52, 5m, -5m, 235, m-3-5; for the pentagonal
  groups 1, -1, 2, m, 2/m, mm2, 5, -5, 52, 5m, -5m, -10, -10m2; for the
  decagonal point groups 1, -1, 2, m, 2/m, 222, mm2, mmm, 5, -5, 52, 5m, -5m, -10,
  -10m2, 10, 10/m, 1022, 10mm, 10/mmm, and a type in two or three orientations
  in the column order of `--correlate`). In -10m2 the
  type m names two classes, the horizontal mirror (the kernel of E1' and E2')
  and a vertical one (`E1''(a,0)`); the direction tells them apart, and
  `--correlate` labels them m (m_z) and m (m_y). Of the conjugates the
  one with the simplest direction is printed: fewest nonzero components, then
  fewest irrational coefficients, then the smallest integers, then the fewest
  negative signs. The basis vectors of the fixed space are the rows of its
  reduced row-echelon form, each divided by its common factor (coprime
  integers P + Q tau, the first one positive).
- **The chain of Hg.** -5m (one parameter), -3m (one), mmm (two), 2/m (three)
  and -1 (five, the general direction). The last row is always the kernel of
  the irrep (here -1 = {E, i}: the inversion acts trivially on Hg).
- Every number is exact. The command checks that the action of the generators
  on the printed functions gives the matrices of the irrep, that their traces
  are the characters, that dim Fix(H) equals (1/|H|) sum chi(h), and that the
  stabiliser of the printed direction is exactly the printed subgroup.

What `--isotropy` does not do: several irreps at once (coupled order
parameters), double-valued irreps (`--spinor`), and energies:
it gives the symmetry of the candidate phases and the form of the free
energy, not which phase has the lowest energy. A crystallographic point
group is not refused any more: it gets the table of `--parent` for its
reference space group (section 02-11; the isotropy subgroups of a
Gamma-point irrep of a symmorphic space group are those of its point group),
but not `--invariants`, which stays with the point groups that are not
crystallographic (the fourteen groups of this section and the 83 groups of
section 02-29).

:::{dropdown} Invariant polynomials (`--invariants`)
With `--invariants` the `* Irrep *` block gets the Landau condition, and the
table is replaced by `* Invariant polynomials (degree <= N) *` (default 4,
`--degree N` from 1 to 6), as for `--parent SG --irrep IR --invariants`:

```bash
crystod-group --isotropy --pg m-3-5 --irrep Hg --invariants
```

```
* Point group *
m-3-5

* Irrep *
Hg: order parameter dimension 5
  Landau condition: violated (2 cubic invariants)
  -> a continuous transition is forbidden (Landau)

* Basis of the order parameter *
Hg: [xy, yz, -x^2 - y^2 + 2 z^2, xz, x^2 - y^2]

* Invariant polynomials (degree <= 4) *
Order-parameter components: (Q1, Q2, Q3, Q4, Q5), in the order of the basis of the order parameter
degree 2: 1 invariant
  I2_1 = Q1^2 + Q2^2 + 12*Q3^2 + Q4^2 + 4*Q5^2
degree 3: 2 invariants
  I3_1 = Q1^2*Q3 - 1/2*Q1*Q2*Q4 - 1/2*Q2^2*Q3 + 1/2*Q2^2*Q5 - 4*Q3^3 - 1/2*Q3*Q4^2 + 4*Q3*Q5^2
           - 1/2*Q4^2*Q5
  I3_2 = Q1^2*Q5 + (2tau - 1)/2*Q1*Q2*Q4 - 3/2*Q2^2*Q3 - 1/2*Q2^2*Q5 + (6tau - 3)*Q3^3 + 9*Q3^2*Q5
           + 3/2*Q3*Q4^2 - (6tau - 3)*Q3*Q5^2 - 1/2*Q4^2*Q5 - Q5^3
degree 4: 2 invariants (1 from lower degrees, 1 new)
  I2_1^2
  I4_1 = Q1^2*Q2^2 - 3*Q1^2*Q3^2 - (12tau - 6)*Q1^2*Q3*Q5 + Q1^2*Q4^2 + Q1^2*Q5^2
           - (9tau - 6)*Q2^2*Q3^2 + 6tau*Q2^2*Q3*Q5 + Q2^2*Q4^2 + (3tau - 2)*Q2^2*Q5^2 + 36*Q3^4
           + (9tau - 3)*Q3^2*Q4^2 + 24*Q3^2*Q5^2 + (6tau - 6)*Q3*Q4^2*Q5 - (3tau - 1)*Q4^2*Q5^2
           + 4*Q5^4
Numbers of invariants checked against the Molien series.
```

- `Landau condition: violated (2 cubic invariants)`: Hg has two independent
  cubic invariants, so a transition driven by Hg alone cannot be continuous
  (the line counts the invariants of degree 3 whatever `--degree` is; there is
  no Lifshitz line, since a point group has no lattice).
- The identity irrep (`--irrep Ag` of m-3-5) gets `Landau condition: violated
  (1 cubic invariant)` and `forbidden`, since Q1^3 is invariant. It breaks no
  symmetry (its single row is the group itself, and `I1_1 = Q1` is an
  invariant of degree 1), so these two lines have no meaning for it; they
  are printed in the same way for every point group that `--invariants`
  serves.
- `Q1 ... Q5` are the coefficients of the order parameter on the printed
  basis. The basis is not orthonormal (-x^2 - y^2 + 2 z^2 and x^2 - y^2 carry
  the factors of `--generate-basis`), so the quadratic invariant has the
  weights 12 and 4.
- `degree 4: 2 invariants (1 from lower degrees, 1 new)`: I2_1^2 and one new
  invariant. New invariants are the ones not in the span of the products of
  lower ones, in reduced row-echelon form; every count equals the Molien
  series (from the characters of the powers g^k), and every printed
  polynomial is checked exactly against the generators of the group.
- Long polynomials are wrapped before a ` + ` or ` - ` term, as the
  basis-function modes wrap them.

The polar vector T1u: no cubic invariant and, up to degree 6, one invariant
beyond the powers of Q1^2 + Q2^2 + Q3^2:

```bash
crystod-group --isotropy --pg m-3-5 --irrep T1u --invariants --degree 6
```

```
* Point group *
m-3-5

* Irrep *
T1u: order parameter dimension 3
  Landau condition: satisfied (no cubic invariant)
  -> a continuous transition is allowed

* Basis of the order parameter *
T1u: [x, y, z]

* Invariant polynomials (degree <= 6) *
Order-parameter components: (Q1, Q2, Q3), in the order of the basis of the order parameter
degree 2: 1 invariant
  I2_1 = Q1^2 + Q2^2 + Q3^2
degree 3: none
degree 4: 1 invariant (1 from lower degrees, 0 new)
  I2_1^2
degree 5: none
degree 6: 2 invariants (1 from lower degrees, 1 new)
  I2_1^3
  I6_1 = Q1^4*Q2^2 - (1 + tau)*Q1^4*Q3^2 - (1 + tau)*Q1^2*Q2^4 + 4tau*Q1^2*Q2^2*Q3^2 + Q1^2*Q3^4
           + Q2^4*Q3^2 - (1 + tau)*Q2^2*Q3^4
Numbers of invariants checked against the Molien series.
```
:::

:::{dropdown} The pentagonal point groups
The seven pentagonal groups work the same way. Their two-dimensional rows are
the real representations on the printed pair (a complex-conjugate pair row of
5, -5 and -10 is one real two-dimensional representation). In -10m2 two
classes of subgroups have the same index:

```bash
crystod-group --isotropy --pg -10m2 --irrep "E1''"
```

```
* Point group *
-10m2

* Irrep *
E1'': order parameter dimension 2

* Basis of the order parameter *
E1'': [xz, yz]

* Order parameter directions and isotropy subgroups *
irrep            subgroup  order  index
E1''(0,a)        2         2      10
E1''(a,0)        m         2      10
E1''(a,b)        1         1      20
```

`2` is the subgroup {E, C2'} with C2' along x (it fixes yz), `m` the mirror
sgv perpendicular to y (it fixes xz); the mirror sgh acts as -1 on (xz, yz)
and fixes nothing. In 5m the vector (x, y) gives m (5 domains) and the kernel 1:

```bash
crystod-group --isotropy --pg 5m --irrep E1 --invariants
```

```
* Point group *
5m

* Irrep *
E1: order parameter dimension 2
  Landau condition: satisfied (no cubic invariant)
  -> a continuous transition is allowed

* Basis of the order parameter *
E1: [x, y]

* Invariant polynomials (degree <= 4) *
Order-parameter components: (Q1, Q2), in the order of the basis of the order parameter
degree 2: 1 invariant
  I2_1 = Q1^2 + Q2^2
degree 3: none
degree 4: 1 invariant (1 from lower degrees, 0 new)
  I2_1^2
Numbers of invariants checked against the Molien series.
```

Up to degree 4 the invariants are the powers of Q1^2 + Q2^2; `--degree 5`
adds Q1^5 - 10*Q1^3*Q2^2 + 5*Q1*Q2^4 = Re (Q1 + i Q2)^5, the first term that
feels the fivefold axis.

The five decagonal point groups work the same way; their rows, with the
nematic order parameter E2g of 10/mmm, are in section 02-25 (dropdown
"Isotropy subgroups").
:::

:::{dropdown} Comparison with the literature
The rows of the 14 point groups with a fivefold or tenfold axis (104 irreps,
195 rows) agree, statement by statement, with the published tables below, and
with two computations that do not use CrystOD (the stabilizer of every printed
direction, the dimension of its fixed space and a complete enumeration of the
conjugacy classes of subgroups, once in floating point and once in exact
arithmetic). In the words of these papers the last row, the general direction,
is the *kernel* of the irrep and the other rows are its *epikernels*.

| Reference | What it gives | Rows of the command |
|---|---|---|
| A. Ceulemans, "The structure of Jahn-Teller surfaces", J. Chem. Phys. 87, 5374-5385 (1987), Tables I and II | the definition of kernel and epikernel; the epikernels of the distortions of the doublets of C5v, D5h and D5d and of the h_g mode of I_h; the kernels of the doublets and of the T irreps of I_h | E1 and E2 of 5m, E1' and E2' of -10m2, E1g and E2g of -5m; Hg of m-3-5; the last rows of E1'' and E2'' of -10m2, of E1u and E2u of -5m and of T1g, T2g, T1u, T2u of m-3-5 |
| D. B. Litvin, V. Kopský and J. L. Birman, "Symmetry and phase transitions in decagonal quasicrystals", J. Phys. A: Math. Gen. 20, 6169-6184 (1987), Tables 9, 10 and 12 | the subgroups of a transition for every irrep of D10h and of C10h, and the fixed space of every irrep in every subgroup | all rows of 10/mmm (16 irreps) and of 10/m (12 irreps) |
| A. Ceulemans and L. G. Vanquickenborne, "The Epikernel Principle", Struct. Bonding 71, 125-159 (1989), Table 2 | the kernel and the epikernels of the degenerate irreps of D5, C5v, D5h, D5d and of Gg and Hg of I_h | the E irreps of 52, 5m, -10m2 and -5m; Gg (m-3, -3m, -3, 2/m, kernel -1) and Hg (-5m, -3m, mmm, 2/m, kernel -1) of m-3-5 |
| A. Ceulemans and P. W. Fowler, "SO(4) symmetry and the static Jahn-Teller effect in icosahedral molecules", Phys. Rev. A 39, 481-493 (1989), Table II and Fig. 2 | the kernels and epikernels of G and of H of the group I, the number of invariants of G and of H in every subgroup, and the stationary points of T and of D3 symmetry of the G x (g + h) problem (5 and 10 + 10) | all rows of G (23, 32, 3, 2, 1) and of H (52, 32, 222, 2, 1) of 235 with their numbers of parameters; the indices 5 of 23 and 10 of 32 |
| Y. Ishii, "Mode locking in quasicrystals", Phys. Rev. B 39, 11862-11871 (1989), Table I | the subgroups of I that a uniform phason strain G + H keeps, with the numbers of invariant components of G and of H | m-3, -3m, -3, 2/m of Gg and -5m, -3m, mmm, 2/m of Hg of m-3-5 with their numbers of parameters |
| A. Ceulemans and P. W. Fowler, "The Jahn-Teller instability of fivefold degenerate states in icosahedral molecules", J. Chem. Phys. 93, 1221-1234 (1990) | the H x (g + 2h) problem of the group I: the six D5 and the ten D3 extrema, the great circles of D2 symmetry, the maximal epikernels T, D5 and D3 of the G and H distortions | H of 235: 52 (index 6), 32 (index 10), 222 (two parameters), 2; G of 235: 23 and 32 |
| Y. Ishii, "Phason softening and structural transitions in icosahedral quasicrystals", Phys. Rev. B 45, 5228-5239 (1992) | the phason strain Gg + Hg of I_h: the phases of D5d, D3d and C2h symmetry | -5m of Hg; -3m of Gg and of Hg; 2/m of Gg and of Hg |
| R. B. Hoyle, "Shapes and cycles arising at the steady bifurcation with icosahedral symmetry", Physica D 191, 261-281 (2004), Tables 3 and 10, Figs. 8 and 10 | the isotropy subgroups with a one-dimensional fixed space for every irrep of I and of I_h, and the complete lattices of isotropy subgroups of Hg and of Hu | 235: 5, 3, 2 of T1 and T2; 23, 32 of G; 52, 32, 222 of H. m-3-5: -5, -3, 2/m of T1g and T2g; 5m, 3m, mm2 of T1u and T2u; m-3, -3m of Gg; 23, 32, 3m, mm2 of Gu; all rows of Hg and of Hu; 235 of Au |
| E. Zappa, E. C. Dykeman and R. Twarock, "On the subgroup structure of the hyperoctahedral group in six dimensions", Acta Cryst. A70, 417-428 (2014) | the character table of I and the classes of its subgroups with their sizes | the subgroup types and the indices of the rows of 235 |

Points to keep in mind when the rows are read against these papers:

* Ceulemans (1987) and Ceulemans and Fowler (1989, 1990) call the symmetry of
  a point of the electronic space the group that leaves the point fixed or
  sends it to its antipode; it is the symmetry of the distortion, which is
  quadratic in the electronic vector. As vectors such points can have a
  smaller stabilizer. The 15 saddle points of D2 symmetry of the H problem are
  fixed by a twofold axis only (the row `2`), and the vectors that all of D2
  fixes fill the great circles (the row `222`, two parameters). In the G
  problem ten of the twenty points of D3 symmetry and the fifteen points of D2
  symmetry are fixed, as vectors, by a threefold and by a twofold axis only
  (the rows `3` and `2`); D2 is not an isotropy subgroup of G.
* Table I of Ceulemans (1987) names the electronic state and gives the
  epikernels of its distortions, the symmetrized square without the identity:
  the rows to compare are those of E2 of 5m for a state E1 of C5v, and of Hg
  for a T state of I_h. Table II gives the kernels of the electronic irreps
  themselves.
* Hoyle numbers the irreps by their dimension: 3 and 2 are T1 and T2 (the
  fivefold generator of the paper is a rotation by 144 degrees), 4 and 5 are G
  and H, and the signs + and - are g and u. The groups written D5^z, D3^z and
  D2^z there are 5m, 3m and mm2, and a factor Z2^c is the inversion. Tables 3
  and 10 list the subgroups with a one-dimensional fixed space and the maximal
  ones only.
* Table I of Ishii (1989) drops the inversion and lists subgroups of I with
  their invariant strain components, not isotropy subgroups: C5 is listed with
  the single component of D5, so it is not a row here.
* Litvin, Kopský and Birman number the irreps. Their D5, D6, D7 and D8 are
  E2, E4, E1 and E3 here, D3 and D4 are B1 and B2, and the superscripts + and -
  are g and u. The correspondence follows from the products of their Table 2;
  the matrices of their Table 1 contain a misprint. The subgroup underlined in
  their Table 12 is the kernel.
* The index counts the directions of one orbit. For E2g and E4g of 10/mmm the
  directions eta and -eta have the same isotropy subgroup mmm but are not
  related by an operation of the group (the invariant of degree 5 has opposite
  signs on them): they form two sets of five domains.

With these nine papers every row of the degenerate irreps of 235 and of m-3-5
is covered except the row m of T1u and of T2u, the rows 3, 2, m and 1 of Gu,
and the general row 1 of T1 and of T2 of 235. The papers do not tabulate the
one-dimensional irreps of the pentagonal point groups, nor 1022, 10mm, 5, -5,
-10 and 10 as parents (for an E irrep of a cyclic group Ceulemans and
Vanquickenborne state only that it has no epikernel). Those rows rest on the
two computations.
:::

:::{dropdown} From Python (`crystod.group`)
```python
>>> from crystod import group
>>> [(r["subgroup"], r["index"]) for r in group.isotropy_subgroups("m-3-5", "Hg")]
[('-5m', 6), ('-3m', 10), ('mmm', 15), ('2/m', 30), ('-1', 60)]
>>> group.isotropy_subgroups("5m", "E1")[0]
{'irrep': 'E1', 'direction': '(a,0)', 'subgroup': 'm', 'order': 2, 'index': 5, 'dimension': 1}
>>> [(r["name"], r["new"]) for r in group.irrep_invariants("m-3-5", "T1u", 6)]
[('I2_1', True), ('I2_1^2', False), ('I2_1^3', False), ('I6_1', True)]
```

`isotropy_subgroups` takes the space group as its first argument; a string
that is a point group with a fivefold or tenfold axis (`"m-3-5"`, `"Ih"`,
`"5m"`, `"D5h"`, `"10/mmm"`, ...) selects the point-group form, and so does
one of the 32 crystallographic point-group symbols that is not a
space-group number (section 02-11, dropdown "From Python") and one of the 83
axial point groups of section 02-29 (`"8mm"`, `"D7"`, ...). A number, `5`
or `"5"`, is always a space group (C2; `"52"` is Pnna, `"10"` is P2/m), so
the point groups 5, 52 and 10 are written `"C5"`, `"D5"` and `"C10"` here;
`"1022"` is not a space-group number and is the point group. Errors are
`ValueError` with the message of the command.
:::

## 02-13. Bethe notation for point-group irreps (`--pg`)

*Example directory: `example/02-13_point_group_bethe_notation` (testsuite section 02-13)*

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
the irreps with their Mulliken names. The icosahedral groups `235` and `m-3-5`
take their own labels in Bethe notation in the same way
([section 02-22](#02-22-f-irrep-labels-and-what-is-not-available)), and so
do `--product`, `--jahn-teller` and `--multiplet` for the seven pentagonal
point groups
([section 02-23](#02-23-pentagonal-point-groups---point-group-5-5m-52--5m--10m2))
and the five decagonal point groups
([section 02-25](#02-25-decagonal-point-groups---point-group-10-10m-1022-10mm-10mmm))
and the fourteen octagonal and dodecagonal point groups
([section 02-26](#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm)).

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
  names. GM4+ of m-3m is T1g, and the output is that of
  `--product T1g T1g --pg m-3m`, line for line; no line says which kind of
  name was typed.
- The same product in the reference space group,
  `crystod-group --product GM4+ GM4+ --sg 221`, prints the labels:
  `GM4+ x GM4+ = GM1+ + GM3+ + GM4+ + GM5+`, which is A1g + Eg + T1g + T2g in
  the dictionary below.
- Bethe notation and Mulliken names can be mixed in one command, and three or more
  factors are accepted as before: `--product GM5+ GM5+ GM4- --point-group m-3m`
  prints the `T2g*T2g*T1u` of section 02-01-A.
- The labels are case-sensitive, as the Mulliken names are: `gm4+` is not a
  label.
- `--table --pg m-3m` prints every row with the Mulliken name and the Bethe
  notation in brackets (` T1g [GM4+]`, the dictionary below); every other block,
  as here, prints the Mulliken names alone.
- A single member of a complex-conjugate pair, a dimension suffix and a
  label of another k point are refused with one sentence each; so is a
  double-valued label in `--jahn-teller` and `--multiplet`, while `--product`
  takes the double-valued rows of `--table --spinor` (`-GM6+`, `E1/2g`) and
  answers a double-valued label that is not a row of the group (`-GM6` of
  m-3m) with the list of those rows (section 02-31); a wrong name gets the list of the Mulliken names and of
  the labels in Bethe notation (dropdown "Refusals" below).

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

These are the outputs of the 32 groups that differ from earlier versions,
besides the labels in Bethe notation that are now read. A name of the form of
a label of another k point (`R4+`, `X1`, `M1`, also `Q1`), a dimension suffix,
and a single member or the reversed order of a complex-conjugate pair got the
two-line error of an unknown name and now get their one sentence. A double-valued label
(`--product -GM6 A1g`, `--jahn-teller -GM6`, `--multiplet -GM6`, also
`--multiplet -GM6^1`) was an argparse error with exit status 2 and is now the
sentence above with exit status 1 (`--product` reads double-valued rows
since section 02-31). Every other unknown name keeps the first
two lines of its error and gains the third line, the labels in Bethe notation.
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
or of any odd number of electrons, belong. This works for each of the 32
crystallographic point groups, in the format that the icosahedral groups `235`
and `m-3-5` have (section 02-22-B), for the seven pentagonal point groups of
section 02-23, for the five decagonal point groups of section 02-25 and for
the fourteen octagonal and dodecagonal point groups of section 02-26. The blocks `* Point group *` and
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

- **Columns.** Every operation g of the point group has two images in the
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
- **Rows.** A double-valued row changes sign from X to -X; `-E` gives
  chi(-E) = -chi(E) = -dimension. Each row is a double-valued irrep with a real
  character, or a pair of complex-conjugate irreps written as one row (the sum
  of the two), as the single-valued tables write E of point group 4. m-3m has
  no such pair; the groups that have them are in the first dropdown. The
  letter of a pair row gives the dimension of the row, twice that of each
  member: G3/2 of 23 and m-3 is two complex-conjugate two-dimensional irreps,
  not a four-dimensional one (time reversal joins them into one level).
- **Labels.** After the name, the Bethe notation in brackets: the label that
  `crystod --spinor` and `--correlate-double-group` give the row at Gamma of
  the reference space group (`E1/2g [-GM6+]` of Pm-3m), both labels joined by
  `/` for a complex-conjugate pair (`E1/2 [-GM5/-GM6]` of 4; dropdown "The
  rows and the labels of `crystod --spinor` at Gamma"). The rows of
  `* Character Table *` carry the single-valued labels of section 02-13; the
  other blocks of the point-group modes print the Mulliken names alone.
- **Names.** `<letter><j><parity>`. The letter gives the dimension, chi(E):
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
- **Entries.** The characters are exact: integers, `sqrt(2)` and `-sqrt(2)`
  (fourfold axes; 2 cos(pi/4) = sqrt(2) at C4) and `sqrt(3)`, `-sqrt(3)`
  (sixfold axes), never decimals.
- **Two parts.** A table with a line longer than 100 columns is printed as two
  tables, the proper classes under `proper classes:` and the improper ones
  under `improper classes:`, each with all rows, as for m-3-5. Of the 32
  groups this happens for 4/m, 4/mmm, 6/m, 6/mmm and m-3m; the others are
  printed as one table.
- **Time reversal** is not applied: the table is that of the double group
  alone, and a row is not a Kramers doublet by itself in every group
  (dropdown "Time reversal and Kramers degeneracy").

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

`--spinor` is accepted with `--table --point-group` (the 32 groups, `235`,
`m-3-5`, the seven pentagonal, the five decagonal and the fourteen octagonal
and dodecagonal point groups), with
`--ligand-field ORB --point-group PG` (the same groups; sections 02-17, 02-23,
02-25 and 02-26) and with
`--correlate --supergroup-poscar P --subgroup-poscar C`
(section 02-09), since section 02-32 with `--table --sg SG --kpoint K`
(the double-valued small irreps of the little group of k) and since section
02-33 with `--correlate --pg G --subgroup H` (the 32 crystallographic point
groups, 235, m-3-5 and the pentagonal and decagonal point groups) and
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
take the 32 symbols, `235`, `m-3-5`, the seven pentagonal symbols (section
02-23), the five decagonal symbols (section 02-25), the fourteen octagonal and
dodecagonal symbols (section 02-26) and the aliases of these 28 groups, and
raise `ValueError` with the list of `--table` for any other
symbol ([Python API](python-api.md)). The MCP server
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
the functions carries each irrep. In the icosahedral point groups `235` and
`m-3-5` it takes polynomials up to degree 15 with exact tau coefficients
([section 02-22](#02-22-icosahedral-point-groups---point-group-235-m-3-5)),
and in the seven pentagonal point groups `5`, `-5`, `52`, `5m`, `-5m`, `-10`
and `-10m2` the same polynomials, without `Rx`, `Ry`, `Rz`
([section 02-23](#02-23-pentagonal-point-groups---point-group-5-5m-52--5m--10m2)),
as in the five decagonal point groups `10`, `10/m`, `1022`, `10mm` and
`10/mmm`
([section 02-25](#02-25-decagonal-point-groups---point-group-10-10m-1022-10mm-10mmm)),
and in the fourteen octagonal and dodecagonal point groups with `sqrt(2)` or
`sqrt(3)` coefficients
([section 02-26](#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm)).

```{seealso}
**Theory:** [Polynomial basis functions in space groups](theory-representations.md#polynomial-basis-functions-in-space-groups-crystod-group---basis---generate-basis) —
the Bloch-modulated function a polynomial stands for in space-group mode, the
condition (kR1 - k).t2 integer under which its phases follow the
multiplication of the little group, and the active convention
O_R f(r) = f(R^-1 r) that fixes the functions of a complex-type irrep.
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

The input functions are automatically closed under the selected point group or
the little group of the selected space-group k point, then decomposed into
irreps. The irreps carry ISO-IR labels at every k point — special points and
generic lines alike (`GM4-(3)` at GM; `Z2(1)` in the third example above).

Besides the polar coordinates x, y, z, the **axial-vector components
`Rx`, `Ry`, `Rz`** (rotations, angular momenta, magnetic moments) are supported;
they transform with `det(R) R` and therefore land in the parity partners of the
polar bases:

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
- The axial run shows the sign pattern responsible for the parity flip: the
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

The phases follow the multiplication of the little group only if
(kR1 - k).t2 is an integer for every rotation R1 and every translation t2 of
the little group. The condition holds at GM, at every k point of a symmorphic
group and at k points inside the Brillouin zone, and fails at many
zone-boundary points of non-symmorphic groups, where the polynomials span no
representation of the little group (derived in
[Bloch phases of polynomial basis functions and non-symmorphic zone-boundary points](theory-representations.md#bloch-phases-of-polynomial-basis-functions-and-non-symmorphic-zone-boundary-points)).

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
representation. For the icosahedral point groups `235` (= `532`) and `m-3-5`,
`--order` goes up to 15 ([section 02-22](#02-22-icosahedral-point-groups---point-group-235-m-3-5)),
and so it does for the seven pentagonal point groups `5`, `-5`, `52`, `5m`,
`-5m`, `-10` and `-10m2`
([section 02-23](#02-23-pentagonal-point-groups---point-group-5-5m-52--5m--10m2)),
the five decagonal point groups `10`, `10/m`, `1022`, `10mm` and `10/mmm`
([section 02-25](#02-25-decagonal-point-groups---point-group-10-10m-1022-10mm-10mmm))
and the fourteen octagonal and dodecagonal point groups
([section 02-26](#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm)).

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

This is the automated counterpart of `--basis`: for each requested order, all
monomials of that degree are decomposed into the irreps of the point group, or
of the little group of the selected space-group k point. The group blocks
(`* Point group *`, or `* Space group *`, `* Little group of k *` and
`* k-point (primitive) *`) come once at the top, and every block of an order
carries the order in its title. The second-order run at GM of Pm-3m, for
example, ends with

```
* Decomposition: 2nd order (quadratic) *
 1.0 [GM1+(1)] + 1.0 [GM3+(2)] + 1.0 [GM5+(3)]

* Irreducible representations for basis functions: 2nd order (quadratic) *
  GM1+(1): [x^2 + y^2 + z^2]
  GM3+(2): [-2 x^2 + y^2 + z^2, x^2 - 2 y^2 + z^2]
  GM5+(3): [xy, yz, xz]
```

— the quadratic polynomials sorted into the breathing mode, the Eg pair, and
the T2g triple (see also the projection-operator walk-through in the
[theoretical background](theory-representations.md)).

In space-group mode `--kpoint` is required, and the rules of
[section 02-15](#bloch-phases-and-non-symmorphic-space-groups) apply. The Bloch
phases are attached to the little-group operations, so every monomial is
accounted for. At DT of Fd-3m (`--kpoint 0.1 0 0.1 --order 2`) the six
quadratic monomials give `DT1(1): [y^2, x^2 + z^2]`, `DT5(2): [xy, yz]`,
`DT3(1): [xz]` and `DT2(1): [-x^2 + z^2]`. At a zone-boundary point where the
phases do not form a representation (`--sg Pnma --kpoint 0.5 0 0`), the
command stops with the `ERROR` shown there.

## 02-17. Ligand-field splitting (`--ligand-field`)

*Example directory: `example/02-17_ligand_field_split` (testsuite section 02-17); after pip install: `crystod-example 02-17`*

Decompose an atomic orbital (s, p, d, f, g, h, i) into the irreps of a point
group — the crystal-field / ligand-field splitting of the orbital in the given
point-symmetric environment. In place of the orbital, a J multiplet
(`J=15/2`) or a configuration (`f9`, the ground multiplet of Hund's rules)
gives the crystal-field levels of its 2J+1 states and the allowed
crystal-field parameters, counted and written as polynomials (dropdown
"Crystal-field levels of a J multiplet").

```{seealso}
**Theory:** [Orbital characters of the ligand-field splitting](theory-representations.md#orbital-characters-of-the-ligand-field-splitting-crystod-group---ligand-field) —
the angular-momentum formulas that give the characters of a (2l+1)-dimensional
shell; [Ligand-field levels in the double group](theory-representations.md#ligand-field-levels-in-the-double-group-crystod-group---ligand-field---spinor) —
the characters of a level times D(1/2), their reduction onto the double-group
rows and the check of the `total:` line (`--spinor`);
[Crystal-field levels of a J multiplet](theory-representations.md#crystal-field-levels-of-a-j-multiplet-crystod-group---ligand-field-j152-f9) —
the characters of D(J) from D(1/2), the parity, the ground multiplet of Hund's
rules, the number of crystal-field parameters of each rank and the allowed
terms (the projector onto the invariant harmonics and the q tags).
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

— the t2g/eg splitting of an octahedral field, with the characters it was
reduced from. Any shell up to i works, in any of the 32 point groups
(`--ligand-field f --point-group 4/mmm` gives `1(A2u) + 1(B1u) + 1(B2u) + 2(Eu)`).
In the ten point groups whose tables list a pair of complex-conjugate
one-dimensional irreps as one real two-dimensional irrep (4, -4, 4/m, 3, -3,
6, -6, 6/m, 23, m-3), such an irrep counts once per doubly degenerate real
level: `--ligand-field d --point-group -4` gives `1(A) + 2(B) + 1(E)`.
The icosahedral point groups `235` and `m-3-5` are accepted as well (in
m-3-5, d gives `1(Hg)` and f gives `1(T2u) + 1(Gu)`; [section 02-22](#02-22-icosahedral-point-groups---point-group-235-m-3-5)),
and so are the seven pentagonal point groups `5`, `-5`, `52`, `5m`, `-5m`,
`-10` and `-10m2` (in 5m, d gives `1(A1) + 1(E1) + 1(E2)`;
[section 02-23](#02-23-pentagonal-point-groups---point-group-5-5m-52--5m--10m2))
and the five decagonal point groups `10`, `10/m`, `1022`, `10mm` and `10/mmm`
(in 10/mmm, h gives `1(A2u) + 1(B1u) + 1(B2u) + 1(E1u) + 1(E2u) + 1(E3u) + 1(E4u)`;
[section 02-25](#02-25-decagonal-point-groups---point-group-10-10m-1022-10mm-10mmm))
and the fourteen octagonal and dodecagonal point groups (in 8/mmm, f gives
`1(A2u) + 1(E1u) + 1(E2u) + 1(E3u)`;
[section 02-26](#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm)),
all with exact characters.
With `--spinor` the same levels are also written in the double group, the
levels with spin-orbit coupling (dropdown below).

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
with `--orbital`, also the Coulomb energy of every term. The shells can also
be irreps of the icosahedral point groups `235` and `m-3-5`
(`--multiplet Hu2 --pg m-3-5`, [section 02-22](#02-22-icosahedral-point-groups---point-group-235-m-3-5))
and of the seven pentagonal point groups `5`, `-5`, `52`, `5m`, `-5m`, `-10`
and `-10m2` (`--multiplet "E1''^2" --pg -10m2`,
[section 02-23](#02-23-pentagonal-point-groups---point-group-5-5m-52--5m--10m2))
and of the five decagonal point groups `10`, `10/m`, `1022`, `10mm` and
`10/mmm` (`--multiplet "E1^2" --pg 10mm --orbital d`,
[section 02-25](#02-25-decagonal-point-groups---point-group-10-10m-1022-10mm-10mmm))
and of the fourteen octagonal and dodecagonal point groups
(`--multiplet "E2^2" --pg 8mm --orbital d`, [section 02-26](#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm))
and of the 69 axial point groups with a principal axis of order 7, 9, 11
and 13 to 18 and -16, -162m, -20, -202m, -24, -242m
(`--multiplet "E1^2" --pg 72 --orbital d`, [section 02-39](#02-39-property-tensors-and-multi-electron-terms-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---tensor---multiplet)).

```{seealso}
**Theory:** [Coulomb multiplet energies: Gaunt coefficients, Racah parameters and configuration interaction](theory-representations.md#coulomb-multiplet-energies-gaunt-coefficients-racah-parameters-and-configuration-interaction) —
the Gaunt coefficients, the Racah / Slater-Condon reduction and the internal
consistency checks; [The Pauli principle in multi-electron terms: antisymmetrized squares and CI matrices](theory-representations.md#the-pauli-principle-in-multi-electron-terms-antisymmetrized-squares-and-ci-matrices) —
the antisymmetrization, the CI matrices in the coupled-parent basis of the
Tanabe-Sugano / Griffith strong-field tables, and the validation against the
standard crystal-field term tables.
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

The ground-state term symbol is always printed (Hund's rules); with
`--orbital`, the exact Coulomb multiplet energies of every term are
computed in Racah parameters (A, B, C for d shells; reduced Slater-Condon
F_k otherwise) and the ground state is determined by energy:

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

— the Tanabe-Sugano strong-field table of (t2g)^3.

How to read the output:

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

With `--orbital`, `--visualize` writes the **exact eigenstates of every term** as an interactive HTML page (`Multiplet_{pg}_{config}.html`): the term list in a sidebar (Hund/energy ground state marked), and for the selected term the full **Slater-determinant expansion** — every determinant drawn as an orbital box diagram (t2g: dxy, dyz, dxz | eg: dz2, dx2-y2, identified from the parent orbital) with up/down arrows and the exact expansion coefficient (1, ±1/2, ±1/√2, ±√3/2, ...).

In the file name a prime of an irrep is written `p`, so that `E'` and `E''` give two files (`--multiplet "E'^2" --pg -6m2 --orbital d --visualize` writes `Multiplet_-6m2_Ep2.html`, `"E''^2"` writes `Multiplet_-6m2_Epp2.html`), and the `/` of the point-group symbol is dropped (`4/mmm` gives `Multiplet_4mmm_Eg2.html`) unless the symbol without it names another point group: `--pg 5/m` writes `Multiplet_-10_E1p2.html`, since `5m` is C5v. `-o` / `--output` sets the name.

| Input | Command | Output |
|---|---|---|
| point group, configuration and `--orbital` | `crystod-group --multiplet "T2g^2" --pg m-3m --orbital d --visualize` | file `Multiplet_m-3m_T2g2.html`: the terms, the Slater-determinant expansion of each as orbital box diagrams, and its charge and spin density |

```bash
crystod-group --multiplet "T2g^2" --pg m-3m --orbital d --visualize
```

The page below is the live output of that command — the four terms of
(t2g)^2 (`^3T1g + ^1A1g + ^1Eg + ^1T2g`, the Hund ground term `^3T1g` marked)
in the sidebar; pick one to see its Slater-determinant expansion as orbital
box diagrams and the drag-rotatable charge/spin-density surface of that
eigenstate:

```{raw} html
<iframe src="_static/embed/Multiplet_m-3m_T2g2.html" width="100%" height="660" loading="lazy" style="border:1px solid #8884; border-radius:8px; background:#fff;"></iframe>
<p style="margin-top:0.3em"><a href="_static/embed/Multiplet_m-3m_T2g2.html" target="_blank">Open the (t2g)<sup>2</sup> multiplet viewer full-screen</a></p>
```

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

## 02-19. Coset decomposition (`--coset`)

*Example directory: `example/02-19_show_coset` (testsuite section 02-19); after pip install: `crystod-example 02-19`*

`--coset` sorts the operations of a group into cosets: in point-group mode the
left cosets g H of a subgroup H, in space-group mode the right cosets of the
little co-group of a k point, one coset per arm of the star of k. The point
groups with a fivefold or tenfold axis are served too, with every subgroup type of
`--correlate`
([section 02-24](#02-24-tensors-and-cosets-of-the-point-groups-with-a-fivefold-axis---tensor---coset)),
and so are the octagonal and dodecagonal point groups
([section 02-35](#02-35-correlations-and-cosets-of-the-octagonal-and-dodecagonal-point-groups---correlate---coset)).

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

Each coset carries the k arm it generates, so this is the operation-level view
of the star printed by `crystod --star-of-k`. For the point-group mode, H must
be expressed in the same axes convention as G; a clear error message is printed
otherwise.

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
For the icosahedral point groups `235` and `m-3-5` the characters are typed
exactly with tau (`1-tau`, `-tau`, ...; [section 02-22](#02-22-icosahedral-point-groups---point-group-235-m-3-5)),
and so they are for the seven pentagonal point groups
(`--decompose --pg 5m --characters 3 tau 1-tau 1` gives `1(A1) + 1(E1)`;
[section 02-23](#02-23-pentagonal-point-groups---point-group-5-5m-52--5m--10m2))
and the five decagonal point groups (`--decompose --pg 10 --characters 2 2 2 2 2 2`
gives `2(A)`;
[section 02-25](#02-25-decagonal-point-groups---point-group-10-10m-1022-10mm-10mmm));
the octagonal and dodecagonal point groups take `sqrt(2)` or `sqrt(3)` in the
same way (`--decompose --pg 822 --characters 3 sqrt2-1 1 -1-sqrt2 -1 1 -1`
gives `1(B1) + 1(E1)`;
[section 02-26](#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm)).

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
Server and of the tables in J. F. Nye, *Physical Properties of Crystals*, for
anyone who sets up a measurement or checks a computed tensor. The fourteen
point groups with a fivefold or tenfold axis (235, m-3-5, the pentagonal and
the decagonal ones) take every KIND with `--pg` as well, exactly, and 235 /
m-3-5 also the generalized
elasticity of an icosahedral quasicrystal
([section 02-24](#02-24-tensors-and-cosets-of-the-point-groups-with-a-fivefold-axis---tensor---coset)).
So do the fourteen octagonal and dodecagonal point groups
([section 02-26](#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm)).
The pentagonal, decagonal, octagonal and dodecagonal point groups also take
the generalized elasticity of a quasicrystal with a quasiperiodic plane
([section 02-36](#02-36-generalized-elasticity-of-the-quasicrystals-with-a-quasiperiodic-plane---tensor-phason-elastic-phonon-phason)).
The 69 axial point groups with a principal axis of order 7, 9, 11 and 13 to
18 and -16, -162m, -20, -202m, -24, -242m take every KIND except the
generalized elasticity; their tensors have the form of the cylindrical limit
group ([section 02-39](#02-39-property-tensors-and-multi-electron-terms-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---tensor---multiplet)).

```{seealso}
**Theory:** [Property tensors and Neumann's principle](theory-representations.md#property-tensors-and-neumanns-principle-crystod-group---tensor) —
why the allowed tensors are the invariants of the tensor representation, the
check of the counts against Nye's tables for all 32 point groups, and the
agreement of the two Raman routes.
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

## 02-22. Icosahedral point groups (`--point-group 235`, `m-3-5`)

*Example directory: `example/02-22_icosahedral_point_groups` (testsuite section 02-22)*

`532` (the same group as `235`) is the icosahedral **rotation group I**, without
inversion: its irreps are A, T1, T2, G and H, with no g/u labels. The group with
the g/u labels of molecular spectroscopy (s Ag, p T1u, d Hg, f T2u + Gu) is the
full icosahedral group **I_h, written `m-3-5`** (also `-5-3m`). The s orbital
is Ag, not A1g: I_h has only one one-dimensional irrep of each parity, so its
name carries no numeral. Neither group is
one of the 32 crystallographic point groups, so neither phonopy nor spgrep has
a table of them;
CrystOD computes everything for them exactly, with the golden ratio
tau = (1 + sqrt(5))/2 in the characters and in the basis functions.

The polynomial basis functions of `--generate-basis` go up to the 15th order for
these two groups (1 to 3 for the 32 groups), and the calculator modes
`--table`, `--ligand-field`, `--product` (with `--symmetric`, `--antisymmetric`),
`--jahn-teller`, `--decompose`, `--multiplet`, `--basis`, `--correlate`,
`--coset`, `--tensor` and `--isotropy` accept them (`--coset` and `--tensor`, with the
generalized elasticity of a quasicrystal, in
[section 02-24](#02-24-tensors-and-cosets-of-the-point-groups-with-a-fivefold-axis---tensor---coset);
`--isotropy` in [section 02-12](#02-12-isotropy-subgroups-of-the-point-groups-with-a-fivefold-axis---isotropy)). **Every mode prints its output in the format of the 32 point
groups**: the same blocks in the same order, the same line syntax and the
Mulliken names of the irreps; only the class names, the irrep names and the
exact values with tau differ. The setting and the conventions of the two
groups are not printed, and their labels only as the Bethe notation in brackets
of the character tables; they are stated in this section
(02-22-A, 02-22-F) and in the theory section.

```{seealso}
**Theory:** [Icosahedral point groups I and I_h](theory-representations.md#icosahedral-point-groups-i-and-i_h) —
the golden ratio in the characters, the setting and the classes, how the
irreps and the partner sets are built, the decomposition of the l shells up to
l = 15 and the lowest degree of each irrep, the invariants of degrees 2, 6, 10
and 15, the label conventions and the subduction to m-3.
```

| Input | Command | Output |
|---|---|---|
| the rotation group I | `crystod-group --generate-basis --point-group 532` | terminal: the polynomials of orders 1 to 3 sorted by irrep, with exact coefficients in tau |
| the full group I_h and the orders | `crystod-group --generate-basis --point-group m-3-5 --order 1 2 3 4 5 6` | the same for the requested orders (1 to 15) |
| a point group | `crystod-group --table --point-group m-3-5` | terminal: the exact character table; `--spinor` adds the double group |
| an orbital shell | `crystod-group --ligand-field f --point-group m-3-5` | terminal: the characters of the shell and its splitting (`1(T2u) + 1(Gu)`); `--spinor` adds the levels in the double group; `--ligand-field J=15/2` or `f9` gives the crystal-field levels of a J multiplet (02-22-D) |
| irreps | `crystod-group --product Hg Hg --pg m-3-5 --symmetric --antisymmetric`, `--jahn-teller Hg --pg m-3-5` | terminal: products, squares and Jahn-Teller active modes |
| characters of a representation | `crystod-group --decompose --pg m-3-5 --characters 180 0 0 0 0 0 0 0 0 4` | terminal: the irreps it contains |
| a configuration | `crystod-group --multiplet Hu2 --pg m-3-5` | terminal: the terms and the Hund ground term |
| functions | `crystod-group --basis Rx Ry Rz --pg m-3-5` | terminal: the irreps of the given functions |
| a subgroup | `crystod-group --correlate --pg m-3-5 --subgroup m-3` | terminal: the correlation table; also to the pentagonal subgroups (`--subgroup -5m`, 02-22-E) |

```bash
crystod-group --generate-basis --point-group 532
```

```
* Point group *
532

* Input basis functions: 1st order (linear) *
 x, y, z

* Closed basis-function space: 1st order (linear) *
 dimension: 3
 basis: [x, y, z]

* Reducible characters: 1st order (linear) *
  E: 3
  C5: tau
  C5^2: 1-tau
  C3: 0
  C2: -1

* Decomposition: 1st order (linear) *
 1.0 [T1]

* Irreducible representations for basis functions: 1st order (linear) *
  T1: [x, y, z]

* Input basis functions: 2nd order (quadratic) *
 x^2, y^2, z^2, xy, yz, xz

* Closed basis-function space: 2nd order (quadratic) *
 dimension: 6
 basis: [x^2, y^2, z^2, xy, yz, xz]

* Reducible characters: 2nd order (quadratic) *
  E: 6
  C5: 1
  C5^2: 1
  C3: 0
  C2: 2

* Decomposition: 2nd order (quadratic) *
 1.0 [A] + 1.0 [H]

* Irreducible representations for basis functions: 2nd order (quadratic) *
  A: [x^2 + y^2 + z^2]
  H: [xy, yz, -x^2 - y^2 + 2 z^2, xz, x^2 - y^2]

* Input basis functions: 3rd order (cubic) *
 x^3, y^3, z^3, x^2 y, x^2 z, xy^2, y^2 z, xz^2, yz^2, xyz

* Closed basis-function space: 3rd order (cubic) *
 dimension: 10
 basis: [x^3, y^3, z^3, x^2 y, x^2 z, xy^2, y^2 z, xz^2, yz^2, xyz]

* Reducible characters: 3rd order (cubic) *
  E: 10
  C5: 0
  C5^2: 0
  C3: 1
  C2: -2

* Decomposition: 3rd order (cubic) *
 1.0 [T1] + 1.0 [T2] + 1.0 [G]

* Irreducible representations for basis functions: 3rd order (cubic) *
  T1: [x^3 + xy^2 + xz^2, x^2 y + y^3 + yz^2, x^2 z + y^2 z + z^3]
  T2: [x^3 - 3tau xy^2 + (-3 + 3tau) xz^2,
       (-3 + 3tau) x^2 y + y^3 - 3tau yz^2,
       -3tau x^2 z + (-3 + 3tau) y^2 z + z^3]
  G: [xyz,
      (-1 + 2tau) x^3 + (4 - 3tau) xy^2 + (-1 - 3tau) xz^2,
      (-1 - 3tau) x^2 y + (-1 + 2tau) y^3 + (4 - 3tau) yz^2,
      (4 - 3tau) x^2 z + (-1 - 3tau) y^2 z + (-1 + 2tau) z^3]
```

How to read the output:

- The blocks are those of `--generate-basis` for the 32 groups
  (section 02-16): `* Point group *` echoes the symbol as typed, and every
  order has its monomials, the closed space, the reducible characters, the
  decomposition and the functions of each irrep.
- The characters are exact: `tau` = (1 + sqrt(5))/2 = 1.618... and `1-tau` =
  -1/tau = -0.618... They are never rounded to decimals.
- `* Decomposition *` gives the multiplicity of every irrep (`1.0 [T2]`), and
  `* Irreducible representations for basis functions *` lists, for each irrep,
  a basis of its space: `T1: [x^3 + xy^2 + xz^2, ...]` is x, y, z times
  r^2 = x^2 + y^2 + z^2, written out. As for the 32 groups, every function has
  coprime integer coefficients P + Q tau, so a common factor is dropped: `xyz`
  is the first partner of G and `-x^2 - y^2 + 2 z^2` the dz2-type partner of H.
  A coefficient such as `(-3 + 3tau)` is -3 + 3 tau = 3/tau.
- The partners are listed in a fixed order: under the cubic subgroup 23 the
  three functions of a T1 or T2 go like x, y, z, the first function of G is
  invariant and the other three go like x, y, z, and the five functions of H
  follow the real d orbitals dxy, dyz, dz2, dxz, dx2-y2. Up to these common
  factors they transform with the fixed orthogonal matrices of the theory
  section; `crystod.group.icosahedral_partner_sets` gives the partners with
  their factors (`10 xyz`, `2 xy`, `(1/sqrt(3)) (-x^2 - y^2 + 2 z^2)`;
  02-22-F).
- An irrep list longer than 100 columns is printed with one function per line,
  aligned after the `[`; a function longer than one line continues before a
  ` + ` or ` - ` term. The `basis:` line of `* Closed basis-function space *`
  and, from order 4 on, the `* Input basis functions *` line of
  `--generate-basis` are filled up to 100 columns and broken after a comma:
  the `basis:` line continues aligned after the `[`, the input line with one
  blank. The input line of `--basis` is never wrapped (as for the 32 groups).

### 02-22-A. Symbols and the setting

| group | order | symbols accepted by `--pg` / `--point-group` | irreps |
|---|---|---|---|
| I (rotations only) | 60 | `235` (International Tables), `532`, `I`, `Y` | A, T1, T2, G, H |
| I_h = I x {E, i} | 120 | `m-3-5` (International Tables), `-5-3m`, `-5-32/m`, `2/m-3-5`, `532/m`, `53m`, `-53m`, `m35`, `m-5`, `Ih`, `I_h`, `Yh`, `Y_h` | Ag, T1g, T2g, Gg, Hg, Au, T1u, T2u, Gu, Hu |

`235` and `532` (and `I`, `Y`) are the rotation group I: it has no inversion
and no g/u labels, and the g/u names belong to `m-3-5`. The Hermann-Mauguin
symbols and the Schoenflies symbols `I` and `Y` are case-sensitive; the
Schoenflies symbols of I_h are not (`ih`, `IH`). A lower-case `i` or `y` alone
is an unknown symbol, refused with the list of the accepted symbols as for
any other unknown symbol (the inversion group Ci is `-1`). A symbol that
starts with `-` is given as `--pg=-5-3m` or `--pg -5-3m`; the
`* Point group *` block echoes the symbol as typed.

The **setting** is fixed (a convention of CrystOD): the twofold axes along x, y
and z, the threefold axes along <111>, and the fivefold axes along
(0, +-1, +-tau), (+-1, +-tau, 0) and (+-tau, 0, +-1). The generators are
C2z = diag(-1, -1, 1), the threefold rotation x -> y -> z -> x about [111]
and the rotation by +72 deg about (0, 1, tau); I_h adds the inversion. In
this setting the cubic group 23 (and m-3 for I_h) is a subgroup in its
standard orientation, so that the functions can be compared directly with those of
the cubic subgroup. The other setting with the twofold axes along x, y, z (the
image of this one under sqrt(5) -> -sqrt(5), which turns tau into -1/tau in
every function; equivalently, the rotation of this one by 90 deg about z) and the
settings with a fivefold axis along z are not available.

The classes are E, C5 (+-72 deg), C5^2 (+-144 deg), C3 and C2, of sizes 1,
12, 12, 20 and 15, and for I_h also i, S10 = i C5^2 (36 deg rotoreflection),
S10^3 = i C5 (108 deg rotoreflection), S6 = i C3 and sg = i C2 (the 15 mirror
planes). This is the class order of every table and of the `--characters` of
`--decompose`.

### 02-22-B. Character tables (`--table`, `--spinor`)

```bash
crystod-group --table --point-group m-3-5
```

```
* Point group *
m-3-5

* Character Table *
irrep        E(1)  C5(12)  C5^2(12)  C3(20)  C2(15)  i(1)  S10(12)  S10^3(12)  S6(20)  sg(15)
 Ag  [GM1+]     1       1         1       1       1     1        1          1       1       1
 T1g [GM2+]     3     tau     1-tau       0      -1     3    1-tau        tau       0      -1
 T2g [GM3+]     3   1-tau       tau       0      -1     3      tau      1-tau       0      -1
 Gg  [GM4+]     4      -1        -1       1       0     4       -1         -1       1       0
 Hg  [GM5+]     5       0         0      -1       1     5        0          0      -1       1
 Au  [GM1-]     1       1         1       1       1    -1       -1         -1      -1      -1
 T1u [GM2-]     3     tau     1-tau       0      -1    -3    tau-1       -tau       0       1
 T2u [GM3-]     3   1-tau       tau       0      -1    -3     -tau      tau-1       0       1
 Gu  [GM4-]     4      -1        -1       1       0    -4        1          1      -1       0
 Hu  [GM5-]     5       0         0      -1       1    -5        0          0       1      -1
```

The layout is that of `--table` for the 32 groups (section 02-01): the classes
with their sizes in parentheses and one row per irrep, with the Mulliken name
and the Bethe notation in brackets (` T1g [GM2+]`).
The characters are exact: `tau` = 1.618..., `1-tau` = -1/tau = -0.618...,
`tau-1` = 1/tau and `-tau`. `--pg 235` prints the first five columns with the
rows A, T1, T2, G and H. The brackets hold the CrystOD labels GM1 ... GM5 of
02-22-F, which are also accepted as input; the other blocks print the Mulliken
names alone.

:::{dropdown} The double group (`--spinor`)

`--spinor` adds the double-valued (spinor) irreps E1/2, E7/2, G3/2 and I5/2
(dimensions 2, 2, 4 and 6) in one more block. Its classes are those of the
double group: `-X` is the same rotation as X by 2 pi more, and C2 and -C2 form
one class of 30. A single-valued irrep has chi(-X) = chi(X) and a
double-valued one chi(-X) = -chi(X). For I_h* = I* x {E, i} the 18 classes do
not fit in one table, so the improper classes (i times the proper ones, with
S10 = i C5^2, S10^3 = i C5, S6 = i C3, sg = i C2) follow in a second table:

```bash
crystod-group --table --point-group m-3-5 --spinor
```

```
...
* Double-group Character Table *
proper classes:
irrep           E(1)  -E(1)  C5(12)  -C5(12)  C5^2(12)  -C5^2(12)  C3(20)  -C3(20)  C2(30)
 E1/2g [-GM6+]     2     -2     tau     -tau     tau-1      1-tau       1       -1       0
 E7/2g [-GM7+]     2     -2   1-tau    tau-1      -tau        tau       1       -1       0
 G3/2g [-GM8+]     4     -4       1       -1        -1          1      -1        1       0
 I5/2g [-GM9+]     6     -6      -1        1         1         -1       0        0       0
 E1/2u [-GM6-]     2     -2     tau     -tau     tau-1      1-tau       1       -1       0
 E7/2u [-GM7-]     2     -2   1-tau    tau-1      -tau        tau       1       -1       0
 G3/2u [-GM8-]     4     -4       1       -1        -1          1      -1        1       0
 I5/2u [-GM9-]     6     -6      -1        1         1         -1       0        0       0
improper classes:
irrep           i(1)  -i(1)  S10(12)  -S10(12)  S10^3(12)  -S10^3(12)  S6(20)  -S6(20)  sg(30)
 E1/2g [-GM6+]     2     -2    tau-1     1-tau        tau        -tau       1       -1       0
 E7/2g [-GM7+]     2     -2     -tau       tau      1-tau       tau-1       1       -1       0
 G3/2g [-GM8+]     4     -4       -1         1          1          -1      -1        1       0
 I5/2g [-GM9+]     6     -6        1        -1         -1           1       0        0       0
 E1/2u [-GM6-]    -2      2    1-tau     tau-1       -tau         tau      -1        1       0
 E7/2u [-GM7-]    -2      2      tau      -tau      tau-1       1-tau      -1        1       0
 G3/2u [-GM8-]    -4      4        1        -1         -1           1       1       -1       0
 I5/2u [-GM9-]    -6      6       -1         1          1          -1       0        0       0
```

(The blocks before `* Double-group Character Table *` are those of `--table`
above; the brackets hold the CrystOD labels -GM6 ... -GM9 of 02-22-F.) E1/2, G3/2 and I5/2 are D(1/2), D(3/2) and D(5/2)
restricted to I*, and E7/2 is E1/2 with sqrt(5) -> -sqrt(5); all four are
pseudoreal (Frobenius-Schur indicator -1). The g irreps have chi(i X) = chi(X)
and the u irreps chi(i X) = -chi(X). `--pg 235 --spinor` prints the proper
table only. The double group serves the character tables and the
ligand-field levels of `--ligand-field ORB --pg 235|m-3-5 --spinor` (02-22-D);
there are no spinor basis functions. The 32 crystallographic point groups have
their double-group tables in the same format
([section 02-14](#02-14-double-group-tables-of-the-point-groups---table---spinor)).
:::

### 02-22-C. Basis functions (`--generate-basis`, `--basis`)

`--order` takes the orders 1 to 15 for the two icosahedral groups. From the
4th order on an irrep can occur more than once in one order, and its list then
holds all its functions; for example the 4th order of m-3-5 is

```bash
crystod-group --generate-basis --point-group m-3-5 --order 1 2 3 4 5 6
```

```
...
* Decomposition: 4th order (quartic) *
 1.0 [Ag] + 1.0 [Gg] + 2.0 [Hg]

* Irreducible representations for basis functions: 4th order (quartic) *
  Ag: [x^4 + 2 x^2 y^2 + 2 x^2 z^2 + y^4 + 2 y^2 z^2 + z^4]
  Gg: [x^4 - 3 x^2 y^2 - 3 x^2 z^2 + y^4 - 3 y^2 z^2 + z^4,
       (3 - 6tau) x^2 yz + (2 + tau) y^3 z + (-3 + tau) yz^3,
       (-3 + tau) x^3 z + (3 - 6tau) xy^2 z + (2 + tau) xz^3,
       (2 + tau) x^3 y + (-3 + tau) xy^3 + (3 - 6tau) xyz^2]
  Hg: [11 x^3 y + (-10 - 7tau) xy^3 + (-3 + 21tau) xyz^2,
       (-3 + 21tau) x^2 yz + 11 y^3 z + (-10 - 7tau) yz^3,
       (-10 - 7tau) x^4 + (-6 + 42tau) x^2 y^2 + 66 x^2 z^2 + 11 y^4 + (-60 - 42tau) y^2 z^2
         + (-1 + 7tau) z^4,
       (-10 - 7tau) x^3 z + (-3 + 21tau) xy^2 z + 11 xz^3,
       (-12 + 7tau) x^4 + (126 + 42tau) x^2 y^2 + (-54 - 84tau) x^2 z^2 + (-9 - 14tau) y^4
         + (-72 + 42tau) y^2 z^2 + (21 + 7tau) z^4,
       x^3 y + xy^3 + xyz^2,
       x^2 yz + y^3 z + yz^3,
       -x^4 - 2 x^2 y^2 + x^2 z^2 - y^4 + y^2 z^2 + 2 z^4,
       x^3 z + xy^2 z + xz^3,
       x^4 + x^2 z^2 - y^4 - y^2 z^2]
...
```

The first function of `Gg` is the cubic invariant
x^4 + y^4 + z^4 - 3(x^2 y^2 + y^2 z^2 + z^2 x^2) (the first partner of G is
invariant under m-3). `2.0 [Hg]` means two sets of Hg, and the list `Hg: [...]`
holds both, five functions each: first the harmonics of degree l = 4, then
the d-type set of l = 2 times r^2 (`x^3 y + xy^3 + xyz^2` is xy r^2). Within
an irrep the sets come in the order highest l first. Which l each set has is
not printed; the theory section gives the l content of every order (the
harmonics of degree l = n, n-2, ... times powers of r^2) and the lowest degree
of each irrep.

:::{dropdown} Repeated irreps (from l = 8) and the 15th order

Up to l = 7 every irrep occurs at most once in the harmonics of one degree, so
each set is unique up to one common factor. From l = 8 on an irrep can occur
more than once in one degree (two Hg at l = 8 first; H three times at
l = 14). The 8th order decomposes as

```bash
crystod-group --generate-basis --point-group m-3-5 --order 8
```

```
...
* Decomposition: 8th order (octic) *
 2.0 [Ag] + 1.0 [T1g] + 1.0 [T2g] + 3.0 [Gg] + 5.0 [Hg]
...
```

and the list `Hg: [...]` holds 25 functions: the two Hg sets of l = 8, then
the Hg sets of l = 6, 4 and 2 times r^2, r^4 and r^6. The split of the two
sets of l = 8 into copies is a convention (the first partners in reduced row
echelon form, see the theory section); any combination of the copies, taken
the same for every partner, is an equally valid set. The 15th order
(`--order 15`, 1843 lines, 0.6 s) is the first that contains `Au`, the
pseudoscalar of I_h: it is proportional to the product of the 15 linear forms
along the twofold axes (theory section). Orders above 15 are refused, and so
are orders above 3 for the 32 crystallographic groups and the space groups
(exit status 2):

```
crystod-group: error: argument --order: 16 is out of range for the icosahedral point groups (1-15).
```

```
crystod-group: error: --order above 3 is only available for the icosahedral point groups 235 and
  m-3-5 and the pentagonal, octagonal, decagonal and dodecagonal point groups (orders 1-15);
  the 32 crystallographic point groups and the space groups (--sg) take --order 1, 2 and 3.
```

(the second one for `--generate-basis --point-group m-3m --order 4`; the
usage lines that argparse prints before both messages are left out here).
:::

`--basis` classifies given functions in the same way: polynomials of degree 1
to 15 in x, y, z with rational, tau or sqrt(5) coefficients (`sqrt(5)*x` is
read as `(-1 + 2tau) x`), and the axial-vector
components `Rx`, `Ry`, `Rz` (linear only). The closed space is the span of the
images of the input under the group; its basis and the functions of the irreps
follow the rules of `--generate-basis` above:

```bash
crystod-group --basis Rx Ry Rz --pg m-3-5
```

```
...
* Input basis functions *
 Rx, Ry, Rz

* Closed basis-function space *
 dimension: 3
 basis: [Rx, Ry, Rz]

* Reducible characters *
  E: 3
  C5: tau
  C5^2: 1-tau
  C3: 0
  C2: -1
  i: 3
  S10: 1-tau
  S10^3: tau
  S6: 0
  sg: -1

* Decomposition *
 1.0 [T1g]

* Irreducible representations for basis functions *
  T1g: [Rx, Ry, Rz]
```

:::{dropdown} More `--basis` inputs

* `--basis x y z --pg m-3-5` gives `1.0 [T1u]` and `T1u: [x, y, z]`: the polar
  vector is T1u, the axial vector above T1g.
* The ten cubic monomials
  (`--basis x^3 y^3 z^3 x^2y x^2z y^2x y^2z z^2x z^2y xyz --pg m-3-5`) give
  `1.0 [T1u] + 1.0 [T2u] + 1.0 [Gu]` and the functions of the cubic order of
  `--generate-basis`, from `T1u: [x^3 + xy^2 + xz^2, x^2 y + y^3 + yz^2, x^2 z + y^2 z + z^3]` on.
* An inhomogeneous input is handled exactly: `--basis x+x^3 --pg m-3-5` closes
  to a space of dimension 10, and its T1u functions combine the degrees 1 and
  3 (5 x + 3 x r^2):

```
...
* Decomposition *
 1.0 [T1u] + 1.0 [T2u] + 1.0 [Gu]

* Irreducible representations for basis functions *
  T1u: [3 x^3 + 3 xy^2 + 3 xz^2 + 5 x,
        3 x^2 y + 3 y^3 + 3 yz^2 + 5 y,
        3 x^2 z + 3 y^2 z + 3 z^3 + 5 z]
  T2u: [x^3 - 3tau xy^2 + (-3 + 3tau) xz^2,
        (-3 + 3tau) x^2 y + y^3 - 3tau yz^2,
        -3tau x^2 z + (-3 + 3tau) y^2 z + z^3]
  Gu: [xyz,
       (-1 + 2tau) x^3 + (4 - 3tau) xy^2 + (-1 - 3tau) xz^2,
       (-1 - 3tau) x^2 y + (-1 + 2tau) y^3 + (4 - 3tau) yz^2,
       (4 - 3tau) x^2 z + (-1 - 3tau) y^2 z + (-1 + 2tau) z^3]
```

* Polar and axial components can be given together. Under the rotation group
  both are T1, and `--basis x Rz --pg 235` gives `2.0 [T1]` and one entry
  `T1: [x, y, z, Rx, Ry, Rz]`, the polar set first.
* A product of an axial component with another factor (`x*Ry`) is refused
  with an `ERROR` (exit status 1): for the icosahedral groups the axial
  components enter linearly only. For the 32 groups such products are accepted
  (`x*Ry - y*Rx`, section 02-15).
:::

### 02-22-D. Ligand field, products, Jahn-Teller modes, decomposition and multiplets

The calculator modes print the blocks they print for the 32 groups, line for
line, with exact characters. The ligand-field splitting of an f shell:

```bash
crystod-group --ligand-field f --point-group m-3-5
```

```
* Point group *
m-3-5

* Orbital *
f

* Reducible representation of the f orbital in the m-3-5 field *
1E: 7
12C5: -tau
12C5^2: tau-1
20C3: 1
15C2: -1
1i: -7
12S10: 1-tau
12S10^3: tau
20S6: -1
15sg: 1

* Result *
1(T2u) + 1(Gu)
```

s, p, d and f give Ag, T1u, Hg and T2u + Gu (A, T1, H and T2 + G with
`--pg 235`); the shells up to i are accepted, as for the 32 groups. With
`--spinor` the block `* Double-group Result *` of section 02-17 follows, with
the double-valued irreps E1/2, E7/2, G3/2 and I5/2 of 02-22-B; the f shell of
m-3-5 above gains

```bash
crystod-group --ligand-field f --point-group m-3-5 --spinor
```

```
...
* Double-group Result *
irrep x D(1/2) -> double-valued irreps
  T2u -> 1(I5/2u)
  Gu  -> 1(E7/2u) + 1(I5/2u)
total: 1(E7/2u) + 2(I5/2u)
```

and the d shell of 235 gives `H -> 1(G3/2) + 1(I5/2)`, the restriction of
D(5/2) + D(3/2) to I*. A J multiplet or a configuration in place of the shell
(`--ligand-field J=15/2 --pg m-3-5`, `--ligand-field f9 --pg m-3-5`) gives
its crystal-field levels, the number of crystal-field parameters and the
allowed terms (section 02-17, dropdown "Crystal-field levels of a J
multiplet"): I_h allows no
parameter of rank 2 or 4 and one of rank 6, so every J up to 5/2 stays one
level (J = 5/2 is I5/2g), and f9 (Dy3+, ^6H_15/2) gives `1(G3/2u) + 2(I5/2u)`.

:::{dropdown} Products, squares and Jahn-Teller modes

```bash
crystod-group --product Hg Hg --pg m-3-5 --symmetric --antisymmetric
```

```
* Point group *
m-3-5

* Direct product *
Hg*Hg

* Result *
 1(Ag) + 1(T1g) + 1(T2g) + 2(Gg) + 2(Hg)

* Symmetric square *
[Hg x Hg] = Ag + Gg + 2Hg
dimension: 15 = 1 + 4 + 2x5

* Antisymmetric square *
{Hg x Hg} = T1g + T2g + Gg
dimension: 10 = 3 + 3 + 4
```

```bash
crystod-group --jahn-teller Hg --pg m-3-5
```

```
* Point group *
m-3-5

* Jahn-Teller active modes *
[Hg x Hg] = Ag + Gg + 2Hg
JT-active: Gg + 2Hg
  (linear vibronic coupling allowed by symmetry; the Jahn-Teller theorem)
```

`T1u x T1u` gives `1(Ag) + 1(T1g) + 1(Hg)`. The Jahn-Teller active modes of
an Hg level are Gg + 2Hg: Hg occurs twice in [Hg x Hg], so two independent
sets of Hg modes can couple linearly to the level (allowed by symmetry). Two
irreps
(`--jahn-teller Hg T1u --pg m-3-5`) give the symmetry-allowed
pseudo-Jahn-Teller coupling modes, as in section 02-02.
:::

:::{dropdown} `--decompose`: typing the characters

One character per class, in the order E, C5, C5^2, C3, C2 (then i, S10, S10^3,
S6, sg for m-3-5), as the prompt of the interactive mode lists them. The
180 Cartesian displacements of 60 atoms on the mirror planes, 4 on each (the
carbon atoms of C60), have the character 180 at E, 4 at sg and 0 elsewhere:

```bash
crystod-group --decompose --pg m-3-5 --characters 180 0 0 0 0 0 0 0 0 4
```

```
* Point group *
m-3-5

* Reducible representation *
1E: 180
12C5: 0
12C5^2: 0
20C3: 0
15C2: 0
1i: 0
12S10: 0
12S10^3: 0
20S6: 0
15sg: 4

* Result *
2(Ag) + 4(T1g) + 4(T2g) + 6(Gg) + 8(Hg) + 1(Au) + 5(T1u) + 5(T2u) + 6(Gu) + 7(Hu)
```

Without the translations (T1u) and the rotations (T1g) this is the
2Ag + 3T1g + 4T2g + 6Gg + 8Hg + Au + 4T1u + 5T2u + 6Gu + 7Hu of the 174
vibrations.

Values that can be typed (without spaces):

* integers and fractions (`1/2`);
* exact values with tau: `tau`, `-tau`, `1-tau`, `tau-1`, `2tau`, `-1-3tau`,
  also with `*` (`3*tau`), and fractions of tau written `tau/2`, `3tau/2` or
  `1/2*tau`;
* integer multiples of 1/tau: `1/tau` is tau - 1, `-1/tau` is 1 - tau and
  `2/tau` is 2tau - 2. The echo in `* Reducible representation *` gives the
  value in the form P + Q tau
  (`--characters 3 tau -1/tau 0 -1 --pg 235` echoes `12C5^2: 1-tau`);
* decimals, which are read as the nearest P + Q tau with integers P and
  |Q| <= 10 when the difference is below 0.001, and the run says so:

```bash
crystod-group --decompose --pg m-3-5 --characters 3 1.618 -0.618 0 -1 -3 0.618 -1.618 0 1
```

```
...
(decimals read as the nearest P + Q tau, difference below 0.001): 1.618 -> tau, -0.618 -> 1-tau,
  0.618 -> tau-1, -1.618 -> -tau

* Result *
1(T1u)
```

A fraction followed directly by tau, such as `1/2tau`, is refused as
ambiguous, and the message gives the two spellings:

```
ERROR: the character '1/2tau' is ambiguous: write tau/2 for (1/2) tau, or tau/2-1/2 for 1/(2 tau)
```

For a term with a minus sign the two spellings carry the sign (`-1/2tau`:
`-tau/2` for -(1/2) tau, or `-tau/2+1/2` for -1/(2 tau)), so either one replaces
the term as typed. When the fraction is one term of a longer character, the
message names the term and gives the two spellings of the whole character, with
the rest kept as typed:

```
ERROR: the term '-2/3tau' of the character '3-2/3tau' is ambiguous: write 3-2tau/3 if the term is
  -(2/3) tau, or 3-2tau/3+2/3 if it is -2/(3 tau)
```

Other combinations of digits, `tau` and `+ - * / .` that are no such value
(`1/tau/2`) are refused with `ERROR: cannot read the character '1/tau/2'` and
the list of the forms above; a value with other characters (`sqrt(5)`,
`tau^2`) is refused by the option itself (`invalid float value`, exit status
2). `sqrt(5)` is accepted by `--basis` only. A decimal that is no P + Q tau
(`1.5` at C5) is refused with

```
ERROR: the decimal 1.5 is not within 0.001 of a value P + Q tau with integers P and |Q| <= 10; give
  the exact value (e.g. tau, 1-tau, 2tau, -1-3tau, 1/2)
```

and so is a decimal above 1e6 in absolute value (give a large value as an
exact integer). Characters that are not those of a representation are refused
as for the 32 groups (section 02-20), with the multiplicities in exact form; the
blocks read so far are printed first (on stdout), the `ERROR` on stderr:

```bash
crystod-group --decompose --pg 235 --characters 3 -tau -1-tau 0 -1
```

```
* Point group *
235

* Reducible representation *
1E: 3
12C5: -tau
12C5^2: -1-tau
20C3: 0
15C2: -1
ERROR: the characters 3 -tau -1-tau 0 -1 are not those of a representation of 235 (classes 1E, 12C5,
  12C5^2, 20C3, 15C2):
the reduction formula gives non-integer multiplicities A (-2-2tau)/5, T1 1/5, T2 (2-2tau)/5, G
  (2+2tau)/5; negative multiplicities A -1 (a difference of representations); the nearest integer
  combination -1(A) + 1(G) has the characters 3 -2 -2 0 -1, not 3 -tau -1-tau 0 -1.
Check the values and their class order (crystod-group --table --pg 235).
```

All these refusals with an `ERROR` exit with status 1; so does an interactive
run whose input ends before every class has a value (`ERROR: the input ended
after 2 of 5 characters ...`).
:::

:::{dropdown} Multiplets (`--multiplet`)

```bash
crystod-group --multiplet Hu2 --pg m-3-5
```

```
* Point group *
m-3-5

* Configuration *
(Hu)^2

* Term Symbols *
(Hu)^2 = ^3T1g + ^3T2g + ^3Gg + ^1Ag + ^1Gg + 2(^1Hg)
check: 45 states = C(10,2) = 45

* Ground-state Term Symbol (Hund's rules) *
^3Gg
(exact Coulomb multiplet energies in Racah/Slater parameters: add --orbital s|p|d|f of the parent shell)
```

With `--orbital s|p|d|f` the parent shell is split first and the Coulomb
energies of the terms are given in Racah or Slater-Condon parameters, as for
the 32 groups. In I_h a d shell stays one level, Hg, so
`--multiplet Hg2 --pg m-3-5 --orbital d` gives the terms of d^2 in this
field:

```
...
* Multiplet Energies (Racah parameters A, B, C; Coulomb part only) *
^3T1g: A + 7B
^3T2g: A - 8B
^3Gg : A - 8B
^1Ag : A + 14B + 7C
^1Gg : A + 4B + 2C
^1Hg : A + (1/2)B + 2C +- (7/2)B   (x2, configuration mixing)
(numeric CI blocks evaluated at C/B = 4.5, typical for 3d ions)
(the one-electron / crystal-field part is an additive constant within the configuration)

* Ground-state Term Symbol (within this configuration) *
^3T2g, ^3Gg   (lowest at C/B = 4.5, typical for 3d ions)
```

The two ^1Hg are the free-ion ^1G and ^1D (A + 4B + 2C and A - 3B + 2C, the
two values of the `+-` form): a d shell that does not split mixes no terms, and
the words "configuration mixing" of the shared multiplet text do not describe
a mixing here.

The occupied shells must occur in the parent orbital: `Hu2` with `--orbital d`
is refused with `ERROR: Hu does not occur in the d-orbital splitting (Hg).`
:::

### 02-22-E. Correlation to the subgroups (`--correlate`)

`--correlate --pg ICO --subgroup H` restricts every irrep of the icosahedral
group to a subgroup H (with `--spinor` also the double-valued rows of the
double tables, [section 02-33](#02-33-compatibility-relations-of-double-valued-irreps---correlate---correlate-kpath---spinor):
`--correlate --pg m-3-5 --subgroup m-3 --spinor` gives the splitting of the
spin-orbit levels in the cubic approximant). Every operation type of I and I_h forms one class, so
the class of an operation of H follows from its trace and determinant, and
the table has one column, valid for every conjugate subgroup of the type:

```bash
crystod-group --correlate --pg m-3-5 --subgroup m-3
```

```
* Point group *
m-3-5 (order 120)

* Subgroup *
m-3 (order 24, index 5): 1 inequivalent orientation
  m-3: 5 conjugate subgroups

* Correlation table *
irrep  m-3
Ag     Ag
T1g    Tg
T2g    Tg
Gg     Ag + Tg
Hg     Eg + Tg
Au     Au
T1u    Tu
T2u    Tu
Gu     Au + Tu
Hu     Eu + Tu

note: every operation type of m-3-5 forms a single class, so the correlation
      is the same for all conjugate subgroups of H (one column); the symbols
      of H are those of phonopy's table of H.
```

T1 and T2 both become T of the cubic subgroup, and G and H split into A + T
and E + T. m-3 is the largest cubic subgroup of m-3-5; m-3-5 contains five
conjugate subgroups m-3 (one for each of the five frames of orthogonal twofold
axes), and the correlation is the same for all of them. `--pg 235 --subgroup 23` gives the same rows without g and u.

| group | subgroup types available for `--subgroup` (number of conjugate subgroups) |
|---|---|
| `m-3-5` | `1` (1), `-1` (1), `2` (15), `m` (15), `2/m` (15), `222` (5), `mm2` (15), `mmm` (5), `3` (10), `-3` (10), `32` (10), `3m` (10), `-3m` (10), `23` (5), `m-3` (5), `5` (6), `-5` (6), `52` (6), `5m` (6), `-5m` (6), `235` (1), `m-3-5` (1) |
| `235` | `1` (1), `2` (15), `222` (5), `3` (10), `32` (10), `23` (5), `5` (6), `52` (6), `235` (1) |

The symbols of H and their irreps are those of phonopy's table of H (for
H = 235 or m-3-5, those of `crystod-group --table`)
(`-3m`: `Hg -> A1g + 2 Eg`); the tables of the 32 groups are computed with
spgrep in phonopy's convention (section 02-13). For the pentagonal subgroups
(5, -5, 52, 5m, -5m of m-3-5; 5 and 52 of 235), the stabilisers of the six
fivefold axes and their subgroups, they are the rows of
`crystod-group --table --pg H`
([section 02-23](#02-23-pentagonal-point-groups---point-group-5-5m-52--5m--10m2)),
and the note says so.

:::{dropdown} Pentagonal subgroups

```bash
crystod-group --correlate --pg m-3-5 --subgroup 5m
```

```
* Point group *
m-3-5 (order 120)

* Subgroup *
5m (order 10, index 12): 1 inequivalent orientation
  5m: 6 conjugate subgroups

* Correlation table *
irrep  5m
Ag     A1
T1g    A2 + E1
T2g    A2 + E2
Gg     E1 + E2
Hg     A1 + E1 + E2
Au     A2
T1u    A1 + E1
T2u    A1 + E2
Gu     E1 + E2
Hu     A2 + E1 + E2

note: every operation type of m-3-5 forms a single class, so the correlation
      is the same for all conjugate subgroups of H (one column); the symbols
      of H are those of the table of 5m (crystod-group --table --pg 5m).
```

T1u, the vector (x, y, z), becomes A1 + E1, z along the fivefold axis and
(x, y) perpendicular to it, and Hg, the d shell, becomes A1 + E1 + E2.
`--pg 235 --subgroup 52` gives `A A1`, `T1 A2 + E1`, `T2 A2 + E2`,
`G E1 + E2`, `H A1 + E1 + E2`.
:::

A type that is not a subgroup is refused (exit status 1), with the subgroup
types in the message:

```
ERROR: 4 is not a subgroup of m-3-5 (its subgroup types: 1, -1, 2, m, 2/m, 222, mm2, mmm, 3, -3, 32,
  3m, -3m, 23, m-3, 5, -5, 52, 5m, -5m, 235, m-3-5).
```

The types that are not subgroups include the pentagonal point groups -10 and
-10m2 (C5h, D5h), whose mirror plane perpendicular to a fivefold axis is not
an operation of I_h, the five decagonal point groups 10, 10/m, 1022, 10mm and
10/mmm (I_h has no tenfold rotation), and, for 235, which has no improper operation, -5, 5m
and -5m
(`ERROR: -5m is not a subgroup of 235 (its subgroup types: 1, 2, 222, 3, 32, 23, 5, 52, 235).`).

An icosahedral `--subgroup` of a crystallographic group
(`--correlate --pg m-3m --subgroup m-3-5`) is refused as well: the
icosahedral groups are not subgroups of m-3m.

### 02-22-F. Irrep labels and what is not available

The output names the irreps with their Mulliken symbols, as for the 32 groups;
the character tables add the Bethe notation in brackets. CrystOD writes the
Bethe notation of the two groups as labels GMn in the ISO-IR style; ISO-IR and
the Bilbao tables cover only the crystallographic groups, so these labels are
a convention of CrystOD. They are accepted wherever
an irrep is typed (`--product`, `--jahn-teller`, `--multiplet`):
`--product GM2- GM2- --pg m-3-5` is `--product T1u T1u`, as the Bethe notation of
the 32 crystallographic groups is read
([section 02-13](#02-13-bethe-notation-for-point-group-irreps---pg)), and the
bracket form `'GM2- [T1u]'` is read as one irrep when its two parts agree. The dictionary, with
the labels of the quasicrystal literature (by dimension, for example
Bachteler and Trebin):

| Mulliken (I) | Bethe notation | I_h | quasicrystal literature |
|---|---|---|---|
| A | GM1 | Ag = GM1+, Au = GM1- | Gamma1 |
| T1 (character tau at C5) | GM2 | T1g = GM2+ (axial vector), T1u = GM2- (polar vector) | Gamma3 (the phonon vector) |
| T2 | GM3 | T2g = GM3+, T2u = GM3- | Gamma3' (the phason) |
| G | GM4 | Gg = GM4+, Gu = GM4- | Gamma4 |
| H | GM5 | Hg = GM5+, Hu = GM5- | Gamma5 |
| E1/2, E7/2, G3/2, I5/2 (double group) | -GM6, -GM7, -GM8, -GM9 | g: +, u: - | (none) |

`+` and `-` are g and u, and the leading `-` of -GM6 ... -GM9 is CrystOD's
overbar of the double-valued irreps. The two systems clash: Gamma3 of the
quasicrystal literature is T1 = GM2 here, GM3 = T2 here is Gamma3' there, and
their Gamma6 = Gamma3 + Gamma3' is the reducible six-dimensional
representation of the hyperspace, not the spinor irrep -GM6. A wrong name
gives the list of both names:

```
ERROR: "Hx" is not in irreps of m-3-5.
Choose from: Ag, T1g, T2g, Gg, Hg, Au, T1u, T2u, Gu, Hu
(or in Bethe notation: GM1+, GM2+, GM3+, GM4+, GM5+, GM1-, GM2-, GM3-, GM4-, GM5-)
```

A g/u name with the rotation group says where it belongs:

```
ERROR: "Hg" is not in irreps of 532.
Choose from: A, T1, T2, G, H
(or in Bethe notation: GM1, GM2, GM3, GM4, GM5)
(532 is the rotation group I, without g/u; Hg is an irrep of m-3-5)
```

:::{dropdown} From Python (`crystod.group`)

**Python API.** The point-group functions of `crystod.group`
(`get_character_table`, `decompose`, `direct_product_character`,
`symmetric_square`, `jahn_teller_modes`, `get_orbital_characters`,
`shell_terms`, `format_irrep_table`, `correlation_table`, ...) accept `235`,
`m-3-5` and their aliases. Their multiplicities are exact integers: for these
two groups `decompose` raises `ValueError` for characters that are not those
of a representation, instead of rounding. Ten functions whose names start with
`icosahedral_` give the exact tables, the irrep matrices, the Bethe notation and
the partner sets (their docstrings state the conventions;
[Python API](python-api.md)); `icosahedral_irreps` also takes the 32
crystallographic groups (section 02-13), the pentagonal and the decagonal
ones, and `icosahedral_generate_basis_text` and
`icosahedral_degree_decomposition` take the pentagonal and the decagonal ones
as well (sections 02-23 and 02-25), and so do `decompose`,
`decompose_representation`, `direct_product_character`, `symmetric_square`,
`antisymmetric_square`, `get_orbital_characters`,
`icosahedral_shell_decomposition` and `double_group_product`, the functions
behind `--product` and `--ligand-field`, and `jahn_teller_modes`,
`shell_terms`, `couple_shells`, `parse_config`, `hund_candidates`,
`compute_term_energies`, `correlation_table` and `format_correlation_table`,
the functions behind `--jahn-teller`, `--multiplet` and `--correlate`;
`correlation_table("m-3-5", "-5m")` gives the table of a pentagonal
subgroup. The same functions take the octagonal and dodecagonal point groups
(sections 02-26 and 02-35). `icosahedral_partner_sets(point_group, l)` gives
the sets of the harmonics of degree l normalised so that they transform with
the fixed orthogonal matrices of `icosahedral_irrep_matrices`, with their
common factors (`10 xyz`, `2 xy`, `(1/sqrt(3)) (...)`); the terminal prints the
same functions divided by these factors. `tensor_form` and `raman_forms` give
the forms of section 02-24, and `generalized_elasticity` the forms of the
generalized elasticity. Text values given to `decompose`
are read as on the command line (`"tau"`, `"-1/tau"`, `"1.618"`; `"1/2tau"` is
refused as ambiguous); a float must lie within 1e-6 of a value P + Q tau, so
the three-decimal reading of the command line is not used for floats. For an
unknown point-group symbol the `Choose from:` list is the one the command line
prints (the first sentence of the message is the function's own): it ends with
`235, m-3-5`, the seven pentagonal, the five decagonal and the fourteen
octagonal and dodecagonal symbols
(`..., m-3m, 235, m-3-5, 5, -5, 52, 5m, -5m, -10, -10m2, 10, 10/m, 1022, 10mm, 10/mmm, 8, -8, 8/m, 822, 8mm, -82m, 8/mmm, 12, -12, 12/m, 1222, 12mm, -122m, 12/mmm`)
for the functions whose
command serves the two groups (`get_character_table`, `jahn_teller_modes`,
`tensor_form`, `raman_forms`, `point_group_cosets`, `correlation_table` with
an unknown parent or an icosahedral, pentagonal, decagonal, octagonal or
dodecagonal parent), and it keeps the 32
symbols for `correlation_table` with a crystallographic parent, as
`--correlate --pg m-3m` does.

```python
>>> from crystod import group
>>> import textwrap
>>> group.icosahedral_classes("m-3-5")[:5]
[('E', 1), ('C5', 12), ('C5^2', 12), ('C3', 20), ('C2', 15)]
>>> group.icosahedral_irreps("235")
[('A', 'GM1', 1), ('T1', 'GM2', 3), ('T2', 'GM3', 3), ('G', 'GM4', 4), ('H', 'GM5', 5)]
>>> [str(v) for v in group.icosahedral_character_table("235")["T1"]]
['3', 'tau', '(1 - tau)', '0', '-1']
>>> group.icosahedral_shell_decomposition("m-3-5", 3)
{'T2u': 1, 'Gu': 1}
>>> group.icosahedral_degree_decomposition("m-3-5", 4)
[(4, 'Gg', 1), (4, 'Hg', 1), (2, 'Hg', 1), (0, 'Ag', 1)]
>>> sets = group.icosahedral_partner_sets("m-3-5", 3)
>>> gu = [s for s in sets if s["irrep"] == "Gu"][0]
>>> gu["label"], gu["l"]
('GM4-', 3)
>>> for partner in gu["partners"]:
...     print(partner)
...
10 xyz
(-1 + 2tau) x^3 + (4 - 3tau) xy^2 + (-1 - 3tau) xz^2
(-1 - 3tau) x^2 y + (-1 + 2tau) y^3 + (4 - 3tau) yz^2
(4 - 3tau) x^2 z + (-1 - 3tau) y^2 z + (-1 + 2tau) z^3
>>> hg = group.icosahedral_partner_sets("m-3-5", 2)[0]
>>> hg["partners"]
['2 xy', '2 yz', '(1/sqrt(3)) (-x^2 - y^2 + 2 z^2)', '2 xz', 'x^2 - y^2']
>>> ct = group.get_character_table("m-3-5")
>>> ct["family"]
'icosahedral'
>>> group.decompose([180, 0, 0, 0, 0, 0, 0, 0, 0, 4], ct)
{'Ag': 2, 'T1g': 4, 'T2g': 4, 'Gg': 6, 'Hg': 8, 'Au': 1, 'T1u': 5, 'T2u': 5, 'Gu': 6, 'Hu': 7}
>>> group.jahn_teller_modes("m-3-5", "Hg").active
{'Gg': 1, 'Hg': 2}
>>> group.correlation_table("m-3-5", "m-3").rows["Hg"]
[[('Eg', 1), ('Tg', 1)]]
>>> group.correlation_table("m-3-5", "m-3").conjugates
[5]
>>> group.tensor_form("m-3-5", "elastic").independent
('c11', 'c12')
```

A value `Q5` of the exact tables prints as `(1 - tau)`; `float(q)` is its
decimal value.
:::

Since the tensors and the cosets of section 02-24, no point-group mode refuses
the two icosahedral groups (`--coset` and `--tensor` printed `ERROR: --coset
is not yet supported for the icosahedral point groups 235 and m-3-5.` before).
**Not available**: `--tensor` with `-c POSCAR` or `--sg` (a crystal structure
has no fivefold point group), spinor basis functions,
settings other than the one above, and the MCP server, whose tools accept the
32 point groups only. `crystod-mol` analyzes an icosahedral molecule (`Ih`
or `I`: C60, B12H12(2-), dodecahedrane) with these tables: SALCs, `--axial`
and the MO diagrams
([crystod-mol section 07-04](crystod-mol.md#07-04-molecules-and-clusters-with-a-fivefold-axis)).

All results of this section are exact: the multiplicities are integers by
arithmetic in Q(sqrt 5), and every partner set is checked exactly on the
generators before it is printed. A run takes 0.3 to 2 s on an Apple M3
Ultra, most of it the start of the Python process (`--order 15`: 0.6 s;
`--multiplet Hg2 --orbital d`: 2.1 s).

## 02-23. Pentagonal point groups (`--point-group 5`, `5m`, `52`, `-5m`, `-10m2`)

*Example directory: `example/02-23_pentagonal_point_groups` (testsuite section 02-23)*

`--table --point-group` prints the character tables of the seven point groups
with one fivefold axis and no tenfold rotation (those with a tenfold rotation
axis are the decagonal point groups of section 02-25): `5` (C5), `-5` (S10 = C5i), `52` (D5), `5m` (C5v),
`-5m` (D5d), `-10` (C5h) and `-10m2` (D5h); `--spinor` adds the table of the
double group. Like the icosahedral groups of section 02-22 they are not
crystallographic, so neither phonopy nor spgrep has a table of them; CrystOD
builds each group from its generators and computes the characters exactly,
with the golden ratio tau = (1 + sqrt(5))/2. The output has the format of
`--table` for the 32 groups and for 235 and m-3-5 (sections 02-01-C, 02-14
and 02-22-B): the same blocks, the classes with their sizes, and one row per
irrep with its Mulliken name and the Bethe notation in brackets. `--basis` and
`--generate-basis` give the polynomial basis functions of the irreps, exactly
and with integer coefficients, for the orders 1 to 15, in the format they have
for 235 and m-3-5 (dropdown "Basis functions"). `--product` multiplies their
irreps, with the symmetric and antisymmetric squares, and `--ligand-field`
splits the shells s to i, with `--spinor` also in the double group; both
compute exactly and print the blocks they print for 235 and m-3-5 (dropdown
"Direct products and ligand-field levels"). `--jahn-teller` gives the
Jahn-Teller active modes of a level and the pseudo-Jahn-Teller coupling modes
of two levels, `--decompose` the irreps of a representation typed by its
characters, and `--multiplet` the terms of an electron configuration, with
`--orbital` their Coulomb energies (dropdown "Jahn-Teller modes,
decomposition and multiplets"); `--correlate` gives the correlation table to
every subgroup type, crystallographic or pentagonal, and also from 235 and
m-3-5 to their pentagonal subgroups (dropdown "Correlation to the
subgroups"). These four modes compute exactly as well and print the blocks
they print for the 32 groups and for 235 and m-3-5. `--tensor` gives the
symmetry-allowed form of every tensor KIND and `--coset` the cosets of every
subgroup type, in the format of the 32 groups
([section 02-24](#02-24-tensors-and-cosets-of-the-point-groups-with-a-fivefold-axis---tensor---coset);
dropdown "What is not available").

```{seealso}
**Theory:** [Pentagonal point groups](theory-representations.md#pentagonal-point-groups):
the generators and the classes, the characters 2 cos(2 pi k m / 5) in
Q(sqrt 5), the double groups and why sqrt(2+tau) and sqrt(3-tau) appear in
those of -10 and -10m2, the basis functions in the coordinates x + iy,
x - iy, z and why their coefficients are rational, the relation to I_h and the
convention of the Bethe notation.
```

| Input | Command | Output |
|---|---|---|
| a pentagonal point group | `crystod-group --table --point-group -5m` | terminal: the exact character table |
| the same with the double group | `crystod-group --table --point-group -10m2 --spinor` | terminal: the character table and the double-group table (dropdown "The double group") |
| a Schoenflies symbol or another alias | `crystod-group --table --point-group D5d` | terminal: the table of -5m, under the symbol as typed |
| point group and functions | `crystod-group --basis x y z --point-group 5` | terminal: the characters of the functions, their decomposition and the functions sorted by irrep (dropdown "Basis functions") |
| point group and the orders | `crystod-group --generate-basis --point-group 5m [--order N ...]` | terminal: the polynomials of each order (1 to 15; default 1 2 3) sorted by irrep |
| point group and irreps | `crystod-group --product E1 E1 --point-group 5m [--symmetric] [--antisymmetric]` | terminal: the product as a sum of irreps, and its squares (dropdown "Direct products and ligand-field levels") |
| point group and an orbital shell | `crystod-group --ligand-field d --point-group 5m [--spinor]` | terminal: the exact characters of the shell and its splitting into irreps; with `--spinor` also the levels in the double group; `--ligand-field J=15/2` or `f9` gives the crystal-field levels of a J multiplet (section 02-17) |
| point group and one level, or two levels | `crystod-group --jahn-teller E1 --point-group 5m`, `crystod-group --jahn-teller "E1''" "E2''" --point-group -10m2` | terminal: the Jahn-Teller active modes, or the symmetry-allowed pseudo-Jahn-Teller coupling modes (dropdown "Jahn-Teller modes, decomposition and multiplets") |
| point group and the characters of a representation | `crystod-group --decompose --point-group -10m2 --characters 3 tau 1-tau -1 1 tau-2 -1-tau 1` | terminal: the irreps the representation contains |
| point group and a configuration | `crystod-group --multiplet "E1''^2" --point-group -10m2 [--orbital d]` | terminal: the terms and the Hund ground term; with `--orbital` the Coulomb energies of the terms |
| point group and a subgroup type | `crystod-group --correlate --point-group -10m2 --subgroup mm2` | terminal: the correlation table, one column per inequivalent orientation (dropdown "Correlation to the subgroups") |
| an icosahedral group and a pentagonal subgroup | `crystod-group --correlate --point-group m-3-5 --subgroup -5m` | terminal: the correlation table, one column |

```bash
crystod-group --table --pg -5m
```

```
* Point group *
-5m

* Character Table *
irrep        E(1)  C5(2)  C5^2(2)  C2'(5)  i(1)  S10(2)  S10^3(2)  sgd(5)
 A1g [GM1+]     1      1        1       1     1       1         1       1
 A2g [GM2+]     1      1        1      -1     1       1         1      -1
 E1g [GM3+]     2  tau-1     -tau       0     2    -tau     tau-1       0
 E2g [GM4+]     2   -tau    tau-1       0     2   tau-1      -tau       0
 A1u [GM1-]     1      1        1       1    -1      -1        -1      -1
 A2u [GM2-]     1      1        1      -1    -1      -1        -1       1
 E1u [GM3-]     2  tau-1     -tau       0    -2     tau     1-tau       0
 E2u [GM4-]     2   -tau    tau-1       0    -2   1-tau       tau       0
```

How to read the output:

- `* Point group *` echoes the symbol as typed: `--pg D5d` and `--pg -52/m`
  print this table under `D5d` and `-52/m`.
- **Columns.** The classes of D5d with their sizes in parentheses: E; C5, the
  rotations by +-72 deg about the fivefold axis; C5^2, by +-144 deg; C2', the
  five twofold axes perpendicular to it; i; S10 = {i C5^2, i C5^-2}, the
  rotoreflections by +-36 deg; S10^3 = {i C5, i C5^-1}, by +-108 deg; sgd, the
  five mirror planes i C2'. S10 and S10^3 are the names that these classes
  carry in the table of m-3-5 (section 02-22-B), of which -5m is a subgroup.
- **Entries.** The characters are exact: `tau-1` = 2 cos 72 deg = 1/tau =
  0.618..., `-tau` = 2 cos 144 deg = -1.618..., and their negatives `1-tau` and
  `tau` on the improper classes of the u rows; never decimals.
- **Rows.** A1 and A2 are the one-dimensional irreps with the character +1 and
  -1 on C2'; E1 and E2 are two-dimensional, E1 with chi(C5) = tau-1 (the irrep
  of (x, y)) and E2 with chi(C5) = -tau; g and u give the sign under i. The g
  rows come first, then the u rows.
- **Bethe notation.** The brackets hold GM1+ ... GM4+ for the g rows and
  GM1- ... GM4- for the u rows. ISO-IR and the Bilbao tables cover the
  crystallographic groups only, so these labels are a convention of CrystOD
  (dropdown "Bethe notation"). `--product`, `--jahn-teller` and
  `--multiplet` read them as input, as they read the Mulliken names:
  `--product GM3- GM3+ --pg -5m` is `--product E1u E1g`.

The other six groups have the same kind of table; in 5, -5 and -10, E1 and E2
are each a pair of complex-conjugate one-dimensional irreps, written as one
row, as E of point groups 3 and 4 (dropdown "The other six tables"). A run
takes well under half a second on an Apple M3 Ultra, as `--table --pg m-3-5`
does.

:::{dropdown} Symbols, aliases and the setting

| group | order | `--pg` symbol | also accepted | irreps |
|---|---|---|---|---|
| C5 | 5 | `5` | `C5` | A, E1, E2 |
| S10 = C5i | 10 | `-5` | `S10`, `C5i` | Ag, E1g, E2g, Au, E1u, E2u |
| D5 | 10 | `52` | `D5` | A1, A2, E1, E2 |
| C5v | 10 | `5m` | `C5v` | A1, A2, E1, E2 |
| D5d | 20 | `-5m` | `-52/m`, `D5d` | A1g, A2g, E1g, E2g, A1u, A2u, E1u, E2u |
| C5h | 10 | `-10` | `5/m`, `C5h` | A', E1', E2', A'', E1'', E2'' |
| D5h | 20 | `-10m2` | `-102m`, `D5h` | A1', A2', E1', E2', A1'', A2'', E1'', E2'' |

The Hermann-Mauguin symbols follow the general rule for a rotation axis of odd
order n, which gives n, -n, n2, nm and -nm (for n = 3: 3, -3, 32, 3m, -3m),
and for the rotoinversion axis -10 = 5/m, which gives -10 and -10m2 (for
n = 3: -6 and -6m2). They were not checked against a table of International
Tables for Crystallography. `-52/m` is the full symbol of -5m, `5/m` the group
-10, and `-102m` the order of the symbols in Dresselhaus' Table A.26:
`-10m2` and `-102m` are two spellings of one group with one table, not two
settings. The Hermann-Mauguin symbols are case-sensitive and must be written
exactly; the Schoenflies symbols are not (`c5v`, `d5H`) and take an optional
`_` after the letter (`C_5v`, `S_10`; `C5_v` is unknown). A symbol that starts
with `-` is given as `--pg -5m` or `--pg=-5m`.

Unknown, as before, are `522`, `5mm` and `S5`, and the
Schoenflies symbols of the 32 crystallographic groups (`D3d`, `C3v`; they are
given by their Hermann-Mauguin symbols). `10` and `10/m` are the decagonal
point groups C10 and C10h of section 02-25. An unknown symbol gets the error of
`--table` with the list of the accepted symbols, which now ends with
`..., m-3m, 235, m-3-5, 5, -5, 52, 5m, -5m, -10, -10m2, 10, 10/m, 1022, 10mm, 10/mmm, 8, ..., 12/mmm`
(the octagonal and dodecagonal symbols of section 02-26), followed by four
lines that name the axial point groups of sections 02-27, 02-29 and 02-37
to 02-40 (`Also the axial point groups with a principal axis of order 7, 9,
11 ...`) and two lines that
name the point groups of linear molecules of `--table` alone (`With --table
also the point groups of linear molecules ...`, section 02-34; exit status 1).

The **setting** is fixed (a convention of CrystOD; it is not printed): the
fivefold axis along z; the twofold axes C2' of 52, -5m and -10m2
perpendicular to it, one of them along x; the mirror planes sgv of 5m and
-10m2 contain z, and one of them contains x; the mirror planes sgd of -5m
contain z and bisect the C2' axes (one of them has its normal along x); sgh of
-10 and -10m2 is the xy plane. The generators are C5, the rotation by +72 deg
about z (the group 5), and in addition i (-5), C2x (52), the mirror plane with
the normal y (5m), C2x and i (-5m), sgh (-10), or C2x and sgh (-10m2). The
character tables do not depend on the setting. It is not the orientation that
these groups have as subgroups of m-3-5 in the setting of section 02-22-A,
where the fivefold axes lie along (0, +-1, +-tau) and its cyclic images.
:::

:::{dropdown} The other six tables

```bash
crystod-group --table --pg 5
```

```
* Point group *
5

* Character Table *
irrep         E(1)  C5(2)  C5^2(2)
 A  [GM1]        1      1        1
 E1 [GM2GM3]     2  tau-1     -tau
 E2 [GM4GM5]     2   -tau    tau-1
```

```bash
crystod-group --table --pg -5
```

```
* Point group *
-5

* Character Table *
irrep            E(1)  C5(2)  C5^2(2)  i(1)  S10(2)  S10^3(2)
 Ag  [GM1+]         1      1        1     1       1         1
 E1g [GM2+GM3+]     2  tau-1     -tau     2    -tau     tau-1
 E2g [GM4+GM5+]     2   -tau    tau-1     2   tau-1      -tau
 Au  [GM1-]         1      1        1    -1      -1        -1
 E1u [GM2-GM3-]     2  tau-1     -tau    -2     tau     1-tau
 E2u [GM4-GM5-]     2   -tau    tau-1    -2   1-tau       tau
```

```bash
crystod-group --table --pg 52
```

```
* Point group *
52

* Character Table *
irrep      E(1)  C5(2)  C5^2(2)  C2'(5)
 A1 [GM1]     1      1        1       1
 A2 [GM2]     1      1        1      -1
 E1 [GM3]     2  tau-1     -tau       0
 E2 [GM4]     2   -tau    tau-1       0
```

```bash
crystod-group --table --pg 5m
```

```
* Point group *
5m

* Character Table *
irrep      E(1)  C5(2)  C5^2(2)  sgv(5)
 A1 [GM1]     1      1        1       1
 A2 [GM2]     1      1        1      -1
 E1 [GM3]     2  tau-1     -tau       0
 E2 [GM4]     2   -tau    tau-1       0
```

```bash
crystod-group --table --pg -10
```

```
* Point group *
-10

* Character Table *
irrep            E(1)  C5(2)  C5^2(2)  sgh(1)  S5(2)  S5^3(2)
 A'   [GM1]         1      1        1       1      1        1
 E1'  [GM2GM3]      2  tau-1     -tau       2  tau-1     -tau
 E2'  [GM4GM5]      2   -tau    tau-1       2   -tau    tau-1
 A''  [GM6]         1      1        1      -1     -1       -1
 E1'' [GM7GM8]      2  tau-1     -tau      -2  1-tau      tau
 E2'' [GM9GM10]     2   -tau    tau-1      -2    tau    1-tau
```

```bash
crystod-group --table --pg -10m2
```

```
* Point group *
-10m2

* Character Table *
irrep        E(1)  C5(2)  C5^2(2)  C2'(5)  sgh(1)  S5(2)  S5^3(2)  sgv(5)
 A1'  [GM1]     1      1        1       1       1      1        1       1
 A2'  [GM2]     1      1        1      -1       1      1        1      -1
 E1'  [GM3]     2  tau-1     -tau       0       2  tau-1     -tau       0
 E2'  [GM4]     2   -tau    tau-1       0       2   -tau    tau-1       0
 A1'' [GM5]     1      1        1       1      -1     -1       -1      -1
 A2'' [GM6]     1      1        1      -1      -1     -1       -1       1
 E1'' [GM7]     2  tau-1     -tau       0      -2  1-tau      tau       0
 E2'' [GM8]     2   -tau    tau-1       0      -2    tau    1-tau       0
```

In 5 the rotation C5^m has the character exp(+-2 pi i k m / 5) in the two
members of a pair (k = 1 for E1, k = 2 for E2); the row holds their sum,
2 cos(2 pi k m / 5). -5 = 5 x {E, i} and -10 = 5 x {E, sgh} have the same
pairs, with g and u (the sign under i) or ' and '' (the sign under sgh). S5 =
{sgh C5, sgh C5^-1} and S5^3 = {sgh C5^2, sgh C5^-2} are the rotoreflections
by +-72 deg and +-144 deg. 52 and 5m have the same characters, the last
column being the twofold axes C2' in 52 and the mirror planes sgv in 5m, as
for 32 and 3m.
:::

:::{dropdown} The double group (`--spinor`)

`--spinor` adds the block `* Double-group Character Table *` in the format of
section 02-14: the columns X and -X (X followed by a rotation by 2 pi), one
column of twice the size for the operations whose proper part is a rotation by
pi (`C2'(10)`, `sgd(10)`, `sgv(10)`, `sgh(2)`), the double-valued rows with the names
`<letter><j><parity>`, and the improper classes in a second part when a line
would be longer than 100 columns. An improper operation acts on the spin
through its proper part (the inversion as the identity), as for the 32 groups.
In -10 and -10m2 the proper parts of S5 and S5^3 are the rotations by 108 deg
and 36 deg, and the double-valued characters there are 2 cos 54 deg =
`sqrt(3-tau)` = 1.1756... and 2 cos 18 deg = `sqrt(2+tau)` = 1.9021...; they
are not in Q(sqrt 5), and CrystOD writes them exactly in this form (theory
section):

```bash
crystod-group --table --pg -10m2 --spinor
```

```
...
* Double-group Character Table *
proper classes:
irrep          E(1)  -E(1)  C5(2)  -C5(2)  C5^2(2)  -C5^2(2)  C2'(10)
 E1/2 [-GM9]      2     -2    tau    -tau    tau-1     1-tau        0
 E3/2 [-GM10]     2     -2  1-tau   tau-1     -tau       tau        0
 E5/2 [-GM11]     2     -2     -2       2        2        -2        0
 E7/2 [-GM12]     2     -2  1-tau   tau-1     -tau       tau        0
 E9/2 [-GM13]     2     -2    tau    -tau    tau-1     1-tau        0
improper classes:
irrep          sgh(2)         S5(2)        -S5(2)       S5^3(2)      -S5^3(2)  sgv(10)
 E1/2 [-GM9]        0   sqrt(3-tau)  -sqrt(3-tau)   sqrt(2+tau)  -sqrt(2+tau)        0
 E3/2 [-GM10]       0  -sqrt(2+tau)   sqrt(2+tau)   sqrt(3-tau)  -sqrt(3-tau)        0
 E5/2 [-GM11]       0             0             0             0             0        0
 E7/2 [-GM12]       0   sqrt(2+tau)  -sqrt(2+tau)  -sqrt(3-tau)   sqrt(3-tau)        0
 E9/2 [-GM13]       0  -sqrt(3-tau)   sqrt(3-tau)  -sqrt(2+tau)   sqrt(2+tau)        0
```

(`...` stands for the blocks `* Point group *` and `* Character Table *`,
which are those of `--table` above.) The double-valued rows of the seven
groups:

| point group | columns | rows (printed order) | complex-conjugate pairs | printed in |
|---|---|---|---|---|
| `5` | 6 | A5/2, E1/2, E3/2 | E1/2, E3/2 | one part |
| `-5` | 12 | A5/2g, E1/2g, E3/2g, A5/2u, E1/2u, E3/2u | E1/2g, E3/2g, E1/2u, E3/2u | two parts |
| `52` | 7 | E1/2, E3/2, E5/2 | E5/2 | one part |
| `5m` | 7 | E1/2, E3/2, E5/2 | E5/2 | one part |
| `-5m` | 14 | E1/2g, E3/2g, E5/2g, E1/2u, E3/2u, E5/2u | E5/2g, E5/2u | two parts |
| `-10` | 11 | E1/2, E3/2, E5/2, E7/2, E9/2 | all five | two parts |
| `-10m2` | 13 | E1/2, E3/2, E5/2, E7/2, E9/2 | (none) | two parts |

As for the 32 groups, the number of columns is the number of single-valued
rows plus the number of double-valued rows. A pair row has the dimension of
the row, twice that of each member (E5/2 of 52 and 5m is two complex-conjugate
one-dimensional irreps, chi(C5) = -1 each). The group 5 gives the smallest
table; A5/2 is a real one-dimensional irrep:

```bash
crystod-group --table --pg 5 --spinor
```

```
...
* Double-group Character Table *
irrep               E(1)  -E(1)  C5(2)  -C5(2)  C5^2(2)  -C5^2(2)
 A5/2 [-GM6]           1     -1     -1       1        1        -1
 E1/2 [-GM7/-GM8]      2     -2    tau    -tau    tau-1     1-tau
 E3/2 [-GM9/-GM10]     2     -2  1-tau   tau-1     -tau       tau
```
:::

:::{dropdown} Basis functions (`--basis`, `--generate-basis`)

`--basis` classifies given polynomials and `--generate-basis` all the
monomials of an order, with the blocks, titles and line syntax these two modes
have for 235 and m-3-5 (sections 02-15, 02-16 and 02-22-C):

```bash
crystod-group --basis x y z --pg 5
```

```
* Point group *
5

* Input basis functions *
 x, y, z

* Closed basis-function space *
 dimension: 3
 basis: [x, y, z]

* Reducible characters *
  E: 3
  C5: tau
  C5^2: 1-tau

* Decomposition *
 1.0 [A] + 1.0 [E1]

* Irreducible representations for basis functions *
  A: [z]
  E1: [x, y]
```

```bash
crystod-group --generate-basis --pg 5m
```

```
* Point group *
5m

* Input basis functions: 1st order (linear) *
 x, y, z

* Closed basis-function space: 1st order (linear) *
 dimension: 3
 basis: [x, y, z]

* Reducible characters: 1st order (linear) *
  E: 3
  C5: tau
  C5^2: 1-tau
  sgv: 1

* Decomposition: 1st order (linear) *
 1.0 [A1] + 1.0 [E1]

* Irreducible representations for basis functions: 1st order (linear) *
  A1: [z]
  E1: [x, y]

* Input basis functions: 2nd order (quadratic) *
 x^2, y^2, z^2, xy, yz, xz

* Closed basis-function space: 2nd order (quadratic) *
 dimension: 6
 basis: [x^2, y^2, z^2, xy, yz, xz]

* Reducible characters: 2nd order (quadratic) *
  E: 6
  C5: 1
  C5^2: 1
  sgv: 2

* Decomposition: 2nd order (quadratic) *
 2.0 [A1] + 1.0 [E1] + 1.0 [E2]

* Irreducible representations for basis functions: 2nd order (quadratic) *
  A1: [x^2 + y^2, z^2]
  E1: [xz, yz]
  E2: [x^2 - y^2, xy]

* Input basis functions: 3rd order (cubic) *
 x^3, y^3, z^3, x^2 y, x^2 z, xy^2, y^2 z, xz^2, yz^2, xyz

* Closed basis-function space: 3rd order (cubic) *
 dimension: 10
 basis: [x^3, y^3, z^3, x^2 y, x^2 z, xy^2, y^2 z, xz^2, yz^2, xyz]

* Reducible characters: 3rd order (cubic) *
  E: 10
  C5: 0
  C5^2: 0
  sgv: 2

* Decomposition: 3rd order (cubic) *
 2.0 [A1] + 2.0 [E1] + 2.0 [E2]

* Irreducible representations for basis functions: 3rd order (cubic) *
  A1: [x^2 z + y^2 z, z^3]
  E1: [x^3 + xy^2, x^2 y + y^3, xz^2, yz^2]
  E2: [x^2 z - y^2 z, xyz, x^3 - 3 xy^2, 3 x^2 y - y^3]
```

How to read the output:

- **Blocks.** `* Point group *` echoes the symbol as typed (`--pg C5v` prints
  `C5v`), and `--show-irrep-table` adds the `* Character Table *` of `--table`
  after it. The reducible characters are exact, on the columns of the
  character table (`tau`, `1-tau`; `2tau-4` on S5 at the 3rd order of
  -10m2). `* Decomposition *` counts a pair row of 5, -5 and -10 once
  (` 1.0 [E1]`).
- **What a row lists.** A basis of the polynomials of the order that belong to
  the row, obtained with the projection operator of its character in exact
  arithmetic. The functions are the real polynomials
  (x^2 + y^2)^b z^c Re (x + iy)^k and (x^2 + y^2)^b z^c Im (x + iy)^k (theory
  section), each with coprime integer coefficients and a positive first term.
  No tau and no square root appears in a function, for any group and any
  order, and an order n has (n + 1)(n + 2)/2 functions in all.
- **Copies.** The copies of a row come with k ascending, then with the power of
  z ascending (the power of x^2 + y^2 descending): `A1: [x^2 z + y^2 z, z^3]`.
  A one-dimensional row lists its functions one after another.
- **Pairs.** A two-dimensional row (E1, E2, also with g/u or '/'') lists two
  functions per copy, which span a plane invariant under the group, the
  function even under y -> -y first: `E2: [x^2 z - y^2 z, xyz, x^3 - 3 xy^2,
  3 x^2 y - y^3]` is the copy [z(x^2 - y^2), xyz], then the copy
  [x(x^2 - 3y^2), y(3x^2 - y^2)]. In 5, -5 and -10, where E1 and E2 are each a
  pair of complex-conjugate one-dimensional irreps printed as one row
  (dropdown "The other six tables"), the plane holds both members: x + iy and
  x - iy belong to the two members of E1, and the row lists their real and
  imaginary parts, `E1: [x, y]`.
- **Setting.** The functions are those of the setting of the tables (dropdown
  "Symbols, aliases and the setting"): the fivefold axis along z, one C2'
  along x, one sgv containing x and z, sgh the xy plane. Up to the 4th order
  the polynomials of each row do not depend on how the C2' axes and the
  mirror planes are turned about z; from the 5th order on they do in 52, 5m,
  -5m and -10m2 (5, -5 and -10 have no C2' axis and no vertical mirror): in 5m
  the polynomial
  Re (x + iy)^5 = x^5 - 10 x^3 y^2 + 5 xy^4 is A1 and Im (x + iy)^5 is A2.
- **Orders.** `--order` takes 1 to 15 (default 1 2 3), as for 235 and m-3-5.
  Most rows appear at the 1st, 2nd or 3rd order; A2 of 5m, A1u of -5m and A2'
  of -10m2 first at the 5th, A2g of -5m and A1'' of -10m2 first at the 6th (the
  table of the theory section has every row). `--generate-basis --pg -10m2
  --order 15` prints 246 lines in well under a second on an Apple M3 Ultra.

The 5th order of 5m has the first A2 function:

```bash
crystod-group --generate-basis --pg 5m --order 5
```

```
...
* Decomposition: 5th order (quintic) *
 4.0 [A1] + 1.0 [A2] + 4.0 [E1] + 4.0 [E2]

* Irreducible representations for basis functions: 5th order (quintic) *
  A1: [x^4 z + 2 x^2 y^2 z + y^4 z, x^2 z^3 + y^2 z^3, z^5, x^5 - 10 x^3 y^2 + 5 xy^4]
  A2: [5 x^4 y - 10 x^2 y^3 + y^5]
  E1: [x^5 + 2 x^3 y^2 + xy^4,
       x^4 y + 2 x^2 y^3 + y^5,
       x^3 z^2 + xy^2 z^2,
       x^2 yz^2 + y^3 z^2,
       xz^4,
       yz^4,
       x^4 z - 6 x^2 y^2 z + y^4 z,
       x^3 yz - xy^3 z]
  E2: [x^4 z - y^4 z,
       x^3 yz + xy^3 z,
       x^2 z^3 - y^2 z^3,
       xyz^3,
       x^5 - 2 x^3 y^2 - 3 xy^4,
       3 x^4 y + 2 x^2 y^3 - y^5,
       x^3 z^2 - 3 xy^2 z^2,
       3 x^2 yz^2 - y^3 z^2]
```

An entry longer than 100 columns is written one function per line, as for 235
and m-3-5. A `* Decomposition *` line longer than 100 columns, which -10m2
has at the orders 13 to 15, continues before ` + ` on a line indented by
three columns (`--generate-basis --pg -10m2 --order 15`):

```
...
* Decomposition: 15th order (degree 15) *
 7.0 [A1'] + 7.0 [A2'] + 15.0 [E1'] + 14.0 [E2'] + 3.0 [A1''] + 11.0 [A2''] + 12.0 [E1'']
   + 13.0 [E2'']
...
```

`--basis` reads the input as for 235 and m-3-5: polynomials in x, y, z of
degree up to 15, also inhomogeneous, with rational, tau or sqrt(5)
coefficients, all handled exactly. The closed space is the span of the images
of the input under the group, and its functions are sorted into the rows by
the rule above (theory section). A single cubic monomial of 5m closes to a
space of dimension 4:

```bash
crystod-group --basis x^3 --pg 5m
```

```
...
* Input basis functions *
 x^3

* Closed basis-function space *
 dimension: 4
 basis: [x^3, x^2 y, xy^2, y^3]

* Reducible characters *
  E: 4
  C5: -1
  C5^2: -1
  sgv: 0

* Decomposition *
 1.0 [E1] + 1.0 [E2]

* Irreducible representations for basis functions *
  E1: [x^3 + xy^2, x^2 y + y^3]
  E2: [x^3 - 3 xy^2, 3 x^2 y - y^3]
```

With all the monomials of one order as input, `--basis` prints the functions
of `--generate-basis`. A typed coefficient with tau is exact:
`--basis tau*x^2+y^2 --pg 5m` gives `A1: [x^2 + y^2]` and
`E2: [x^2 - y^2, xy]`. When the input is not symmetric under y -> -y, the two
functions of a copy still span an invariant plane but need not be even and odd
under y -> -y: `--basis x+y*z --pg 5` gives `E1: [yz + x, xz - y]`.

The axial-vector components `Rx`, `Ry`, `Rz` are not taken for these groups
(exit status 1), and neither is a degree above 15:

```
ERROR: basis function "Rx" contains an axial component (Rx, Ry, Rz); the pentagonal point groups
  take polynomials in x, y, z only.
```

```
ERROR: basis function "x^16" has degree 16; the pentagonal point groups accept polynomials up to
  degree 15.
```

An order outside 1 to 15 stops `--generate-basis` with the usage lines and
`crystod-group: error: argument --order: 16 is out of range for the pentagonal point groups (1-15).`
(exit status 2); for `--order 0` the message reads
`argument --order: 0 is not a polynomial order (1-15 for the pentagonal point groups).`,
printed in two lines.
:::

:::{dropdown} Direct products and ligand-field levels (`--product`, `--ligand-field`)

`--product` and `--ligand-field` print the blocks, titles and line syntax
they print for 235 and m-3-5 (sections 02-01, 02-02, 02-17 and 02-22-D), with
exact characters. The product of E1 with itself in C5v, with its symmetric and
antisymmetric squares:

```bash
crystod-group --product E1 E1 --pg 5m --symmetric --antisymmetric
```

```
* Point group *
5m

* Direct product *
E1*E1

* Result *
 1(A1) + 1(A2) + 1(E2)

* Symmetric square *
[E1 x E1] = A1 + E2
dimension: 3 = 1 + 2

* Antisymmetric square *
{E1 x E1} = A2
dimension: 1 = 1
```

The f shell in D5h:

```bash
crystod-group --ligand-field f --pg -10m2
```

```
* Point group *
-10m2

* Orbital *
f

* Reducible representation of the f orbital in the -10m2 field *
1E: 7
2C5: -tau
2C5^2: tau-1
5C2': -1
1sgh: 1
2S5: tau-2
2S5^3: -1-tau
5sgv: 1

* Result *
1(E1') + 1(E2') + 1(A2'') + 1(E2'')
```

With `--spinor` the block `* Double-group Result *` of section 02-17 follows.
The d shell in C5h, where every row on both sides is a pair of
complex-conjugate irreps except A':

```bash
crystod-group --ligand-field d --pg -10 --spinor
```

```
* Point group *
-10

* Orbital *
d

* Reducible representation of the d orbital in the -10 field *
1E: 5
2C5: 0
2C5^2: 0
1sgh: 1
2S5: 2-2tau
2S5^3: 2tau

* Result *
1(A') + 1(E2') + 1(E1'')

* Double-group Result *
irrep x D(1/2) -> double-valued irreps
  A'   -> 1(E1/2)
  E2'  -> 1(E3/2) + 1(E5/2)
  E1'' -> 1(E1/2) + 1(E3/2)
total: 2(E1/2) + 2(E3/2) + 1(E5/2)
```

A J multiplet or a configuration in place of the shell (`--ligand-field
J=15/2 --pg 5m`, `--ligand-field f9 --pg -10m2`) gives its crystal-field
levels, which follow m_J modulo 5, the number of crystal-field parameters and
the allowed terms (`q = 0` and `q = 5c` of rank 6 in 5m; section 02-17,
dropdown "Crystal-field levels of a J multiplet"): J = 15/2 gives `3(E1/2) + 3(E3/2) + 2(E5/2)` in 5m, and 5m, -5m and 52 allow 1, 1 and
2 parameters of ranks 2, 4 and 6.

How to read the output:

- **Irreps.** `--product` takes the Mulliken names of the rows of
  `* Character Table *`, their Bethe notation as printed in its brackets
  (`--product GM3- GM3+ --pg -5m` is `E1u*E1g`, ` 1(A1u) + 1(A2u) + 1(E2u)`;
  a pair row of 5 is `GM2GM3`) and the bracket form `'E1 [GM3]'`, any number of
  factors (`--product E1 E1 E2 --pg 5` gives ` 2(A) + 1(E1) + 2(E2)`), and
  every alias of the group (`--product "E1'" "E1''" --pg D5h` gives
  ` 1(A1'') + 1(A2'') + 1(E2'')` under `D5h`). `--show-irrep-table` adds the
  `* Character Table *` of `--table` after `* Point group *`.
- **Pair rows.** In 5, -5 and -10 a row E1 or E2 is a pair of
  complex-conjugate one-dimensional irreps and counts once per pair, as E of
  point group 3 (`E*E = 2(A) + 1(E)`): `--product E1 E1 --pg 5` gives
  ` 2(A) + 1(E2)`, with `[E1 x E1] = A + E2` and `{E1 x E1} = A`. Of the four
  products of the two members, two are A and two form the pair E2.
- **Exact values.** The class lines of `--ligand-field` are the characters of
  the 2l+1 orbitals, `{size}{class}: {value}`, exact in Q(sqrt 5) (`tau`,
  `1-tau` for p on C5 and C5^2). On S5 and S5^3 of -10 and -10m2 they take
  values that the character table does not contain (`tau-2`, `-1-tau` for p
  and f; `2-2tau`, `2tau` for d), written in the same way, never as decimals.
  The multiplicities are computed exactly; one that is not a non-negative
  integer stops the run with an internal error, nothing is rounded.
- **Which irreps a shell gives.** The 2l+1 orbitals have m = -l, ..., l:
  m = +-1 and +-4 (mod 5) give E1, m = +-2 and +-3 give E2, m = 0 and +-5 give
  the one-dimensional rows (A1 or A2 by the sign under C2' or the mirror planes,
  sgv, sgd in -5m). The parity (-1)^l decides g or u, and (-1)^(l+m), the sign under sgh, decides ' or ''.
  So d (l = 2) gives A1 + E1 + E2 in 5m, A1g + E1g + E2g in -5m, and
  A1' + E2' + E1'' in -10m2, where m = +-1 is odd under sgh. The table of the
  shells s to i of the seven groups is in the theory section.
- **Squares.** `[x x x]` and `{x x x}` are built from chi(g)^2 and chi(g^2), as
  for the other groups (section 02-02); their dimensions are n(n+1)/2 and
  n(n-1)/2.
- **Double-valued rows.** The names are the rows of
  `* Double-group Character Table *` of `--table --pg PG --spinor` (dropdown
  "The double group"), names only, a pair row counted once. The s shell gives
  the row of the spin 1/2 alone: E1/2 in 5, 52, 5m, -10 and -10m2, E1/2g in -5
  and -5m. In -10 and -10m2 the parity of the shell enters the double-valued
  rows as well: E9/2 is E1/2 and E7/2 is E3/2 with the opposite sign on the
  improper columns, and the spin-orbit levels that an even shell puts on
  E1/2 and E3/2 an odd shell puts on E9/2 and E7/2:
  `--ligand-field p --pg -10m2 --spinor` gives `total: 1(E7/2) + 2(E9/2)`
  (theory section).

Any other irrep name gets the error of an unknown irrep with the names of the
group (exit status 1); so does one member of a pair row (`GM2` of 5), and so
does the name of a double-valued row (`E1/2`) in `--jahn-teller` and
`--multiplet` (`--product` takes it, section 02-31):

```
ERROR: "GM2" is not in irreps of 5.
Choose from: A, E1, E2
(or in Bethe notation: GM1, GM2GM3, GM4GM5)
```

A bracket form whose parts disagree gets
`ERROR: the two parts of "E1 [GM4]" name different irreps of 5m (E1 and GM4 = E2).`,
an unknown orbital `ERROR: orbital 'x' is not supported. Choose from: s, p, d, f, g, h, i`
(exit status 1), `--symmetric` with two different irreps the parser error
that it gets for every group (`--symmetric needs two identical irreps (e.g.
--product T2g T2g); got: E1 E2.`), and `--product ... --spinor` the
`--spinor` error of section 02-14 (both exit status 2). Each of these commands takes about 0.3 s on an Apple M3
Ultra, as the same commands for m-3-5 do.
:::

:::{dropdown} Jahn-Teller modes, decomposition and multiplets (`--jahn-teller`, `--decompose`, `--multiplet`)

The three modes print the blocks, titles and line syntax they print for the
32 groups and for 235 and m-3-5 (sections 02-02, 02-20, 02-18 and 02-22-D),
with exact characters. An E1 level of C5v and its Jahn-Teller active modes:

```bash
crystod-group --jahn-teller E1 --pg 5m
```

```
* Point group *
5m

* Jahn-Teller active modes *
[E1 x E1] = A1 + E2
JT-active: E2
  (linear vibronic coupling allowed by symmetry; the Jahn-Teller theorem)
```

Two levels give the symmetry-allowed pseudo-Jahn-Teller coupling modes, here
the two pi levels e1'' and e2'' of a planar pentagonal ring in D5h:

```bash
crystod-group --jahn-teller "E1''" "E2''" --pg -10m2
```

```
* Point group *
-10m2

* Pseudo-Jahn-Teller coupling *
E1'' x E2'' = E1' + E2'
symmetry-allowed coupling modes: E1' + E2'
  (necessary condition only: a mode Q can mix the two levels when Gamma_Q
   occurs in the product; whether the mixing destabilizes the high-symmetry
   structure depends on the energy gap and the coupling strength, which
   symmetry does not give)
```

`--decompose` takes one exact character per class, in the order of the
columns of `--table` (E, C5, C5^2, C2', sgh, S5, S5^3, sgv for -10m2). The
characters of the p shell in D5h, with the values `tau-2` and `-1-tau` that
the table does not contain:

```bash
crystod-group --decompose --pg -10m2 --characters 3 tau 1-tau -1 1 tau-2 -1-tau 1
```

```
* Point group *
-10m2

* Reducible representation *
1E: 3
2C5: tau
2C5^2: 1-tau
5C2': -1
1sgh: 1
2S5: tau-2
2S5^3: -1-tau
5sgv: 1

* Result *
1(E1') + 1(A2'')
```

`--multiplet` gives the terms of a configuration over the rows of the table.
Two electrons in the degenerate pi level e1'' of D5h, the configuration of
the cyclopentadienyl cation C5H5+:

```bash
crystod-group --multiplet "E1''^2" --pg -10m2
```

```
* Point group *
-10m2

* Configuration *
(E1'')^2

* Term Symbols *
(E1'')^2 = ^3A2' + ^1A1' + ^1E2'
check: 6 states = C(4,2) = 6

* Ground-state Term Symbol (Hund's rules) *
^3A2'
(exact Coulomb multiplet energies in Racah/Slater parameters: add --orbital s|p|d|f of the parent shell)
```

With `--orbital s|p|d|f` the parent shell is split first and the Coulomb
energies of the terms follow in Racah or Slater-Condon parameters, as for the
other groups. In C5v the d shell gives A1 + E1 + E2, with E1 = (dxz, dyz):

```bash
crystod-group --multiplet E1^2 --pg 5m --orbital d
```

```
* Point group *
5m

* Ligand-field splitting of the d orbital *
1(A1) + 1(E1) + 1(E2)

* Configuration *
(E1)^2

* Term Symbols *
(E1)^2 = ^3A2 + ^1A1 + ^1E2
check: 6 states = C(4,2) = 6

* Multiplet Energies (Racah parameters A, B, C; Coulomb part only) *
^3A2: A - 5B
^1A1: A + 7B + 4C
^1E2: A + B + 2C
(the one-electron / crystal-field part is an additive constant within the configuration)

* Ground-state Term Symbol (within this configuration) *
^3A2   (lowest for any B > 0, C > 0)
```

How to read the output:

- **Jahn-Teller modes.** `[E1 x E1]` is the symmetric square of section 02-02
  (`--product E1 E1 --pg 5m --symmetric` prints the same line), and
  `JT-active:` is it without the totally symmetric row (once). A
  one-dimensional level has no active mode
  (`--jahn-teller A2 --pg 5m` gives `JT-active: none (a nondegenerate level
  has no Jahn-Teller effect)`). The E2 level of 5m has `[E2 x E2] = A1 + E1`,
  `JT-active: E1`; in -5m, `[E1u x E1u] = A1g + E2g` and
  `[E2u x E2u] = A1g + E1g`.
- **Pair rows.** In 5, -5 and -10 a row E1 or E2 is a pair of
  complex-conjugate one-dimensional irreps (dropdown "The other six tables")
  and counts as one twofold degenerate level, as E of point group 3:
  `--jahn-teller E1 --pg 5` gives `[E1 x E1] = A + E2` and `JT-active: E2`,
  and `--jahn-teller E1 E1 --pg 5` the three lines of two equal levels,
  `E1 x E1 = 2A + E2`, `[E1 x E1] - A = E2` and the coupling modes `E2`.
- **Irreps as input.** `--jahn-teller` takes what `--product` takes: the
  Mulliken names, the Bethe notation (`--jahn-teller GM3- --pg -5m` is
  `--jahn-teller E1u --pg -5m`; a pair row of 5 is `GM2GM3`) and the bracket
  form (`'E1 [GM3]'`), and the aliases of the group (`--pg D5h`). The shells
  of `--multiplet` are written `E1^2`, `E12` or `"E1''^2"` (quoted, because of
  the primes), or in Bethe notation `GM3^2`, `(GM3)^2`, `GM32` and, for a pair
  row of 5, `GM2GM3^2`. A wrong name gets the error of an unknown irrep with
  the names of the group, as in the dropdown "Direct products and ligand-field
  levels" (`--multiplet` with its own first line,
  `ERROR: 'Ex' is not an irrep of this point group.`).
- **Exact values.** The class lines of `--decompose` echo the characters in
  the form P + Q tau (`tau`, `1-tau`, `tau-2`), and the grammar of
  `--characters` and of the interactive input is that of 235 and m-3-5
  (section 02-22-D): integers, fractions, `tau`, `2tau`, `tau/2`, `1/tau`,
  and decimals within 0.001 of a value P + Q tau, which the run names
  (`--characters 3 1.618 -0.618 1 --pg 5m` prints
  `(decimals read as the nearest P + Q tau, difference below 0.001): 1.618 -> tau, -0.618 -> 1-tau`).
  The multiplicities are computed exactly; a pair row counts once per pair
  (`--decompose --pg 5 --characters 2 tau-1 -tau` gives `1(E1)`).
- **Terms.** The terms of one shell come from the exterior powers of its row
  and the spin from the difference of two M_S sectors (theory section); a
  two-dimensional row, a pair row included, is a shell of two orbitals that
  holds 1 to 4 electrons. The `check:` line counts the states, C(4,2) = 6 for
  two electrons in E1; two shells couple as for the other groups:
  `--multiplet E1^1 E2^1 --pg 5m` gives
  `(E1)^1 (E2)^1 = ^3E1 + ^3E2 + ^1E1 + ^1E2` and
  `check: 16 states = C(4,1) x C(4,1) = 16`, and its Hund line,
  `candidates: ^3E1, ^3E2  (2S+1 and orbital-dimension tie)`, is the tie line
  of the 32 groups.
- **Energies.** The energies above are those of pi^2 in an axial field, the
  ^3Sigma-, ^1Sigma+ and ^1Delta of a linear molecule:
  `--multiplet E2^2 --pg 5m --orbital d` (delta^2) gives `^3A2: A + 4B`,
  `^1A1: A + 4B + 4C` and `^1E1: A + 4B + 2C`, and
  `--multiplet E1^2 --pg 5m --orbital p` gives `^3A2: F0 - 5F2`,
  `^1A1: F0 + 7F2` and `^1E2: F0 + F2`. The f shell of 5m is
  A1 + E1 + 2E2, and a shell whose row occurs twice in the parent orbital has
  no energies (the terms are printed, then exit status 1):
  `--multiplet E2^2 --pg 5m --orbital f` ends with
  `ERROR: the E2 subspace of the l=3 shell has multiplicity 2 in this point group; the shell orbitals are not defined by symmetry alone, so multiplet energies are unavailable here.`
  (printed in two lines).
- **Viewer.** `--visualize` (with `--orbital`) writes the term-state viewer
  `Multiplet_<pg>_<config>.html` (`Multiplet_-10m2_E1pp2.html` for
  `--multiplet "E1''^2" --pg -10m2 --orbital d --visualize`, and
  `Multiplet_-10m2_E1p2.html` for `"E1'^2"` with `--orbital p`: a prime is
  written `p`; `--pg 5/m` gives `Multiplet_-10_E1p2.html`, since `5m` is
  C5v), and `-o` names it, as for the other groups. Without `--orbital` the run stops with
  `ERROR: --visualize needs --orbital (s/p/d/f) to identify the real orbitals of each shell`
  and an example for the group (`(e.g. --orbital d for E2'/E1'').` for -10m2).

Characters that are not those of a representation are refused with the
message of 235 and m-3-5, the multiplicities in exact form; the blocks read
so far are printed first (on stdout), the `ERROR` on stderr (exit status 1):

```bash
crystod-group --decompose --pg 5m --characters 2 0 1 1
```

```
* Point group *
5m

* Reducible representation *
1E: 2
2C5: 0
2C5^2: 1
5sgv: 1
ERROR: the characters 2 0 1 1 are not those of a representation of 5m (classes 1E, 2C5, 2C5^2,
  5sgv):
the reduction formula gives non-integer multiplicities A1 9/10, A2 -1/10, E1 (2-tau)/5, E2
  (1+tau)/5; the nearest integer combination 1(A1) + 1(E2) has the characters 3 1-tau tau 1, not 2 0
  1 1.
Check the values and their class order (crystod-group --table --pg 5m).
```

A wrong number of characters, an interactive input that ends early
(`ERROR: the input ended after 0 of 4 characters (classes 1E, 2C5, 2C5^2, 5sgv).`),
a shell with too many electrons
(`ERROR: shell E1 (dimension 2) holds 1 to 4 electrons; got 5.`) and an
occupied shell that the parent orbital does not contain
(`--multiplet E2^2 --pg 5m --orbital p`:
`ERROR: E2 does not occur in the p-orbital splitting (A1 + E1).`) are refused
as for the other groups (exit status 1). The commands take about as long as
the same commands for m-3-5: well under a second on an Apple M3 Ultra, and
about 1 s with `--orbital d`.
:::

:::{dropdown} Correlation to the subgroups (`--correlate`)

`--correlate --pg G --subgroup H` restricts every irrep of a pentagonal point
group G to the subgroup type H and prints the blocks of section 02-09: one column
for each inequivalent orientation of H, the number of conjugate subgroups of
each, and the note. The subgroups are found from the elements of G, not from
a stored list. D5h has two kinds of mirror planes, sgh and the five sgv, so
`m` has two orientations:

```bash
crystod-group --correlate --pg -10m2 --subgroup m
```

```
* Point group *
-10m2 (order 20)

* Subgroup *
m (order 2, index 10): 2 inequivalent orientations
  m (m_z): 1 conjugate subgroup
  m (m_y): 5 conjugate subgroups

* Correlation table *
irrep  m (m_z)  m (m_y)
A1'    A'       A'
A2'    A'       A''
E1'    2 A'     A' + A''
E2'    2 A'     A' + A''
A1''   A''      A''
A2''   A''      A'
E1''   2 A''    A' + A''
E2''   2 A''    A' + A''

note: x, y, z are the Cartesian axes of the table of -10m2 (the fivefold axis
      along z); 2_d is the twofold rotation about d, m_d the mirror normal to
      d; the symbols of H are those of phonopy's table of H.
```

A subgroup mm2 of D5h is a C2' axis with the two mirror planes that contain
it, sgh and one sgv; the class list names them, as for `-6m2 -> mm2` of
section 02-09:

```bash
crystod-group --correlate --pg -10m2 --subgroup mm2
```

```
* Point group *
-10m2 (order 20)

* Subgroup *
mm2 (order 4, index 5): 1 inequivalent orientation
  mm2 (2 || x): 5 conjugate subgroups; sgvxz = m_z; sgvyz = m_y

* Correlation table *
irrep  mm2 (2 || x)
A1'    A1
A2'    B1
E1'    A1 + B1
E2'    A1 + B1
A1''   A2
A2''   B2
E1''   A2 + B2
E2''   A2 + B2

note: x, y, z are the Cartesian axes of the table of -10m2 (the fivefold axis
      along z); 2_d is the twofold rotation about d, m_d the mirror normal to
      d; the symbols of H are those of phonopy's table of H with its classes
      as listed under * Subgroup * (B1/B2/B3 follow them).
```

From I_h to a pentagonal subgroup the table has one column, as for the
crystallographic subgroups of section 02-22-E:

```bash
crystod-group --correlate --pg m-3-5 --subgroup -5m
```

```
* Point group *
m-3-5 (order 120)

* Subgroup *
-5m (order 20, index 6): 1 inequivalent orientation
  -5m: 6 conjugate subgroups

* Correlation table *
irrep  -5m
Ag     A1g
T1g    A2g + E1g
T2g    A2g + E2g
Gg     E1g + E2g
Hg     A1g + E1g + E2g
Au     A1u
T1u    A2u + E1u
T2u    A2u + E2u
Gu     E1u + E2u
Hu     A1u + E1u + E2u

note: every operation type of m-3-5 forms a single class, so the correlation
      is the same for all conjugate subgroups of H (one column); the symbols
      of H are those of the table of -5m (crystod-group --table --pg -5m).
```

How to read the output:

- **Orientations.** The directions are the Cartesian axes of the setting of
  the tables (dropdown "Symbols, aliases and the setting"): the fivefold axis
  along z, one C2' along x, one sgv of 5m and -10m2 containing x and z (its
  normal is y), one sgd of -5m with the normal x, sgh the xy plane. `2_d` is
  the twofold rotation about d and `m_d` the mirror normal to d, as for the 32
  groups. A pentagonal subgroup is named by its axis, `5m (5 || z)`,
  `-5 (-5 || z)`, `-10 (-10 || z)`, without a class list: its classes are
  fixed.
- **Rows.** For a crystallographic H the symbols are those of phonopy's table
  of H, as in section 02-09; for a pentagonal H they are the rows of
  `--table --pg H`, a pair row of 5, -5 and -10 once per pair. A
  multiplicity is written `2 A'`, as for every `--correlate`.
- **Subgroup types and conjugates.** Each type has one orientation, except m
  in -10m2 (above). The numbers of conjugate subgroups, as `* Subgroup *`
  prints them:

| G | subgroup types (number of conjugate subgroups) |
|---|---|
| `5` | `1` (1), `5` (1) |
| `-5` | `1` (1), `-1` (1), `5` (1), `-5` (1) |
| `52` | `1` (1), `2` (5), `5` (1), `52` (1) |
| `5m` | `1` (1), `m` (5), `5` (1), `5m` (1) |
| `-5m` | `1` (1), `-1` (1), `2` (5), `m` (5), `2/m` (5), `5` (1), `-5` (1), `52` (1), `5m` (1), `-5m` (1) |
| `-10` | `1` (1), `m` (1), `5` (1), `-10` (1) |
| `-10m2` | `1` (1), `2` (5), `m` (1 + 5), `mm2` (5), `5` (1), `52` (1), `5m` (1), `-10` (1), `-10m2` (1) |
| `235` | the crystallographic types of section 02-22-E, `5` (6), `52` (6), `235` (1) |
| `m-3-5` | the crystallographic types of section 02-22-E, `5` (6), `-5` (6), `52` (6), `5m` (6), `-5m` (6), `235` (1), `m-3-5` (1) |

The tables of -10m2 to 5m, 52 and -10 and of m-3-5 to 5m are in the theory
section; -5m to 5m reads `A1g A1`, `A2g A2`, `E1g E1`, `E2g E2`, `A1u A2`,
`A2u A1`, `E1u E1`, `E2u E2`. The symbols are those of G and H as typed:
`--correlate --pg D5h --subgroup C5v` prints `D5h (order 20)` and the column
`C5v (5 || z)`, and the note names the canonical tables (`of the table of
-10m2`, `the table of 5m`).

A type that is not a subgroup of G is refused with the list of its subgroup
types (exit status 1):

```
ERROR: 4 is not a subgroup of -5m (its subgroup types: 1, -1, 2, m, 2/m, 5, -5, 52, 5m, -5m).
```

`--pg m-3-5 --subgroup -10m2` and `--pg 235 --subgroup -5m` get the same
sentence with the types of m-3-5 and of 235 (section 02-22-E). These
commands take well under a second on an Apple M3 Ultra.
:::

:::{dropdown} Bethe notation

The labels in the brackets follow one rule, a convention of CrystOD (ISO-IR
has no table of these groups, as for 235 and m-3-5):

- the rows are numbered GM1, GM2, ... in printed order;
- a pair of complex-conjugate irreps takes two consecutive numbers in one
  label: `GM2GM3` for a single-valued row, `-GM7/-GM8` for a double-valued
  one, as for the 32 groups (section 02-14);
- the double-valued rows continue the numbers after the single-valued ones,
  with the leading `-` of CrystOD's double-valued labels;
- `+` and `-` appear only in -5 and -5m, the groups with the inversion: a g row
  and its u row share the number (`E1g [GM3+]`, `E1u [GM3-]` in -5m).

| point group | single-valued rows | double-valued rows |
|---|---|---|
| `5` | A GM1, E1 GM2GM3, E2 GM4GM5 | A5/2 -GM6, E1/2 -GM7/-GM8, E3/2 -GM9/-GM10 |
| `-5` | Ag GM1+, E1g GM2+GM3+, E2g GM4+GM5+ (u: -) | A5/2g -GM6+, E1/2g -GM7+/-GM8+, E3/2g -GM9+/-GM10+ (u: -) |
| `52`, `5m` | A1 GM1, A2 GM2, E1 GM3, E2 GM4 | E1/2 -GM5, E3/2 -GM6, E5/2 -GM7/-GM8 |
| `-5m` | A1g GM1+, A2g GM2+, E1g GM3+, E2g GM4+ (u: -) | E1/2g -GM5+, E3/2g -GM6+, E5/2g -GM7+/-GM8+ (u: -) |
| `-10` | A' GM1, E1' GM2GM3, E2' GM4GM5, A'' GM6, E1'' GM7GM8, E2'' GM9GM10 | E1/2 -GM11/-GM12, E3/2 -GM13/-GM14, E5/2 -GM15/-GM16, E7/2 -GM17/-GM18, E9/2 -GM19/-GM20 |
| `-10m2` | A1' GM1, A2' GM2, E1' GM3, E2' GM4, A1'' GM5, A2'' GM6, E1'' GM7, E2'' GM8 | E1/2 -GM9, E3/2 -GM10, E5/2 -GM11, E7/2 -GM12, E9/2 -GM13 |

The labels are printed in the character tables and returned by the Python
API, and `--product`, `--jahn-teller` and `--multiplet` read the
single-valued ones as irrep input, as they read the Mulliken names (dropdowns
"Direct products and ligand-field levels" and "Jahn-Teller modes,
decomposition and multiplets"). A
pair label is read as a whole: `GM2GM3` of 5 is E1, and `GM2` alone is not an
irrep of 5.
:::

:::{dropdown} What is not available

Every point-group mode serves the pentagonal point groups: `--table` (with or
without `--spinor`), `--basis`, `--generate-basis`, `--product`,
`--ligand-field` (with or without `--spinor`), `--jahn-teller`, `--decompose`,
`--multiplet`, `--correlate`, and, since the tensors and cosets of
[section 02-24](#02-24-tensors-and-cosets-of-the-point-groups-with-a-fivefold-axis---tensor---coset),
`--tensor` and `--coset`, which printed `ERROR: --tensor is not yet supported for
the pentagonal point groups.` and the list of the available modes before:

```bash
crystod-group --tensor dielectric --pg 5m | sed -n '/Independent components/,$p'
```

```
* Independent components *
  2: eps11, eps33

* Matrix form *
eps  1      2      3
1    eps11  0      0
2    0      eps11  0
3    0      0      eps33

* Relations *
  eps22 = eps11
  every other component is zero
```

A pentagonal `--subgroup` of a crystallographic point group (`--correlate`,
`--coset`) is not a subgroup of it:

```bash
crystod-group --correlate --pg m-3m --subgroup 5m
```

```
ERROR: 5m is not a subgroup of m-3m: it is a pentagonal point group (a fivefold axis),
  which no crystallographic point group contains.
```

5, -5, 52, 5m and -5m are subgroups of m-3-5 (5 and 52 of 235), and
`--correlate` restricts the irreps of I and I_h to them (dropdown
"Correlation to the subgroups"); -10 and -10m2 (and their aliases, `D5h`)
are not subgroups of m-3-5 and get the message of a type that is not a
subgroup (section 02-22-E).
`--spinor` with a mode other than `--table --point-group`, `--ligand-field`,
`--correlate` and `--correlate-kpath` keeps its refusal (exit status 2,
section 02-14), so `--product ... --spinor`, `--jahn-teller ... --spinor` and
the other point-group modes with `--spinor` are refused for these groups as
for all the others; `--correlate --pg -10m2 --subgroup 5m --spinor` adds the
double-valued rows ([section 02-33](#02-33-compatibility-relations-of-double-valued-irreps---correlate---correlate-kpath---spinor)). The generalized elasticity of `--tensor phason-elastic`
and `--tensor phonon-phason` serves the seven groups as point groups of a
quasicrystal with a quasiperiodic plane ([section 02-36](#02-36-generalized-elasticity-of-the-quasicrystals-with-a-quasiperiodic-plane---tensor-phason-elastic-phonon-phason)).

Not available either: the axial-vector components `Rx`, `Ry`, `Rz` in
`--basis`, spinor basis functions, `--tensor` with `-c POSCAR` or `--sg` (a
crystal structure has no fivefold point group), and the MCP server, whose
tools serve the 32 crystallographic point groups. `crystod-mol` analyzes a
molecule with one fivefold axis
with these tables (`D5h (Hermann-Mauguin: -10m2)` for a planar regular
pentagon): SALCs, `--axial` and the MO diagrams
([crystod-mol section 07-04](crystod-mol.md#07-04-molecules-and-clusters-with-a-fivefold-axis)).

**Python API.** `get_character_table`, `double_group_table`,
`double_group_table_text`, `icosahedral_irreps` (the names of the irreps
with their Bethe notation; the name of the function is historical),
`icosahedral_generate_basis_text` and `icosahedral_degree_decomposition` take
the seven symbols and their aliases, and so do the functions behind
`--product`, `--ligand-field`, `--jahn-teller`, `--decompose`, `--multiplet`,
`--correlate`, `--tensor` and `--coset`: `decompose`, `decompose_representation`,
`direct_product_character`, `symmetric_square`, `antisymmetric_square`,
`get_orbital_characters`, `icosahedral_shell_decomposition`,
`double_group_product`, `jahn_teller_modes`, `parse_config`, `shell_terms`,
`couple_shells`, `hund_candidates`, `compute_term_energies`,
`correlation_table`, `format_correlation_table`, `tensor_form`, `raman_forms`
and `point_group_cosets` (dropdown "From Python").
Every other function of `crystod.group` that takes a point group raises
`ValueError` naming itself
(`icosahedral_classes is not yet supported for the pentagonal point groups.`):
the seven functions `format_irrep_table`, `icosahedral_partner_sets`, whose
sets are those of the harmonics of I and I_h, `icosahedral_classes`,
`icosahedral_character_table`, `icosahedral_table_text`, and the element and
matrix functions `icosahedral_elements` and `icosahedral_irrep_matrices`.
:::

:::{dropdown} Comparison with Dresselhaus, Tables A.22-A.26

M. S. Dresselhaus, G. Dresselhaus and A. Jorio, *Group Theory: Application to
the Physics of Condensed Matter* (Springer, 2008), Appendix A, has the
character tables of C5, C5v, D5, D5d and D5h (Tables A.22 to A.26). Tables
A.1 to A.34 of the appendix have no table of -5 (S10) or -10 (C5h) and no
double-group table, so these and the `--spinor` tables were not compared with
the book. Every character of Tables A.22 to
A.26 agrees with the table of CrystOD once the columns are matched by class.
The differences are of naming and layout:

| book | CrystOD |
|---|---|
| A.22 (C5): five columns E, C5, C5^2, C5^3, C5^4 and complex rows in omega = exp(2 pi i/5); the two pairs are named E' and E'' | the classes C5 = {C5, C5^4} and C5^2 = {C5^2, C5^3}; each pair is one row with the sum of its two characters, named E1 (the pair of (x, y)) and E2 |
| A.23, A.24 (C5v, D5): the entries 2 cos(alpha), 2 cos(2 alpha), 2 cos(4 alpha) with alpha = 72 deg (A.25 and A.26 write tau - 1 and -tau) | `tau-1`, `-tau`, `tau-1` |
| A.25 (D5d): the column of i C5 is headed 2S10^-1, and the columns of i, i C5, i C5^2 are in this order | that class is S10^3, as in the book's own Table A.28 (12S10^3); CrystOD prints S10 before S10^3, so the two columns appear in the other order |
| A.26 (D5h): the symbol written 10-bar 2 m; the classes E, 2C5, 2C5^2, 5C2', sigma_h, 2S5, 2S5^3, 5sigma_v | `-10m2`, with `-102m` accepted as an alias; the same classes in the same order |
| the note under A.22: C5h = C5 x sigma_h = S10 (10-bar) | C5h is `-10`; S10 = C5i, the group C5 x {E, i}, is `-5` |
| the captions of A.22 to A.26 call the groups icosahedral | 5, -5, 52, 5m and -5m are subgroups of m-3-5 (six conjugate copies each, one for each fivefold axis); -10 and -10m2 are not |
| A.27 and A.28 (I, I_h): F1, F2 | T1, T2 (Mulliken) |

**Basis functions.** Beside the characters, Tables A.22 to A.26 list basis
functions: polynomials up to degree 2 (A.22 C5, A.24 D5, A.25 D5d) or 3 (A.23
C5v, A.26 D5h), and the rotations Rx, Ry, Rz. Each of the 65 polynomials of
these columns (a pair such as (x^2 - y^2, xy) counted as two) lies in the span
of the functions that `--generate-basis --pg PG --order 1 2 3` prints for the
same row at its degree (an exact check with sympy, the book's E' and E'' of
C5 taken as E1 and E2); none lies in another row. They are listed
differently:

| book | CrystOD |
|---|---|
| a selection: no cubic functions in A.22, A.24 and A.25 | every function of every order; at the 3rd order of C5v and D5h the book's functions span the same copies as the program's, e.g. z^3, z(x^2 + y^2) for A1 of A.23 and `A1: [x^2 z + y^2 z, z^3]` of `--pg 5m` |
| factored forms: z(x^2 + y^2), (x^2 + y^2)(x, y), z(x^2 - y^2, xy) | expanded: `x^2 z + y^2 z`, `[x^3 + xy^2, x^2 y + y^3]`, `[x^2 z - y^2 z, xyz]` |
| A.25 (D5d): complex functions z(x + iy, x - iy), [(x + iy)^2, (x - iy)^2], (x + iy, x - iy) | their real and imaginary parts, `E1g: [xz, yz]`, `E2g: [x^2 - y^2, xy]`, `E1u: [x, y]`: the same planes |
| the two functions of a pair in either order: [x(x^2 - 3y^2), y(3x^2 - y^2)] in A.23, [y(3x^2 - y^2), x(x^2 - 3y^2)] in A.26; [xyz, z(x^2 - y^2)] in A.26 | always the function even under y -> -y first: `[x^3 - 3 xy^2, 3 x^2 y - y^3]`, `[x^2 z - y^2 z, xyz]` |
| several entries in one cell, in no fixed order: (x, y), (xz^2, yz^2), [x(x^2 + y^2), y(x^2 + y^2)] for E1' of A.26 | the copies of an order by the rule of the dropdown "Basis functions": `E1': [x^3 + xy^2, x^2 y + y^3, xz^2, yz^2]` |
| Rz (A of C5, A2 of C5v and D5, A2g of D5d, A2' of D5h) and (Rx, Ry) (E' of C5, E1 of C5v and D5, E1'' of D5h; A.25 lists none) | not compared: these are components of an axial vector, not polynomials, and `--basis` does not take `Rx`, `Ry`, `Rz` for these groups |

No polynomial entry of the book depends on the setting: up to the 4th order
the polynomials of each row are the same for every orientation of the C2'
axes and mirror planes about z (dropdown "Basis functions"), so the
comparison holds whichever axis the book takes for C2'.
:::

:::{dropdown} From Python (`crystod.group`)

**Python API.** `get_character_table(pg)` returns the dictionary that 235 and
m-3-5 return, with `"family": "pentagonal"` and the characters as floats;
`icosahedral_irreps(pg)` gives the names with their Bethe notation and
dimensions; `double_group_table(pg, exact=True)` the columns of the double
group and the double-valued rows as the printed texts (`exact=False`:
floats); `double_group_table_text(pg)` the printed text of `--table --spinor`
from the leading blank line to the last row ([Python API](python-api.md)).
`icosahedral_generate_basis_text(pg, orders, show_irrep_table=False)` returns
the text of `--generate-basis`, and
`icosahedral_degree_decomposition(pg, n)` the rows of the polynomials of
degree n resolved by the degree l of the harmonics, as
`[(l, row, multiplicity), ...]` with l descending (a pair row counts once);
the two functions keep the names they have for 235 and m-3-5. The functions
behind `--product` and `--ligand-field` return what they return for 235 and
m-3-5, computed exactly: `direct_product_character(ct, pg, irreps)` the
characters of a product as floats, `decompose_representation(ct, chi)` and
`decompose(characters, ct)` the multiplicities of every row as integers
(characters that are not those of a representation raise `ValueError`;
floats are matched to the exact values P + Q tau),
`symmetric_square(ct, pg, irrep)` and `antisymmetric_square(ct, pg, irrep)`
the two squares, `get_orbital_characters(orbital, ct)` the class lines of
`--ligand-field` (an int where the value is an integer, a float otherwise),
`icosahedral_shell_decomposition(pg, l)` the nonzero rows of the l shell, and
`double_group_product(pg, irrep)` one line of `* Double-group Result *`. The
irreps are Mulliken names or Bethe notation. The functions behind
`--jahn-teller`, `--multiplet` and `--correlate` return what they return for
235 and m-3-5: `jahn_teller_modes(pg, irrep[, irrep2])` the `JahnTellerModes`
record (`product`, `active`, `first_order`, ...);
`shell_terms(classes, irrep, n)`, `couple_shells`, `parse_config` and
`hund_candidates` the terms as `(S, irrep, count)` tuples, with `classes` a
`crystod.multiplet._GroupClasses` built from the table of
`get_character_table`, as for every other group;
`compute_term_energies(ct, l, shells, terms)` the Coulomb energies of
`--orbital`; `correlation_table(pg, subgroup)` the `CorrelationTable` of
`--correlate` (one column per inequivalent orientation, with the
rotation matrices of the representative in the axes of the table of G) and
`format_correlation_table(table)` its text.

```python
>>> from crystod import group
>>> ct = group.get_character_table("-5m")
>>> ct["family"], ct["schoenflies"]
('pentagonal', 'D5d')
>>> ct["class_sizes"]
{'E': 1, 'C5': 2, 'C5^2': 2, "C2'": 5, 'i': 1, 'S10': 2, 'S10^3': 2, 'sgd': 5}
>>> group.icosahedral_irreps("5")
[('A', 'GM1', 1), ('E1', 'GM2GM3', 2), ('E2', 'GM4GM5', 2)]
>>> group.icosahedral_irreps("D5h")[4:]
[("A1''", 'GM5', 1), ("A2''", 'GM6', 1), ("E1''", 'GM7', 2), ("E2''", 'GM8', 2)]
>>> group.icosahedral_degree_decomposition("5m", 2)
[(2, 'A1', 1), (2, 'E1', 1), (2, 'E2', 1), (0, 'A1', 1)]
>>> text = group.icosahedral_generate_basis_text("5m", [2])
>>> print("\n".join(text.splitlines()[-3:]))
  A1: [x^2 + y^2, z^2]
  E1: [xz, yz]
  E2: [x^2 - y^2, xy]
>>> try:
...     group.icosahedral_generate_basis_text("5m", [16])
... except ValueError as error:
...     print(f"ValueError: {error}")
...
ValueError: --order 16 is out of range for the pentagonal point groups (1-15).
>>> table = group.double_group_table("-10m2")
>>> table["classes"][7:]
[('sgh', 2), ('S5', 2), ('-S5', 2), ('S5^3', 2), ('-S5^3', 2), ('sgv', 10)]
>>> table["characters"]["E1/2"][7:]
('0', 'sqrt(3-tau)', '-sqrt(3-tau)', 'sqrt(2+tau)', '-sqrt(2+tau)', '0')
>>> group.double_group_table("-10m2", exact=False)["characters"]["E1/2"][8:12]
(1.1755705045849463, -1.1755705045849463, 1.902113032590307, -1.902113032590307)
>>> print(group.double_group_table_text("52"))
<BLANKLINE>
* Point group *
52
<BLANKLINE>
* Character Table *
irrep      E(1)  C5(2)  C5^2(2)  C2'(5)
 A1 [GM1]     1      1        1       1
 A2 [GM2]     1      1        1      -1
 E1 [GM3]     2  tau-1     -tau       0
 E2 [GM4]     2   -tau    tau-1       0
<BLANKLINE>
* Double-group Character Table *
irrep              E(1)  -E(1)  C5(2)  -C5(2)  C5^2(2)  -C5^2(2)  C2'(10)
 E1/2 [-GM5]          2     -2    tau    -tau    tau-1     1-tau        0
 E3/2 [-GM6]          2     -2  1-tau   tau-1     -tau       tau        0
 E5/2 [-GM7/-GM8]     2     -2     -2       2        2        -2        0
>>> ct = group.get_character_table("5m")
>>> group.decompose_representation(ct, group.direct_product_character(ct, "5m", ["E1", "E2"]))
{'A1': 0, 'A2': 0, 'E1': 1, 'E2': 1}
>>> group.symmetric_square(ct, "5m", "E1")
{'A1': 1, 'A2': 0, 'E1': 0, 'E2': 1}
>>> group.antisymmetric_square(ct, "5m", "GM3")
{'A1': 0, 'A2': 1, 'E1': 0, 'E2': 0}
>>> chi = group.get_orbital_characters("p", ct)
>>> chi
{'E': 3, 'C5': 1.618033988749895, 'C5^2': -0.6180339887498949, 'sgv': 1}
>>> group.decompose(list(chi.values()), ct)
{'A1': 1, 'A2': 0, 'E1': 1, 'E2': 0}
>>> group.icosahedral_shell_decomposition("-10m2", 3)
{"E1'": 1, "E2'": 1, "A2''": 1, "E2''": 1}
>>> group.double_group_product("D5h", "A2''")
{'E9/2': 1}
>>> try:
...     group.decompose([3, 1, 1, 1], ct)
... except ValueError as error:
...     print(f"ValueError: {error}")
...
ValueError: the characters 3 1 1 1 are not those of a representation of 5m (classes E, C5, C5^2, sgv): the reduction formula gives non-integer multiplicities A1 6/5, A2 1/5, E1 2/5, E2 2/5; the nearest integer combination 1(A1) has the characters 1 1 1 1, not 3 1 1 1.
>>> group.jahn_teller_modes("-5m", "E1g").active
{'E2g': 1}
>>> group.jahn_teller_modes("5", "E1", "E1").first_order
{'E2': 1}
>>> from crystod.multiplet import _GroupClasses
>>> classes = _GroupClasses(group.get_character_table("5m"))
>>> terms = group.shell_terms(classes, "E1", 2)
>>> terms
[(Fraction(1, 1), 'A2', 1), (Fraction(0, 1), 'A1', 1), (Fraction(0, 1), 'E2', 1)]
>>> group.hund_candidates(classes, terms)
[(Fraction(1, 1), 'A2', 1)]
>>> group.parse_config(["GM3^2"], classes)
[('E1', 2)]
>>> table = group.correlation_table("-10m2", "m")
>>> [label for label, rotations in table.orientations], table.conjugates
(['m (m_z)', 'm (m_y)'], [1, 5])
>>> table.rows["E1''"]
[[("A''", 2)], [("A'", 1), ("A''", 1)]]
>>> group.correlation_table("m-3-5", "-5m").rows["Hg"]
[[('A1g', 1), ('E1g', 1), ('E2g', 1)]]
>>> group.tensor_form("5m", "dielectric").independent
('eps11', 'eps33')
>>> group.point_group_cosets("-10m2", "mm2").index
5
```
:::


## 02-24. Tensors and cosets of the point groups with a fivefold axis (`--tensor`, `--coset`)

*Examples: `example/02-22_icosahedral_point_groups` and `example/02-23_pentagonal_point_groups` (testsuite section 02-24); the decagonal point groups: `example/02-25_decagonal_point_groups` (testsuite section 02-25)*

`--tensor KIND --point-group PG` and `--coset --point-group G --subgroup H`
serve the fourteen point groups with a fivefold or tenfold axis, `235` (I,
also `532`), `m-3-5` (I_h), `5`, `-5`, `52`, `5m`, `-5m`, `-10`, `-10m2`,
`10`, `10/m`, `1022`, `10mm` and `10/mmm` and their aliases (`Ih`, `D5h`,
`D10h`, ...), and print exactly what they print for the 32
crystallographic groups ([section 02-21](#02-21-property-tensors---tensor),
[section 02-19](#02-19-coset-decomposition---coset)). The tensors are written
in the Cartesian setting of the table of the group (`--table`): twofold axes
along x, y and z for 235 and m-3-5, the fivefold axis along z for the
pentagonal groups, the tenfold axis along z for the decagonal point groups (section
02-25, dropdown "Tensors and cosets"). `--tensor` serves the octagonal and
dodecagonal point groups as well (section 02-26, dropdown "Tensors"), and so
does `--coset` (section 02-35). For 235 and m-3-5 two more KINDs give the generalized
elasticity of an icosahedral quasicrystal, `phason-elastic` and
`phonon-phason` (subsection below); for the pentagonal, decagonal,
octagonal and dodecagonal point groups they give that of a quasicrystal
with a quasiperiodic plane ([section 02-36](#02-36-generalized-elasticity-of-the-quasicrystals-with-a-quasiperiodic-plane---tensor-phason-elastic-phonon-phason)).

| Input | Command | Output |
|---|---|---|
| a point group with a fivefold or tenfold axis | `crystod-group --tensor elastic --point-group m-3-5` | terminal: the blocks of `--tensor`, exact relations |
| 235 or m-3-5 | `crystod-group --tensor phason-elastic --point-group m-3-5` | terminal: the invariant quadratic forms of the phason strain |
| 235 or m-3-5 | `crystod-group --tensor phonon-phason --point-group 235` | terminal: the invariant bilinear form of the phonon and phason strains |
| a group and a subgroup type | `crystod-group --coset --point-group -10m2 --subgroup m` | terminal: the index and the cosets g H |

### 02-24-A. Property tensors

Every KIND of `--tensor` works with `--pg` alone: `dielectric`,
`pyroelectric`, `piezoelectric`, `piezoelectric-e`, `elastic`, `compliance`,
`gyration`, `raman` and the Jahn symbols. The blocks are those of the 32
groups; the `* Point group *` block lists the axes exactly, as vectors with tau
for 235 and m-3-5 and by their azimuth in degrees, `(cos 36, sin 36, 0)`, in
the xy plane of a pentagonal group. On the tensors up to rank 4 a fivefold
axis acts as an axis of infinite order (transverse isotropy): the elastic
tensor has the 5 components of 6/mmm, and 5m has the piezoelectric form of 6mm,
52 that of 622 and 5 that of 6:

```bash
crystod-group --tensor piezoelectric --point-group 5m
```

```
* Point group *
  5m (C5v), order 10, pentagonal, Laue class -5m, non-centrosymmetric, polar
  source: point group 5m
  axes: z along the fivefold axis (the setting of --table)
  5 || z
  m perpendicular to y, (cos 18, sin 18, 0), (cos 54, sin 54, 0), (cos 126, sin 126, 0),
                     (cos 162, sin 162, 0)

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

The tensors of 235 and m-3-5 are isotropic up to rank 5 (the first invariant
that is not isotropic has degree 6). The elastic tensor has two independent
components, c44 = (c11 - c12)/2:

```bash
crystod-group --tensor elastic --point-group m-3-5
```

```
* Point group *
  m-3-5 (Ih), order 120, icosahedral, Laue class m-3-5, centrosymmetric
  source: point group m-3-5
  axes: x, y, z along twofold axes, fivefold axes along (0, +-1, +-tau) and its cyclic permutations
  -5 || (tau, 0, 1), (tau, 0, -1), (1, tau, 0), (1, -tau, 0), (0, 1, tau), (0, 1, -tau)
  -3 || (1+tau, 1, 0), (1+tau, -1, 0), (1, 0, 1+tau), (1, 0, -1-tau), (0, 1+tau, 1), (0, 1+tau, -1),
        (1, 1, 1), (1, 1, -1), (1, -1, 1), (1, -1, -1)
  2 || x, y, z, (1+tau, tau, 1), (1+tau, tau, -1), (1+tau, -tau, 1), (1+tau, -tau, -1),
       (tau, 1, 1+tau), (tau, 1, -1-tau), (tau, -1, 1+tau), (tau, -1, -1-tau), (1, 1+tau, tau),
       (1, 1+tau, -tau), (1, -1-tau, tau), (1, -1-tau, -tau)
  m perpendicular to x, y, z, (1+tau, tau, 1), (1+tau, tau, -1), (1+tau, -tau, 1),
                     (1+tau, -tau, -1), (tau, 1, 1+tau), (tau, 1, -1-tau), (tau, -1, 1+tau),
                     (tau, -1, -1-tau), (1, 1+tau, tau), (1, 1+tau, -tau), (1, -1-tau, tau),
                     (1, -1-tau, -tau)
  -1 (inversion)

* Tensor *
  kind: elastic stiffness c_ijkl, sigma_ij = c_ijkl e_kl
  Jahn symbol: [[V2]2] (polar, time-reversal even)
  rank: 4
  intrinsic symmetry: symmetric in (ij); symmetric in (kl); symmetric under the exchange of the index groups (ij), (kl)
  matrix notation: L = 1..6 for the index pairs 11, 22, 33, 23, 13, 12 (tensor components, no factors)

* Independent components *
  2: c11, c12

* Matrix form *
c  1    2    3    4            5            6
1  c11  c12  c12  0            0            0
2  c12  c11  c12  0            0            0
3  c12  c12  c11  0            0            0
4  0    0    0    (c11-c12)/2  0            0
5  0    0    0    0            (c11-c12)/2  0
6  0    0    0    0            0            (c11-c12)/2

* Relations *
  c13 = c12
  c22 = c11
  c23 = c12
  c33 = c11
  c44 = (c11-c12)/2
  c55 = (c11-c12)/2
  c66 = (c11-c12)/2
  every other component is zero
```

At rank 6 the coefficients lie in Q(sqrt 5) and are written with tau as in the
basis functions (the fully symmetric rank-6 tensor has the isotropic invariant
and the icosahedral one):

```bash
crystod-group --tensor "[V6]" --point-group 235 | sed -n '/Independent components/,/^$/p;/Relations/,$p'
```

```
* Independent components *
  2: T111111, T111122

* Relations *
  T111133 = (2 + tau)/5 T111111 + (-1 - tau) T111122
  T112222 = (2 + tau)/5 T111111 + (-1 - tau) T111122
  T112233 = (1 - 2tau)/15 T111111 + 2tau/3 T111122
  T113333 = T111122
  T222222 = T111111
  T222233 = T111122
  T223333 = (2 + tau)/5 T111111 + (-1 - tau) T111122
  T333333 = T111111
  every other component is zero
```

The numbers of independent components (testsuite section 02-24 checks each
against the character formula and every printed form against the matrices of
the table):

| KIND | 235 | m-3-5 | 5 | -5 | 52 | 5m | -5m | -10 | -10m2 |
|---|---|---|---|---|---|---|---|---|---|
| dielectric `[V2]` | 1 | 1 | 2 | 2 | 2 | 2 | 2 | 2 | 2 |
| pyroelectric `V` | 0 | 0 | 1 | 0 | 0 | 1 | 0 | 0 | 0 |
| piezoelectric `V[V2]` | 0 | 0 | 4 | 0 | 1 | 3 | 0 | 0 | 0 |
| elastic, compliance `[[V2]2]` | 2 | 2 | 5 | 5 | 5 | 5 | 5 | 5 | 5 |
| gyration `e[V2]` | 1 | 0 | 2 | 0 | 2 | 0 | 0 | 0 | 0 |
| `[V3]` | 0 | 0 | 2 | 0 | 0 | 2 | 0 | 0 | 0 |
| `[V4]` | 1 | 1 | 3 | 3 | 3 | 3 | 3 | 3 | 3 |
| `[V5]` | 0 | 0 | 5 | 0 | 1 | 4 | 0 | 2 | 1 |
| `[V6]` | 2 | 2 | 6 | 6 | 5 | 5 | 5 | 4 | 4 |
| `V3` | 1 | 0 | 7 | 0 | 3 | 4 | 0 | 0 | 0 |

The counts of the five decagonal point groups, which up to rank 5 are those
of the hexagonal groups, are in section 02-25 (dropdown "Tensors and
cosets"). `raman` gives the Raman tensors of every Raman-active irrep, with the names of
`--table` (m-3-5: Ag and the five tensors of Hg; -10m2: A1', E2', E1'').
A structure file has no fivefold or tenfold point group, so `-c POSCAR` and
`--sg` keep the 32 groups.

:::{dropdown} How the forms are computed and checked

The float engine of the 32 groups gives the reduced row-echelon basis of the
invariant tensors from the float matrices of the table; every entry is then
recovered exactly. For a pentagonal or decagonal group the entries are rational (its set of
matrices is closed under the Galois group of Q(sqrt 5, sqrt(2 + tau)), so the
invariant space is defined over Q). For 235 and m-3-5 an entry is a + b sqrt 5:
the echelon basis of the Galois-conjugate group (sqrt 5 -> -sqrt 5) is the
conjugate basis, which gives a and b. The exact tensors are then checked to be
invariant under a generating set of the exact matrices, and their number to be
the character formula

$$
n = \frac{1}{|G|} \sum_{g \in G} \chi(g), \qquad
\chi(g) = \frac{1}{|P|} \sum_{(\pi, s) \in P} s \prod_{c \in \pi} \mathrm{tr}\,(R_g^{|c|})
\;[\times \det R_g \text{ for an axial tensor}],
$$

the multiplicity of the totally symmetric row in the representation of the
tensor (P the permutations of the intrinsic symmetry with their signs, c the
cycles of pi). A disagreement stops the run with an internal error.
:::

### 02-24-B. Generalized elasticity of an icosahedral quasicrystal

The elastic energy of an icosahedral quasicrystal depends on two strains: the
phonon strain $u_{ij}$, symmetric, both indices in physical space (the vector
row $T_1$ of 235, $T_{1u}$ of m-3-5), and the phason strain
$w_{ij} = \partial w_i / \partial x_j$, whose first index is in perpendicular
space, which transforms as the other three-dimensional row $T_2$ ($T_{2u}$),
and whose second index is in physical space (nine components). The energy
density is quadratic:

$$
f = \tfrac{1}{2} C_{ijkl}\, u_{ij} u_{kl} + \tfrac{1}{2} K_{ijkl}\, w_{ij} w_{kl}
  + R_{ijkl}\, u_{ij} w_{kl}.
$$

The number of independent constants of each term is the multiplicity of the
identity row: with $[T_1 \otimes T_1] = A \oplus H$ and
$T_2 \otimes T_1 = G \oplus H$,

$$
n_C = [\mathrm{Sym}^2 (A \oplus H)]_A = 2, \qquad
n_K = [\mathrm{Sym}^2 (G \oplus H)]_A = 2, \qquad
n_R = [(A \oplus H) \otimes (G \oplus H)]_A = 1,
$$

2 + 2 + 1 constants (the same for m-3-5, where both strains are g). The
phonon part is `--tensor elastic` (c11, c12 above); `--tensor phason-elastic`
and `--tensor phonon-phason` print the invariant forms of the other two
terms, as exact polynomials in the components, a reduced echelon basis over
the monomials (the constants of the two phason forms are usually called K1 and
K2, the coupling constant R or K3). The matrices of perpendicular space are
the Galois conjugates (tau -> 1 - tau, sqrt 5 -> -sqrt 5) of the Cartesian
matrices of the table, checked to have the characters of the row T2 (T2u):
the axes x', y', z' of perpendicular space are the conjugate of the
physical-space setting, and a form written in other perpendicular axes
differs by that change of axes.

```bash
crystod-group --tensor phason-elastic --point-group m-3-5
```

```
* Point group *
  m-3-5 (Ih), order 120, icosahedral, Laue class m-3-5, centrosymmetric
  source: point group m-3-5
  axes: x, y, z along twofold axes, fivefold axes along (0, +-1, +-tau) and its cyclic permutations
  -5 || (tau, 0, 1), (tau, 0, -1), (1, tau, 0), (1, -tau, 0), (0, 1, tau), (0, 1, -tau)
  -3 || (1+tau, 1, 0), (1+tau, -1, 0), (1, 0, 1+tau), (1, 0, -1-tau), (0, 1+tau, 1), (0, 1+tau, -1),
        (1, 1, 1), (1, 1, -1), (1, -1, 1), (1, -1, -1)
  2 || x, y, z, (1+tau, tau, 1), (1+tau, tau, -1), (1+tau, -tau, 1), (1+tau, -tau, -1),
       (tau, 1, 1+tau), (tau, 1, -1-tau), (tau, -1, 1+tau), (tau, -1, -1-tau), (1, 1+tau, tau),
       (1, 1+tau, -tau), (1, -1-tau, tau), (1, -1-tau, -tau)
  m perpendicular to x, y, z, (1+tau, tau, 1), (1+tau, tau, -1), (1+tau, -tau, 1),
                     (1+tau, -tau, -1), (tau, 1, 1+tau), (tau, 1, -1-tau), (tau, -1, 1+tau),
                     (tau, -1, -1-tau), (1, 1+tau, tau), (1, 1+tau, -tau), (1, -1-tau, tau),
                     (1, -1-tau, -tau)
  -1 (inversion)

* Tensor *
  kind: phason elastic constants: the energy (1/2) K_ijkl w_ij w_kl of the phason strain w_ij =
    dw_i/dx_j of an icosahedral quasicrystal
  w_ij: T2u x T1u = Gg + Hg (9 components)
  invariants: [(T2u x T1u)^2] contains Ag twice
  axes: u_ij and the index j of w_ij in physical space (T1u, the axes above); the index i of w_ij in
    perpendicular space (T2u: the Galois conjugate tau -> 1 - tau of the matrices of the table, so
    x', y', z' are the conjugate of the physical-space setting)
  components: w11, w12, w13, w21, ..., w33 (w_ij != w_ji)

* Independent components *
  2

* Invariant forms *
  invariant quadratic forms of w (reduced echelon basis):
  Q1 = w11^2 + w12^2 + w13^2 + w21^2 + w22^2 + w23^2 + w31^2 + w32^2 + w33^2
  Q2 = w11 w22 + w11 w33 + (1 - tau)/2 w12^2 + w12 w21 + tau/2 w13^2 + w13 w31 + tau/2 w21^2
         + w22 w33 + (1 - tau)/2 w23^2 + w23 w32 + (1 - tau)/2 w31^2 + tau/2 w32^2
  energy density: k1 Q1 + k2 Q2 with one free constant per form; the phonon part (u u) is --tensor
    elastic (2 constants), the phason part (w w) --tensor phason-elastic (2), the coupling (u w)
    --tensor phonon-phason (1)
```

Q1 is the sum of the squares of the nine components. The coupling:

```bash
crystod-group --tensor phonon-phason --point-group 235 | sed -n '/Tensor/,$p'
```

```
* Tensor *
  kind: phonon-phason coupling constants: the energy R_ijkl u_ij w_kl of the phonon strain u_ij and
    the phason strain w_kl of an icosahedral quasicrystal
  u_ij: [T1 x T1] = A + H (6 components)
  w_ij: T2 x T1 = G + H (9 components)
  invariants: [T1 x T1] x (T2 x T1) contains A once
  axes: u_ij and the index j of w_ij in physical space (T1, the axes above); the index i of w_ij in
    perpendicular space (T2: the Galois conjugate tau -> 1 - tau of the matrices of the table, so
    x', y', z' are the conjugate of the physical-space setting)
  components: u_ij = u_ji (u11, u22, u33, u23, u13, u12), w11 ... w33

* Independent components *
  1

* Invariant forms *
  invariant bilinear forms of u and w (reduced echelon basis):
  B1 = u11 w11 + (-1 + tau) u11 w22 - tau u11 w33 - tau u22 w11 + u22 w22 + (-1 + tau) u22 w33
         + (-1 + tau) u33 w11 - tau u33 w22 + u33 w33 - 2tau u23 w23 + (-2 + 2tau) u23 w32
         + (-2 + 2tau) u13 w13 - 2tau u13 w31 - 2tau u12 w12 + (-2 + 2tau) u12 w21
  energy density: k1 B1 with one free constant per form; the phonon part (u u) is --tensor elastic
    (2 constants), the phason part (w w) --tensor phason-elastic (2), the coupling (u w) --tensor
    phonon-phason (1)
```

The two KINDs serve the pentagonal, decagonal, octagonal and dodecagonal
point groups as well, as the point groups of a quasicrystal with a
quasiperiodic plane and a periodic axis
([section 02-36](#02-36-generalized-elasticity-of-the-quasicrystals-with-a-quasiperiodic-plane---tensor-phason-elastic-phonon-phason));
every other point group, and `--sg`, is refused (exit status 1):

```bash
crystod-group --tensor phason-elastic --point-group 6/mmm
```

```
ERROR: --tensor phason-elastic is defined for the icosahedral point groups 235 and m-3-5 and the
pentagonal, decagonal, octagonal and dodecagonal point groups only.
```

### 02-24-C. Cosets

`--coset --pg G --subgroup H` takes every subgroup type that `--correlate`
serves for G (a type that is not a subgroup gets the message of
`--correlate`, with the list of the subgroup types). The operations are named
by the classes of the table of G, numbered within a class in the order of the
table; H is the representative that `--correlate` lists first. m in -10m2 has
two inequivalent orientations (the mirror sgh, m_z, and the five vertical
mirrors, m_y); the first is taken and the output says so:

```bash
crystod-group --coset --point-group -10m2 --subgroup m
```

```
* Groups *
 G = -10m2 (order 20)
 H = m (order 2)
 H is m (m_z), the first of the 2 inequivalent orientations of --correlate

* Coset decomposition G = sum_i g_i H *
 index [G:H] = 10
 coset 1 (representative: E):
   { E, sgh }
 coset 2 (representative: C5#1):
   { C5#1, S5#2 }
 coset 3 (representative: C5#2):
   { C5#2, S5#1 }
 coset 4 (representative: C5^2#1):
   { C5^2#1, S5^3#2 }
 coset 5 (representative: C5^2#2):
   { C5^2#2, S5^3#1 }
 coset 6 (representative: C2'#1):
   { C2'#1, sgv#3 }
 coset 7 (representative: C2'#2):
   { C2'#2, sgv#4 }
 coset 8 (representative: C2'#3):
   { C2'#3, sgv#5 }
 coset 9 (representative: C2'#4):
   { C2'#4, sgv#1 }
 coset 10 (representative: C2'#5):
   { C2'#5, sgv#2 }
```

A long coset is wrapped at 100 columns:

```bash
crystod-group --coset --point-group m-3-5 --subgroup m-3 | head -12
```

```
* Groups *
 G = m-3-5 (order 120)
 H = m-3 (order 24)

* Coset decomposition G = sum_i g_i H *
 index [G:H] = 5
 coset 1 (representative: E):
   { E, C3#1, C3#2, C3#9, C3#10, C3#15, C3#16, C3#19, C3#20, C2#3, C2#6, C2#9, i, S6#1, S6#2, S6#9,
     S6#10, S6#15, S6#16, S6#19, S6#20, sg#3, sg#6, sg#9 }
 coset 2 (representative: C5#1):
   { C5#1, C2#1, C5#6, C2#7, C5#11, C5^2#3, C3#12, C3#17, C5^2#7, C3#4, C2#10, C5^2#10, S10^3#1,
```

```bash
crystod-group --coset --point-group m-3-5 --subgroup 4
```

```
ERROR: 4 is not a subgroup of m-3-5 (its subgroup types: 1, -1, 2, m, 2/m, 222, mm2, mmm, 3, -3, 32,
  3m, -3m, 23, m-3, 5, -5, 52, 5m, -5m, 235, m-3-5).
```

:::{dropdown} From Python (`crystod.group`)

`tensor_form` and `raman_forms` take the fourteen symbols, `point_group_cosets`
gives the cosets (a `PointGroupCosets`; `format_point_group_cosets` its text)
and `generalized_elasticity` the forms of the generalized elasticity (a
`GeneralizedElasticity` with exact `Q5` coefficients;
`format_generalized_elasticity` its text):

```python
>>> from crystod import group
>>> group.tensor_form("Ih", "elastic").independent
('c11', 'c12')
>>> group.tensor_form("5m", "piezoelectric").relations
('d24 = d15', 'd32 = d31')
>>> [(r.label, len(r.tensors)) for r in group.raman_forms("m-3-5")]
[('Ag', 1), ('Hg', 5)]
>>> cosets = group.point_group_cosets("-10m2", "m")
>>> cosets.index, cosets.cosets[0], cosets.note
(10, ('E', 'sgh'), 'H is m (m_z), the first of the 2 inequivalent orientations of --correlate')
>>> group.generalized_elasticity("m-3-5").n_independent
2
>>> group.generalized_elasticity("235", "phonon-phason").n_independent
1
```
:::

## 02-25. Decagonal point groups (`--point-group 10`, `10/m`, `1022`, `10mm`, `10/mmm`)

*Example directory: `example/02-25_decagonal_point_groups` (testsuite section 02-25)*

`--table --point-group` prints the character tables of the five decagonal
point groups, the point groups with a tenfold rotation axis: `10` (C10),
`10/m` (C10h), `1022` (D10), `10mm` (C10v) and `10/mmm` (D10h), the point
symmetries of decagonal quasicrystals and of molecules and clusters with a
tenfold axis. Like the pentagonal point groups of section 02-23 they are not
crystallographic; CrystOD builds them with the exact engine of section 02-23
and writes every character exactly with tau = (1 + sqrt(5))/2. Every
point-group mode that serves the pentagonal point groups serves the decagonal
ones, with the same options and in the same display format: `--table` (with
or without `--spinor`), `--basis` and `--generate-basis` (orders 1 to 15),
`--product`, `--ligand-field` (with `--spinor`, and the J multiplets
`J=15/2`, `f9`), `--jahn-teller`, `--decompose`, `--multiplet`,
`--correlate` to every subgroup type (crystallographic, pentagonal or
decagonal), `--isotropy`, `--tensor` and `--coset`. Each mode is in a dropdown
below.

```{seealso}
**Theory:** [Decagonal point groups](theory-representations.md#decagonal-point-groups):
the setting and the generators, the rule i C(phi) = sgh C(phi + pi) behind the
names of the improper classes, the characters 2 cos(2 pi k m / 10) and the B
rows, the double groups, the rules k mod 10 (basis functions) and m mod 10
(shells, J multiplets), the two orientations of the pentagonal subgroups, why
the tensors up to rank 5 have the forms of the hexagonal groups, and how the
families are named.
```

| Input | Command | Output |
|---|---|---|
| a decagonal point group | `crystod-group --table --point-group 10/mmm` | terminal: the exact character table, in the parts `proper classes:` and `improper classes:` |
| the same with the double group | `crystod-group --table --point-group 10mm --spinor` | terminal: the character table and the double-group table (dropdown "The double group") |
| a Schoenflies symbol or another alias | `crystod-group --table --point-group D10h` | terminal: the table of 10/mmm, under the symbol as typed |
| point group and functions or orders | `crystod-group --basis x y z --point-group 10`, `crystod-group --generate-basis --point-group 10/mmm [--order N ...]` | terminal: the functions sorted by irrep (orders 1 to 15; dropdown "Basis functions") |
| point group and irreps, or a shell | `crystod-group --product E1 E1 --point-group 1022 [--symmetric] [--antisymmetric]`, `crystod-group --ligand-field d --point-group 10mm [--spinor]`, `crystod-group --ligand-field J=15/2 --point-group 10mm` | terminal: the product, the splitting of the shell, the levels of a J multiplet (dropdown "Direct products, ligand-field levels and J multiplets") |
| point group and a level, characters or a configuration | `crystod-group --jahn-teller E1 --point-group 10mm`, `crystod-group --decompose --point-group 10 --characters 2 2 2 2 2 2`, `crystod-group --multiplet "E1^2" --point-group 10mm --orbital d` | terminal: the Jahn-Teller modes, the irreps of the representation, the terms and their Coulomb energies (dropdown "Jahn-Teller modes, decomposition and multiplets") |
| point group and a subgroup type | `crystod-group --correlate --point-group 10/mmm --subgroup -10m2` | terminal: the correlation table, one column per inequivalent orientation (dropdown "Correlation to the subgroups") |
| point group and one irrep | `crystod-group --isotropy --point-group 10/mmm --irrep E2g [--invariants]` | terminal: the isotropy subgroups, or the invariant polynomials (dropdown "Isotropy subgroups") |
| point group and a tensor KIND, or a subgroup type | `crystod-group --tensor elastic --point-group 10/mmm`, `crystod-group --coset --point-group 10/mmm --subgroup mmm` | terminal: the blocks of `--tensor`, or the cosets (dropdown "Tensors and cosets") |

```bash
crystod-group --table --pg 10/mmm
```

```
* Point group *
10/mmm

* Character Table *
proper classes:
irrep        E(1)  C10(2)  C5(2)  C10^3(2)  C5^2(2)  C2(1)  C2'(5)  C2''(5)
 A1g [GM1+]     1       1      1         1        1      1       1        1
 A2g [GM2+]     1       1      1         1        1      1      -1       -1
 B1g [GM3+]     1      -1      1        -1        1     -1       1       -1
 B2g [GM4+]     1      -1      1        -1        1     -1      -1        1
 E1g [GM5+]     2     tau  tau-1     1-tau     -tau     -2       0        0
 E2g [GM6+]     2   tau-1   -tau      -tau    tau-1      2       0        0
 E3g [GM7+]     2   1-tau   -tau       tau    tau-1     -2       0        0
 E4g [GM8+]     2    -tau  tau-1     tau-1     -tau      2       0        0
 A1u [GM1-]     1       1      1         1        1      1       1        1
 A2u [GM2-]     1       1      1         1        1      1      -1       -1
 B1u [GM3-]     1      -1      1        -1        1     -1       1       -1
 B2u [GM4-]     1      -1      1        -1        1     -1      -1        1
 E1u [GM5-]     2     tau  tau-1     1-tau     -tau     -2       0        0
 E2u [GM6-]     2   tau-1   -tau      -tau    tau-1      2       0        0
 E3u [GM7-]     2   1-tau   -tau       tau    tau-1     -2       0        0
 E4u [GM8-]     2    -tau  tau-1     tau-1     -tau      2       0        0
improper classes:
irrep        i(1)  S10(2)  S5(2)  S10^3(2)  S5^3(2)  sgh(1)  sgv(5)  sgd(5)
 A1g [GM1+]     1       1      1         1        1       1       1       1
 A2g [GM2+]     1       1      1         1        1       1      -1      -1
 B1g [GM3+]     1       1     -1         1       -1      -1      -1       1
 B2g [GM4+]     1       1     -1         1       -1      -1       1      -1
 E1g [GM5+]     2    -tau  1-tau     tau-1      tau      -2       0       0
 E2g [GM6+]     2   tau-1   -tau      -tau    tau-1       2       0       0
 E3g [GM7+]     2   tau-1    tau      -tau    1-tau      -2       0       0
 E4g [GM8+]     2    -tau  tau-1     tau-1     -tau       2       0       0
 A1u [GM1-]    -1      -1     -1        -1       -1      -1      -1      -1
 A2u [GM2-]    -1      -1     -1        -1       -1      -1       1       1
 B1u [GM3-]    -1      -1      1        -1        1       1       1      -1
 B2u [GM4-]    -1      -1      1        -1        1       1      -1       1
 E1u [GM5-]    -2     tau  tau-1     1-tau     -tau       2       0       0
 E2u [GM6-]    -2   1-tau    tau       tau    1-tau      -2       0       0
 E3u [GM7-]    -2   1-tau   -tau       tau    tau-1       2       0       0
 E4u [GM8-]    -2     tau  1-tau     1-tau      tau      -2       0       0
```

How to read the output:

- `* Point group *` echoes the symbol as typed: `--pg D10h` and
  `--pg 10/m2/m2/m` print this table under `D10h` and `10/m2/m2/m`.
- **Two parts.** In one piece the table of 10/mmm would be wider than 100
  columns, so it is printed in the parts `proper classes:` and
  `improper classes:`, each with the row labels, as the wide double-group
  tables of section 02-14. 10/m is printed in the same two parts; 10, 1022 and
  10mm fit in one piece (dropdown "The other four tables").
- **Columns.** The 16 classes of D10h with their sizes: E; C10, C5, C10^3,
  C5^2, the rotations by +-36, +-72, +-108 and +-144 deg about the tenfold axis
  z; C2, the rotation by 180 deg about z; C2', the five twofold axes in the xy
  plane at the azimuths 0, 36, 72, 108 and 144 deg (one along x), and C2'', the
  five at 18, 54, 90, 126 and 162 deg (one along y); i; S10, S5, S10^3, S5^3,
  the rotoreflections sgh C(phi) by +-36, +-72, +-108 and +-144 deg; sgh, the xy
  plane; sgv, the five vertical mirror planes that contain a C2' axis (one is
  the xz plane), and sgd, the five that contain a C2'' axis (one is the yz
  plane). An improper class is named by the operation itself: i C10 lies in
  S5^3, i C5 in S10^3, i C10^3 in S5, i C5^2 in S10, i C2 is sgh, and
  sgv = i C2'', sgd = i C2' (theory section).
- **Entries.** The characters are exact: `tau` = 2 cos 36 deg = 1.618...,
  `tau-1` = 2 cos 72 deg = 0.618..., `1-tau` = 2 cos 108 deg and `-tau` =
  2 cos 144 deg; never decimals.
- **Rows.** A and B are the one-dimensional irreps with the character +1 and
  -1 on C10, the index 1 or 2 the sign on C2' (on sgv in 10mm); E1, E2, E3 and
  E4 are two-dimensional, Ek with the character 2 cos(36 k m deg) on C10^m, so
  E1 is the irrep of (x, y); g and u give the sign under i. The order is A1,
  A2, B1, B2, E1 to E4, the g rows first, then the u rows.
- **Bethe notation.** The brackets hold GM1+ ... GM8+ for the g rows and
  GM1- ... GM8- for the u rows, a convention of CrystOD by the rule of the
  pentagonal point groups (dropdown "Bethe notation"). `--product`,
  `--jahn-teller`, `--multiplet` and `--isotropy` read them as input:
  `--product GM5- GM5- --pg 10/mmm` is `--product E1u E1u`.

The other four groups have the same kind of table; in 10 and 10/m, E1 to E4
are each a pair of complex-conjugate one-dimensional irreps, written as one
row, as in 5, -5 and -10. A run takes about 0.2 s on an Apple M3 Ultra, as
`--table --pg -10m2` does.

:::{dropdown} Symbols, aliases and the setting

| group | order | `--pg` symbol | also accepted | irreps |
|---|---|---|---|---|
| C10 | 10 | `10` | `C10` | A, B, E1, E2, E3, E4 |
| C10h | 20 | `10/m` | `C10h` | Ag, Bg, E1g, E2g, E3g, E4g, Au, Bu, E1u, E2u, E3u, E4u |
| D10 | 20 | `1022` | `D10` | A1, A2, B1, B2, E1, E2, E3, E4 |
| C10v | 20 | `10mm` | `C10v` | A1, A2, B1, B2, E1, E2, E3, E4 |
| D10h | 40 | `10/mmm` | `10/m2/m2/m`, `D10h` | A1g, A2g, B1g, B2g, E1g, E2g, E3g, E4g, A1u, A2u, B1u, B2u, E1u, E2u, E3u, E4u |

The Hermann-Mauguin symbols follow the general rule for a rotation axis of
even order n, which gives n, n/m, n22, nmm and n/mmm (for n = 6: 6, 6/m, 622,
6mm, 6/mmm); `10/m2/m2/m` is the full symbol of 10/mmm. They were not checked
against a table of International Tables for Crystallography, which could not
be read. The Hermann-Mauguin symbols are case-sensitive and must be written
exactly; the Schoenflies symbols are not (`c10v`, `D10H`) and take an optional
`_` after the letter (`C_10h`; `C10_h` is unknown).

Unknown are `102`, `10m`, `10/mm`, `522`, `5mm` and `S5`. Of the other axial
point groups the octagonal and dodecagonal point groups of section 02-26 are
available, and `-20` (S20), `-202m` (D10d = -20 2 m) and the axial point
groups with a principal axis of order 7, 9, 11 and 13 to 18 are served by
every point-group mode of this page (sections 02-27, 02-29 and 02-37 to
02-40). An unknown symbol gets the error of
`--table` with the list of the accepted symbols, which ends with
`..., -10, -10m2, 10, 10/m, 1022, 10mm, 10/mmm, 8, -8, 8/m, 822, 8mm, -82m, 8/mmm, 12, -12, 12/m, 1222, 12mm, -122m, 12/mmm`,
and four lines that name the groups of section 02-27 (`Also the axial point
groups with a principal axis of order 7, 9, 11 and 13 to 18 ...`; exit status 1).

The **setting** is fixed (a convention of CrystOD; it is not printed): the
tenfold axis along z; the twofold axes C2' of 1022 and 10/mmm at the
azimuths 0, 36, 72, 108 and 144 deg in the xy plane (one along x), the
twofold axes C2'' at 18, 54, 90, 126 and 162 deg (one along y); the mirror
planes sgv contain z and a C2' direction (one is the xz plane, the mirror m_y
with the normal y), the planes sgd contain z and a C2'' direction (one is the
yz plane, m_x); sgh is the xy plane. 10mm has no twofold axes in the plane;
its planes sgv and sgd are those of 10/mmm. The generators are
C10, the rotation by +36 deg about z (the group 10), and in addition i
(10/m), C2x (1022), the mirror plane with the normal y (10mm), or C2x and i
(10/mmm). In this setting the pentagonal point groups 52, 5m, -5m and -10m2,
each in the setting of its own table (section 02-23), are subgroups with the
same class names C2', sgv and sgd (dropdown "Correlation to the
subgroups"). The setting is the one of the published tables (dropdown
"Comparison with the published tables"); the character tables do not depend
on it.
:::

:::{dropdown} The other four tables

```bash
crystod-group --table --pg 10
```

```
* Point group *
10

* Character Table *
irrep          E(1)  C10(2)  C5(2)  C10^3(2)  C5^2(2)  C2(1)
 A  [GM1]         1       1      1         1        1      1
 B  [GM2]         1      -1      1        -1        1     -1
 E1 [GM3GM4]      2     tau  tau-1     1-tau     -tau     -2
 E2 [GM5GM6]      2   tau-1   -tau      -tau    tau-1      2
 E3 [GM7GM8]      2   1-tau   -tau       tau    tau-1     -2
 E4 [GM9GM10]     2    -tau  tau-1     tau-1     -tau      2
```

```bash
crystod-group --table --pg 10/m
```

```
* Point group *
10/m

* Character Table *
proper classes:
irrep             E(1)  C10(2)  C5(2)  C10^3(2)  C5^2(2)  C2(1)
 Ag  [GM1+]          1       1      1         1        1      1
 Bg  [GM2+]          1      -1      1        -1        1     -1
 E1g [GM3+GM4+]      2     tau  tau-1     1-tau     -tau     -2
 E2g [GM5+GM6+]      2   tau-1   -tau      -tau    tau-1      2
 E3g [GM7+GM8+]      2   1-tau   -tau       tau    tau-1     -2
 E4g [GM9+GM10+]     2    -tau  tau-1     tau-1     -tau      2
 Au  [GM1-]          1       1      1         1        1      1
 Bu  [GM2-]          1      -1      1        -1        1     -1
 E1u [GM3-GM4-]      2     tau  tau-1     1-tau     -tau     -2
 E2u [GM5-GM6-]      2   tau-1   -tau      -tau    tau-1      2
 E3u [GM7-GM8-]      2   1-tau   -tau       tau    tau-1     -2
 E4u [GM9-GM10-]     2    -tau  tau-1     tau-1     -tau      2
improper classes:
irrep             i(1)  S10(2)  S5(2)  S10^3(2)  S5^3(2)  sgh(1)
 Ag  [GM1+]          1       1      1         1        1       1
 Bg  [GM2+]          1       1     -1         1       -1      -1
 E1g [GM3+GM4+]      2    -tau  1-tau     tau-1      tau      -2
 E2g [GM5+GM6+]      2   tau-1   -tau      -tau    tau-1       2
 E3g [GM7+GM8+]      2   tau-1    tau      -tau    1-tau      -2
 E4g [GM9+GM10+]     2    -tau  tau-1     tau-1     -tau       2
 Au  [GM1-]         -1      -1     -1        -1       -1      -1
 Bu  [GM2-]         -1      -1      1        -1        1       1
 E1u [GM3-GM4-]     -2     tau  tau-1     1-tau     -tau       2
 E2u [GM5-GM6-]     -2   1-tau    tau       tau    1-tau      -2
 E3u [GM7-GM8-]     -2   1-tau   -tau       tau    tau-1       2
 E4u [GM9-GM10-]    -2     tau  1-tau     1-tau      tau      -2
```

```bash
crystod-group --table --pg 1022
```

```
* Point group *
1022

* Character Table *
irrep      E(1)  C10(2)  C5(2)  C10^3(2)  C5^2(2)  C2(1)  C2'(5)  C2''(5)
 A1 [GM1]     1       1      1         1        1      1       1        1
 A2 [GM2]     1       1      1         1        1      1      -1       -1
 B1 [GM3]     1      -1      1        -1        1     -1       1       -1
 B2 [GM4]     1      -1      1        -1        1     -1      -1        1
 E1 [GM5]     2     tau  tau-1     1-tau     -tau     -2       0        0
 E2 [GM6]     2   tau-1   -tau      -tau    tau-1      2       0        0
 E3 [GM7]     2   1-tau   -tau       tau    tau-1     -2       0        0
 E4 [GM8]     2    -tau  tau-1     tau-1     -tau      2       0        0
```

```bash
crystod-group --table --pg 10mm
```

```
* Point group *
10mm

* Character Table *
irrep      E(1)  C10(2)  C5(2)  C10^3(2)  C5^2(2)  C2(1)  sgv(5)  sgd(5)
 A1 [GM1]     1       1      1         1        1      1       1       1
 A2 [GM2]     1       1      1         1        1      1      -1      -1
 B1 [GM3]     1      -1      1        -1        1     -1       1      -1
 B2 [GM4]     1      -1      1        -1        1     -1      -1       1
 E1 [GM5]     2     tau  tau-1     1-tau     -tau     -2       0       0
 E2 [GM6]     2   tau-1   -tau      -tau    tau-1      2       0       0
 E3 [GM7]     2   1-tau   -tau       tau    tau-1     -2       0       0
 E4 [GM8]     2    -tau  tau-1     tau-1     -tau      2       0       0
```

In 10 the rotation C10^m has the character exp(+-2 pi i k m / 10) in the two
members of a pair (k = 1 to 4 for E1 to E4); the row holds their sum,
2 cos(2 pi k m / 10). 10/m = 10 x {E, i} has the same pairs with g and u.
1022 and 10mm have the same characters, the last two columns being the
twofold axes C2' and C2'' in 1022 and the mirror planes sgv and sgd in 10mm,
as for 622 and 6mm. In 1022 and 10/mmm, B1 (B1g, B1u) is +1 on C2' and B2
on C2''; in 10mm, B1 is +1 on sgv and B2 on sgd.
:::

:::{dropdown} The double group (`--spinor`)

`--spinor` adds the block `* Double-group Character Table *` in the format of
section 02-14 and of the pentagonal point groups: the columns X and -X (X
followed by a rotation by 2 pi), one column of twice the size for the
operations whose proper part is a rotation by pi (`C2(2)`, `C2'(10)`,
`C2''(10)`, `sgh(2)`, `sgv(10)`, `sgd(10)`), the double-valued rows E1/2,
E3/2, E5/2, E7/2 and E9/2 (with g and u in 10/m and 10/mmm), and the inversion
acting as the identity on the spin. On the lift of C10^m the row Ej has the
character 2 cos(36 j m deg): on C10 `sqrt(2+tau)` = 2 cos 18 deg,
`sqrt(3-tau)` = 2 cos 54 deg, 0 and their negatives, exact (theory section of
the pentagonal point groups). Every double-group table of the five groups is
wider than 100 columns even in its parts, so a part continues in further
blocks under the title `proper classes (continued):` or
`improper classes (continued):`; each block repeats the word `irrep` and the
row labels and takes, in table order, as many columns as fit in 100 columns,
and a column -X never starts a block. A part without columns (the improper
part of 10 and 1022) is not printed:

```bash
crystod-group --table --pg 10mm --spinor
```

```
...
* Double-group Character Table *
proper classes:
irrep          E(1)  -E(1)        C10(2)       -C10(2)  C5(2)  -C5(2)      C10^3(2)     -C10^3(2)
 E1/2 [-GM9]      2     -2   sqrt(2+tau)  -sqrt(2+tau)    tau    -tau   sqrt(3-tau)  -sqrt(3-tau)
 E3/2 [-GM10]     2     -2   sqrt(3-tau)  -sqrt(3-tau)  1-tau   tau-1  -sqrt(2+tau)   sqrt(2+tau)
 E5/2 [-GM11]     2     -2             0             0     -2       2             0             0
 E7/2 [-GM12]     2     -2  -sqrt(3-tau)   sqrt(3-tau)  1-tau   tau-1   sqrt(2+tau)  -sqrt(2+tau)
 E9/2 [-GM13]     2     -2  -sqrt(2+tau)   sqrt(2+tau)    tau    -tau  -sqrt(3-tau)   sqrt(3-tau)
proper classes (continued):
irrep          C5^2(2)  -C5^2(2)  C2(2)
 E1/2 [-GM9]     tau-1     1-tau      0
 E3/2 [-GM10]     -tau       tau      0
 E5/2 [-GM11]        2        -2      0
 E7/2 [-GM12]     -tau       tau      0
 E9/2 [-GM13]    tau-1     1-tau      0
improper classes:
irrep          sgv(10)  sgd(10)
 E1/2 [-GM9]         0        0
 E3/2 [-GM10]        0        0
 E5/2 [-GM11]        0        0
 E7/2 [-GM12]        0        0
 E9/2 [-GM13]        0        0
```

(`...` stands for the blocks `* Point group *` and `* Character Table *` of
`--table`.) The double-valued rows of the five groups:

| point group | columns | rows (printed order) | complex-conjugate pairs | blocks |
|---|---|---|---|---|
| `10` | 11 | E1/2, E3/2, E5/2, E7/2, E9/2 | all five | proper: 2 |
| `10/m` | 22 | E1/2g ... E9/2g, E1/2u ... E9/2u | all ten | proper: 2, improper: 2 |
| `1022` | 13 | E1/2, E3/2, E5/2, E7/2, E9/2 | (none) | proper: 2 |
| `10mm` | 13 | E1/2, E3/2, E5/2, E7/2, E9/2 | (none) | proper: 2, improper: 1 |
| `10/mmm` | 26 | E1/2g ... E9/2g, E1/2u ... E9/2u | (none) | proper: 2, improper: 2 |

As for the other groups, the number of columns is the number of
single-valued rows plus the number of double-valued rows. In 10 and 10/m each
double-valued row, E5/2 included, is a pair of complex-conjugate
one-dimensional irreps (`E1/2 [-GM11/-GM12]` in 10); there is no A5/2 row as in
5, because the spin components m = +-5/2 have the phases exp(+-i pi/2) on C10,
which are not real.
:::

:::{dropdown} Basis functions (`--basis`, `--generate-basis`)

`--basis` and `--generate-basis` print the blocks, titles and line syntax
they print for the pentagonal point groups (dropdown "Basis functions" of
section 02-23): the functions (x^2 + y^2)^b z^c Re (x + iy)^k and
(x^2 + y^2)^b z^c Im (x + iy)^k with coprime integer coefficients and a
positive first term, the copies with k ascending, then the power of z
ascending, a two-dimensional row listed in pairs (the function even under
y -> -y first), and a pair row of 10 and 10/m listing the real and imaginary
parts of its plane. The row of a function follows from k mod 10, its parity
in z and its degree (theory section): A for k = 0, Ek for k = 1 to 4 and
E(10 - k) for k = 6 to 9, B for k = 5:

```bash
crystod-group --basis x y z --pg 10
```

```
* Point group *
10

* Input basis functions *
 x, y, z

* Closed basis-function space *
 dimension: 3
 basis: [x, y, z]

* Reducible characters *
  E: 3
  C10: 1+tau
  C5: tau
  C10^3: 2-tau
  C5^2: 1-tau
  C2: -1

* Decomposition *
 1.0 [A] + 1.0 [E1]

* Irreducible representations for basis functions *
  A: [z]
  E1: [x, y]
```

The 5th order of 10/mmm has the first B rows, Re (x + iy)^5 in B1u and
Im (x + iy)^5 in B2u:

```bash
crystod-group --generate-basis --pg 10/mmm --order 5
```

```
...
* Decomposition: 5th order (quintic) *
 3.0 [A2u] + 1.0 [B1u] + 1.0 [B2u] + 3.0 [E1u] + 2.0 [E2u] + 2.0 [E3u] + 1.0 [E4u]

* Irreducible representations for basis functions: 5th order (quintic) *
  A2u: [x^4 z + 2 x^2 y^2 z + y^4 z, x^2 z^3 + y^2 z^3, z^5]
  B1u: [x^5 - 10 x^3 y^2 + 5 xy^4]
  B2u: [5 x^4 y - 10 x^2 y^3 + y^5]
  E1u: [x^5 + 2 x^3 y^2 + xy^4,
        x^4 y + 2 x^2 y^3 + y^5,
        x^3 z^2 + xy^2 z^2,
        x^2 yz^2 + y^3 z^2,
        xz^4,
        yz^4]
  E2u: [x^4 z - y^4 z, x^3 yz + xy^3 z, x^2 z^3 - y^2 z^3, xyz^3]
  E3u: [x^5 - 2 x^3 y^2 - 3 xy^4,
        3 x^4 y + 2 x^2 y^3 - y^5,
        x^3 z^2 - 3 xy^2 z^2,
        3 x^2 yz^2 - y^3 z^2]
  E4u: [x^4 z - 6 x^2 y^2 z + y^4 z, x^3 yz - xy^3 z]
```

The lower orders of 10/mmm give `A2u: [z]` and `E1u: [x, y]` (1st);
`A1g: [x^2 + y^2, z^2]`, `E1g: [xz, yz]` and `E2g: [x^2 - y^2, xy]` (2nd);
`E2u: [x^2 z - y^2 z, xyz]` and `E3u: [x^3 - 3 xy^2, 3 x^2 y - y^3]` among the
cubics; `E4g: [x^4 - 6 x^2 y^2 + y^4, x^3 y - xy^3]` among the quartics. At
the 6th order `B2g: [x^5 z - 10 x^3 y^2 z + 5 xy^4 z]` and
`B1g: [5 x^4 yz - 10 x^2 y^3 z + y^5 z]` appear. In 1022 and 10mm the two
quintics of the 5th order are B1 and B2 as well, in 10 both are B, and in 10/m
they are Bu (5th order), z times them Bg (6th). The order at which each row
first appears, read from `--generate-basis --order 1 2 ... 15`:

| group | rows (first order) |
|---|---|
| `10` | A (1), E1 (1), E2 (2), E3 (3), E4 (4), B (5) |
| `10/m` | Au (1), E1u (1), Ag (2), E1g (2), E2g (2), E2u (3), E3u (3), E3g (4), E4g (4), Bu (5), E4u (5), Bg (6) |
| `1022` | A2 (1), E1 (1), A1 (2), E2 (2), E3 (3), E4 (4), B1 (5), B2 (5) |
| `10mm` | A1 (1), E1 (1), E2 (2), E3 (3), E4 (4), B1 (5), B2 (5), A2 (10) |
| `10/mmm` | A2u (1), E1u (1), A1g (2), E1g (2), E2g (2), E2u (3), E3u (3), E3g (4), E4g (4), B1u (5), B2u (5), E4u (5), B1g (6), B2g (6), A2g (10), A1u (11) |

A2 of 10mm and A2g of 10/mmm need Im (x + iy)^10, so they first appear at the
10th order (`A2: [5 x^9 y - 60 x^7 y^3 + 126 x^5 y^5 - 60 x^3 y^7 + 5 xy^9]`
in 10mm). Up to the 4th order the polynomials of each row do not depend on
how the C2' axes and the mirror planes are turned about z; from the 5th order
on they do, and the output holds for the setting of the tables.
`--generate-basis --pg 10/mmm --order 15` prints 252 lines in about 0.2 s on
an Apple M3 Ultra.

`--basis` reads the input as for the pentagonal point groups: polynomials in
x, y, z up to degree 15 with rational, tau or sqrt(5) coefficients, exact.
`--basis x^5-10*x^3*y^2+5*x*y^4 --pg 10mm` gives `B1: [x^5 - 10 x^3 y^2 + 5 xy^4]`
and `--basis tau*x^2+y^2 --pg 10/mmm` gives `A1g: [x^2 + y^2]` and
`E2g: [x^2 - y^2, xy]`. The axial-vector components and a degree above 15
are refused (exit status 1), and so is an order outside 1 to 15 in
`--generate-basis` (exit status 2):

```
ERROR: basis function "Rx" contains an axial component (Rx, Ry, Rz); the decagonal point groups take
  polynomials in x, y, z only.
```

```
ERROR: basis function "x^16" has degree 16; the decagonal point groups accept polynomials up to
  degree 15.
```

```
crystod-group: error: argument --order: 16 is out of range for the decagonal point groups (1-15).
```
:::

:::{dropdown} Direct products, ligand-field levels and J multiplets (`--product`, `--ligand-field`)

`--product` and `--ligand-field` print the blocks of the pentagonal point
groups, with exact characters. The product of E1 with itself in D10, with its
squares:

```bash
crystod-group --product E1 E1 --pg 1022 --symmetric --antisymmetric
```

```
* Point group *
1022

* Direct product *
E1*E1

* Result *
 1(A1) + 1(A2) + 1(E2)

* Symmetric square *
[E1 x E1] = A1 + E2
dimension: 3 = 1 + 2

* Antisymmetric square *
{E1 x E1} = A2
dimension: 1 = 1
```

The products follow one rule, `Ea x Eb = E|a-b| + E(a+b)`, where E0 stands
for A1 + A2, E5 for B1 + B2 and Ek for E(10-k) when k > 5; a B row turns Ek
into E(5-k). In 1022 and 10mm (in 10/mmm with g and u; in 10 and 10/m A1 + A2
reads `2(A)` and B1 + B2 reads `2(B)`):

| product | result | product | result |
|---|---|---|---|
| E1 x E1 | A1 + A2 + E2 | E2 x E3 | B1 + B2 + E1 |
| E1 x E2 | E1 + E3 | E2 x E4 | E2 + E4 |
| E1 x E3 | E2 + E4 | E3 x E3 | A1 + A2 + E4 |
| E1 x E4 | B1 + B2 + E3 | E3 x E4 | E1 + E3 |
| E2 x E2 | A1 + A2 + E4 | E4 x E4 | A1 + A2 + E2 |
| B1 x B2 | A2 | B1 x E1, B1 x E2 | E4, E3 |

The symmetric squares are `[E1 x E1] = A1 + E2`, `[E2 x E2] = A1 + E4`,
`[E3 x E3] = A1 + E4` and `[E4 x E4] = A1 + E2`, the antisymmetric square of
each E row is A2. In 10, `--product E1 E4 --pg 10` gives ` 2(B) + 1(E3)`.

`--ligand-field ORB` splits the shells s to i: the component m of the l shell
goes to the row with k = |m| mod 10 folded to 0 ... 5 (0 to A, 5 to B1 + B2,
or 2 B in 10 and 10/m), with the parity (-1)^l. The h shell in D10h is the
first with B rows:

```bash
crystod-group --ligand-field h --pg 10/mmm
```

```
* Point group *
10/mmm

* Orbital *
h

* Reducible representation of the h orbital in the 10/mmm field *
1E: 11
2C10: -1
2C5: 1
2C10^3: -1
2C5^2: 1
1C2: -1
5C2': -1
5C2'': -1
1i: -11
2S10: -1
2S5: 1
2S10^3: -1
2S5^3: 1
1sgh: 1
5sgv: 1
5sgd: 1

* Result *
1(A2u) + 1(B1u) + 1(B2u) + 1(E1u) + 1(E2u) + 1(E3u) + 1(E4u)
```

The shells of the five groups, as `* Result *` prints them:

| shell | `10` | `10/m` | `1022` | `10mm` | `10/mmm` |
|---|---|---|---|---|---|
| s | A | Ag | A1 | A1 | A1g |
| p | A + E1 | Au + E1u | A2 + E1 | A1 + E1 | A2u + E1u |
| d | A + E1 + E2 | Ag + E1g + E2g | A1 + E1 + E2 | A1 + E1 + E2 | A1g + E1g + E2g |
| f | A + E1 + E2 + E3 | Au + E1u + E2u + E3u | A2 + E1 + E2 + E3 | A1 + E1 + E2 + E3 | A2u + E1u + E2u + E3u |
| g | A + E1 + ... + E4 | Ag + E1g + ... + E4g | A1 + E1 + ... + E4 | A1 + E1 + ... + E4 | A1g + E1g + ... + E4g |
| h | A + 2 B + E1 + ... + E4 | Au + 2 Bu + E1u + ... + E4u | A2 + B1 + B2 + E1 + ... + E4 | A1 + B1 + B2 + E1 + ... + E4 | A2u + B1u + B2u + E1u + ... + E4u |
| i | A + 2 B + E1 + E2 + E3 + 2 E4 | Ag + 2 Bg + E1g + E2g + E3g + 2 E4g | A1 + B1 + B2 + E1 + E2 + E3 + 2 E4 | A1 + B1 + B2 + E1 + E2 + E3 + 2 E4 | A1g + B1g + B2g + E1g + E2g + E3g + 2 E4g |

With `--spinor` the block `* Double-group Result *` follows (irrep x
D(1/2)): A1 and A2 give E1/2, B1 and B2 give E9/2, E1 gives E1/2 + E3/2, E2
gives E3/2 + E5/2, E3 gives E5/2 + E7/2 and E4 gives E7/2 + E9/2:

```bash
crystod-group --ligand-field d --pg 10mm --spinor
```

```
* Point group *
10mm

* Orbital *
d

* Reducible representation of the d orbital in the 10mm field *
1E: 5
2C10: 2tau
2C5: 0
2C10^3: 2-2tau
2C5^2: 0
1C2: 1
5sgv: 1
5sgd: 1

* Result *
1(A1) + 1(E1) + 1(E2)

* Double-group Result *
irrep x D(1/2) -> double-valued irreps
  A1 -> 1(E1/2)
  E1 -> 1(E1/2) + 1(E3/2)
  E2 -> 1(E3/2) + 1(E5/2)
total: 2(E1/2) + 2(E3/2) + 1(E5/2)
```

A J multiplet (`J=15/2`, or a configuration such as `f9`) splits by m_J mod
10 into the double-valued rows, and the last block counts the crystal-field
parameters (section 02-17): ranks 2, 4 and 6 have one each in all five
groups, the zonal term q = 0, as in -10 and -10m2:

```bash
crystod-group --ligand-field J=15/2 --pg 10mm
```

```
* Point group *
10mm

* Multiplet *
J = 15/2, even parity

* Reducible representation of the J = 15/2 multiplet in the 10mm field *
E(1): 16
-E(1): -16
C10(2): -sqrt(2+tau)-sqrt(3-tau)
-C10(2): sqrt(2+tau)+sqrt(3-tau)
C5(2): -1
-C5(2): 1
C10^3(2): sqrt(2+tau)-sqrt(3-tau)
-C10^3(2): -sqrt(2+tau)+sqrt(3-tau)
C5^2(2): 1
-C5^2(2): -1
C2(2): 0
sgv(10): 0
sgd(10): 0

* Result *
1(E1/2) + 1(E3/2) + 2(E5/2) + 2(E7/2) + 2(E9/2)

* Crystal-field parameters *
rank 2: 1
  q = 0: -x^2 - y^2 + 2 z^2
rank 4: 1
  q = 0: 3 x^4 + 6 x^2 y^2 - 24 x^2 z^2 + 3 y^4 - 24 y^2 z^2 + 8 z^4
rank 6: 1
  q = 0: -5 x^6 - 15 x^4 y^2 + 90 x^4 z^2 - 15 x^2 y^4 + 180 x^2 y^2 z^2 - 120 x^2 z^4 - 5 y^6
           + 90 y^4 z^2 - 120 y^2 z^4 + 16 z^6
```

`--ligand-field f9 --pg 10/mmm` gives
`1(E1/2u) + 1(E3/2u) + 2(E5/2u) + 2(E7/2u) + 2(E9/2u)`, and `J=6` in 10/mmm
the levels of the i shell above.
:::

:::{dropdown} Jahn-Teller modes, decomposition and multiplets (`--jahn-teller`, `--decompose`, `--multiplet`)

The three modes print the blocks of the pentagonal point groups. A
two-dimensional level of C10v couples linearly to the E row of its symmetric
square:

```bash
crystod-group --jahn-teller E1 --pg 10mm
```

```
* Point group *
10mm

* Jahn-Teller active modes *
[E1 x E1] = A1 + E2
JT-active: E2
  (linear vibronic coupling allowed by symmetry; the Jahn-Teller theorem)
```

E2 and E3 of 10mm are active with E4, E4 with E2; `--jahn-teller B1 --pg 10mm`
prints `[B1 x B1] = A1` and `JT-active: none (a nondegenerate level has no
Jahn-Teller effect)`; in D10h, `[E1u x E1u] = A1g + E2g` and
`[E3g x E3g] = A1g + E4g`; in C10, `[E1 x E1] = A + E2`. Two levels give the
pseudo-Jahn-Teller coupling modes:

```bash
crystod-group --jahn-teller E1 E2 --pg 10mm
```

```
* Point group *
10mm

* Pseudo-Jahn-Teller coupling *
E1 x E2 = E1 + E3
symmetry-allowed coupling modes: E1 + E3
  (necessary condition only: a mode Q can mix the two levels when Gamma_Q
   occurs in the product; whether the mixing destabilizes the high-symmetry
   structure depends on the energy gap and the coupling strength, which
   symmetry does not give)
```

`--decompose` takes one character per column of `--table`, typed exactly
(`tau`, `2-2tau`, ...) or as decimals; the class lines that
`--ligand-field ORB --pg PG` prints, typed back, give its `* Result *`:

```bash
crystod-group --decompose --pg 10 --characters 2 2 2 2 2 2
```

```
* Point group *
10

* Reducible representation *
1E: 2
2C10: 2
2C5: 2
2C10^3: 2
2C5^2: 2
1C2: 2

* Result *
2(A)
```

`--multiplet` gives the terms of a configuration and, with `--orbital`, their
Coulomb energies. In 10mm the d shell is A1 + E1 + E2, E1 = d(xz, yz) and
E2 = d(x2-y2, xy):

```bash
crystod-group --multiplet "E1^2" --pg 10mm --orbital d
```

```
* Point group *
10mm

* Ligand-field splitting of the d orbital *
1(A1) + 1(E1) + 1(E2)

* Configuration *
(E1)^2

* Term Symbols *
(E1)^2 = ^3A2 + ^1A1 + ^1E2
check: 6 states = C(4,2) = 6

* Multiplet Energies (Racah parameters A, B, C; Coulomb part only) *
^3A2: A - 5B
^1A1: A + 7B + 4C
^1E2: A + B + 2C
(the one-electron / crystal-field part is an additive constant within the configuration)

* Ground-state Term Symbol (within this configuration) *
^3A2   (lowest for any B > 0, C > 0)
```

`(E2)^2` in 10mm gives `^3A2 + ^1A1 + ^1E4`, with `--orbital d` the energies
`A + 4B`, `A + 4B + 4C` and `A + 4B + 2C`; `(E3)^2` gives
`^3A2 + ^1A1 + ^1E4` and `(E4)^2` `^3A2 + ^1A1 + ^1E2`. In D10h
`(E1g)^2 = ^3A2g + ^1A1g + ^1E2g` and `(E2u)^2 = ^3A2g + ^1A1g + ^1E4g`; in
C10 `(E1)^2 = ^3A + ^1A + ^1E2`. With `--orbital f` the f shell of 10mm is
A1 + E1 + E2 + E3, each row once, so every configuration of these rows has
energies. `--visualize` (with `--orbital`) writes the term-state viewer
under the symbol without the slash: `--multiplet "E1g^2" --pg 10/mmm
--orbital d --visualize` writes `Multiplet_10mmm_E1g2.html`.
:::

:::{dropdown} Correlation to the subgroups (`--correlate`)

`--correlate --pg G --subgroup H` restricts every irrep of a decagonal point
group G to the subgroup type H (with `--spinor` also the double-valued rows,
section 02-33), crystallographic, pentagonal or decagonal, and
prints the blocks of the pentagonal point groups (section 02-23, dropdown
"Correlation to the subgroups"): one column for each inequivalent orientation
of H, the number of conjugate subgroups of each, and the note, which names the
tenfold axis. The subgroups are found from the elements of G, not from a
stored list. D10h has two sets of twofold axes in the plane, C2' and C2'',
and two sets of vertical mirror planes, so a pentagonal subgroup with twofold
axes or vertical mirrors comes in two orientations, named by one element of
its set, `2_x` (the C2' axes) or `2_y` (the C2'' axes), or, for 5m, `m_y` or
`m_x` (the planes sgv or sgd):

```bash
crystod-group --correlate --pg 10/mmm --subgroup -10m2
```

```
* Point group *
10/mmm (order 40)

* Subgroup *
-10m2 (order 20, index 2): 2 inequivalent orientations
  -10m2 (-10 || z, 2_x): 1 conjugate subgroup
  -10m2 (-10 || z, 2_y): 1 conjugate subgroup

* Correlation table *
irrep  -10m2 (-10 || z, 2_x)  -10m2 (-10 || z, 2_y)
A1g    A1'                    A1'
A2g    A2'                    A2'
B1g    A1''                   A2''
B2g    A2''                   A1''
E1g    E1''                   E1''
E2g    E2'                    E2'
E3g    E2''                   E2''
E4g    E1'                    E1'
A1u    A1''                   A1''
A2u    A2''                   A2''
B1u    A1'                    A2'
B2u    A2'                    A1'
E1u    E1'                    E1'
E2u    E2''                   E2''
E3u    E2'                    E2'
E4u    E1''                   E1''

note: x, y, z are the Cartesian axes of the table of 10/mmm (the tenfold axis
      along z); 2_d is the twofold rotation about d, m_d the mirror normal to
      d; the symbols of H are those of the table of -10m2 (crystod-group
      --table --pg -10m2).
```

-10m2 (2_x) holds the C2' axes and the planes sgv of 10/mmm, the setting of
the table of -10m2 itself; -10m2 (2_y) holds the C2'' axes and the planes sgd.
The two columns differ only in the B rows: B1 is +1 on C2' and -1 on C2''. The
crystallographic types with several orientations are named by their axes, as
for the 32 groups:

```bash
crystod-group --correlate --pg 10/mmm --subgroup 2
```

```
* Point group *
10/mmm (order 40)

* Subgroup *
2 (order 2, index 20): 3 inequivalent orientations
  2 (2 || z): 1 conjugate subgroup
  2 (2 || x): 5 conjugate subgroups
  2 (2 || y): 5 conjugate subgroups

* Correlation table *
irrep  2 (2 || z)  2 (2 || x)  2 (2 || y)
A1g    A           A           A
A2g    A           B           B
B1g    B           A           B
B2g    B           B           A
E1g    2 B         A + B       A + B
E2g    2 A         A + B       A + B
E3g    2 B         A + B       A + B
E4g    2 A         A + B       A + B
A1u    A           A           A
A2u    A           B           B
B1u    B           A           B
B2u    B           B           A
E1u    2 B         A + B       A + B
E2u    2 A         A + B       A + B
E3u    2 B         A + B       A + B
E4u    2 A         A + B       A + B

note: x, y, z are the Cartesian axes of the table of 10/mmm (the tenfold axis
      along z); 2_d is the twofold rotation about d, m_d the mirror normal to
      d; the symbols of H are those of phonopy's table of H.
```

A subgroup mmm is C2 about z with one C2' axis (along x) and the C2'' axis
perpendicular to it (along y); the class list names them as the 32-group
engine does:

```bash
crystod-group --correlate --pg 10/mmm --subgroup mmm
```

```
* Point group *
10/mmm (order 40)

* Subgroup *
mmm (order 8, index 5): 1 inequivalent orientation
  mmm (2 || z): 5 conjugate subgroups; C2x = 2_x; C2y = 2_y

* Correlation table *
irrep  mmm (2 || z)
A1g    Ag
A2g    B1g
B1g    B3g
B2g    B2g
E1g    B2g + B3g
E2g    Ag + B1g
E3g    B2g + B3g
E4g    Ag + B1g
A1u    Au
A2u    B1u
B1u    B3u
B2u    B2u
E1u    B2u + B3u
E2u    Au + B1u
E3u    B2u + B3u
E4u    Au + B1u

note: x, y, z are the Cartesian axes of the table of 10/mmm (the tenfold axis
      along z); 2_d is the twofold rotation about d, m_d the mirror normal to
      d; the symbols of H are those of phonopy's table of H with its classes
      as listed under * Subgroup * (B1/B2/B3 follow them).
```

How to read the output:

- **Orientations.** The directions are the Cartesian axes of the setting of
  the tables (dropdown "Symbols, aliases and the setting"): the tenfold axis
  along z, one C2' along x, one C2'' along y, sgv containing x (normal y,
  `m_y`), sgd containing y (normal x, `m_x`), sgh the xy plane (`m_z`). A
  subgroup type with one orientation is named by its axis, `10mm (10 || z)`,
  `-10 (-10 || z)`, `5 (5 || z)`; a pentagonal type with two orientations adds
  one element of its set, `52 (5 || z, 2_x)` and `52 (5 || z, 2_y)`,
  `5m (5 || z, m_y)` and `5m (5 || z, m_x)`, `-5m (-5 || z, 2_x)` and
  `-5m (-5 || z, 2_y)`, `-10m2 (-10 || z, 2_x)` and `-10m2 (-10 || z, 2_y)`;
  the crystallographic types are named as for the 32 groups, `2 (2 || x)`,
  `m (m_y)`, `2/m (2 || y)`, `mm2 (2 || x): ...; sgvxz = m_z; sgvyz = m_y`.
  The columns come with the z orientation first, then the C2' / sgv set, then
  the C2'' / sgd set.
- **Rows.** For a crystallographic H the symbols are those of phonopy's
  table of H; for a pentagonal or decagonal H they are the rows of
  `--table --pg H`, a pair row of 10, 10/m, 5, -5 and -10 once per pair.
- **Subgroup types and conjugates.** The numbers of conjugate subgroups, as
  `* Subgroup *` prints them (several numbers: one per orientation, in column
  order); all 76 subgroups of 10/mmm fall into the 32 conjugacy classes of
  the last row:

| G | subgroup types (number of conjugate subgroups) |
|---|---|
| `10` | `1` (1), `2` (1), `5` (1), `10` (1) |
| `10/m` | `1` (1), `-1` (1), `2` (1), `m` (1), `2/m` (1), `5` (1), `-5` (1), `-10` (1), `10` (1), `10/m` (1) |
| `1022` | `1` (1), `2` (1 + 5 + 5), `222` (5), `5` (1), `52` (1 + 1), `10` (1), `1022` (1) |
| `10mm` | `1` (1), `2` (1), `m` (5 + 5), `mm2` (5), `5` (1), `5m` (1 + 1), `10` (1), `10mm` (1) |
| `10/mmm` | `1` (1), `-1` (1), `2` (1 + 5 + 5), `m` (1 + 5 + 5), `2/m` (1 + 5 + 5), `222` (5), `mm2` (5 + 5 + 5), `mmm` (5), `5` (1), `-5` (1), `52` (1 + 1), `5m` (1 + 1), `-5m` (1 + 1), `-10` (1), `-10m2` (1 + 1), `10` (1), `10/m` (1), `1022` (1), `10mm` (1), `10/mmm` (1) |

Further tables, as `--correlate` prints them (one column per orientation where
there are two; the B rows exchange their images between the columns):

| `10/mmm` | `10mm` | `-5m` (2_x) | `-5m` (2_y) | `10/m` | | `1022` | `52` (2_x) | `52` (2_y) |
|---|---|---|---|---|---|---|---|---|
| A1g | A1 | A1g | A1g | Ag | | A1 | A1 | A1 |
| A2g | A2 | A2g | A2g | Ag | | A2 | A2 | A2 |
| B1g | B2 | A1g | A2g | Bg | | B1 | A1 | A2 |
| B2g | B1 | A2g | A1g | Bg | | B2 | A2 | A1 |
| E1g | E1 | E1g | E1g | E1g | | E1 | E1 | E1 |
| E2g | E2 | E2g | E2g | E2g | | E2 | E2 | E2 |
| E3g | E3 | E2g | E2g | E3g | | E3 | E2 | E2 |
| E4g | E4 | E1g | E1g | E4g | | E4 | E1 | E1 |
| A1u | A2 | A1u | A1u | Au | | | | |
| A2u | A1 | A2u | A2u | Au | | | | |
| B1u | B1 | A1u | A2u | Bu | | | | |
| B2u | B2 | A2u | A1u | Bu | | | | |
| E1u | E1 | E1u | E1u | E1u | | | | |
| E2u | E2 | E2u | E2u | E2u | | | | |
| E3u | E3 | E2u | E2u | E3u | | | | |
| E4u | E4 | E1u | E1u | E4u | | | | |

10/mmm to 1022 drops g and u (`A1g` and `A1u` give `A1`); 10mm to 5m reads as
1022 to 52 (`5m (5 || z, m_y)`: B1 A1, B2 A2; `m_x`: B1 A2, B2 A1); 10 to 5
gives `A A`, `B A`, `E1 E1`, `E2 E2`, `E3 E2`, `E4 E1`; 10/m to -10 gives
`Ag A'`, `Bg A''`, `E1g E1''`, `E2g E2'`, `E3g E2''`, `E4g E1'`, `Au A''`,
`Bu A'`, `E1u E1'`, `E2u E2''`, `E3u E2'`, `E4u E1''`.

A decagonal `--subgroup` of a crystallographic point group is refused:

```bash
crystod-group --correlate --pg 6/mmm --subgroup 10mm
```

```
ERROR: 10mm is not a subgroup of 6/mmm: it is a decagonal point group (a tenfold axis),
  which no crystallographic point group contains.
```

A type that is not a subgroup of a decagonal G, and a decagonal type under
235, m-3-5 or a pentagonal G, gets the list of the subgroup types (exit
status 1):

```
ERROR: 4 is not a subgroup of 10mm (its subgroup types: 1, 2, m, mm2, 5, 5m, 10, 10mm).
```

With a decagonal G these commands take 0.1 to 0.3 s on an Apple M3 Ultra
(the refusal under 6/mmm about 0.6 s).
:::

:::{dropdown} Isotropy subgroups (`--isotropy`)

`--isotropy --pg PG --irrep IR` (section 02-12) lists the isotropy subgroups
of an order parameter of one irrep; with `--invariants` it prints the Landau
condition and the invariant polynomials up to degree 4, or `--degree N` up to
6. The quadrupolar (nematic) order parameter E2g of D10h:

```bash
crystod-group --isotropy --pg 10/mmm --irrep E2g
```

```
* Point group *
10/mmm

* Irrep *
E2g: order parameter dimension 2

* Basis of the order parameter *
E2g: [x^2 - y^2, xy]

* Order parameter directions and isotropy subgroups *
irrep            subgroup  order  index
E2g(a,0)         mmm       8      5
E2g(a,b)         2/m       4      10
```

```bash
crystod-group --isotropy --pg 10/mmm --irrep E2g --invariants --degree 6
```

```
* Point group *
10/mmm

* Irrep *
E2g: order parameter dimension 2
  Landau condition: satisfied (no cubic invariant)
  -> a continuous transition is allowed

* Basis of the order parameter *
E2g: [x^2 - y^2, xy]

* Invariant polynomials (degree <= 6) *
Order-parameter components: (Q1, Q2), in the order of the basis of the order parameter
degree 2: 1 invariant
  I2_1 = Q1^2 + 1/4*Q2^2
degree 3: none
degree 4: 1 invariant (1 from lower degrees, 0 new)
  I2_1^2
degree 5: 1 invariant
  I5_1 = Q1^5 - 5/2*Q1^3*Q2^2 + 5/16*Q1*Q2^4
degree 6: 1 invariant (1 from lower degrees, 0 new)
  I2_1^3
Numbers of invariants checked against the Molien series.
```

E2g has no cubic invariant (in a hexagonal group the quadrupole of the plane
has one) and its first anisotropic invariant has degree 5: with
Q2 = 2 q2, I5_1 = Re (Q1 + i q2)^5, the five-state clock term. The weights
1 and 1/4 of I2_1 come from the basis x^2 - y^2, xy, which is not
orthonormal. The other two-dimensional rows of D10h:

| irrep (basis) | rows (direction, subgroup, order, index) |
|---|---|
| E1u ([x, y]) | (a,0) mm2 4 10; (0,a) mm2 4 10; (a,b) m 2 20 |
| E1g ([xz, yz]) | (0,a) 2/m 4 10; (a,0) 2/m 4 10; (a,b) -1 2 20 |
| E2u ([x^2 z - y^2 z, xyz]) | (0,a) 222 4 10; (a,0) mm2 4 10; (a,b) 2 2 20 |

The one-dimensional rows give A2g -> 10/m, A1u -> 1022, A2u -> 10mm, B1g and
B2g -> -5m (in its two orientations), B1u and B2u -> -10m2, each of order 20
and index 2. In 10mm, E1 gives m, m (index 10 each: the two sets of mirror
planes) and 1; in 10, E1 gives 1 (index 10) and E2 gives 2 (index 5). Rows
are sorted by the index, then by the type (in the order of section 02-12),
then in the column order of `--correlate`: in E2u of 10/mmm 222 comes before
mm2, and in E1g of 10/mmm (0,a) = yz, fixed by 2/m with the axis along x,
comes before (a,0). The
invariants of E1u up to degree 6 are 1, 0, 1, 0, 1 in the degrees 2 to 6, as
for E2g. A crystallographic point group such as 6/mmm gets the table of
`--parent` for its reference space group (section 02-11).
:::

:::{dropdown} Tensors and cosets (`--tensor`, `--coset`)

`--tensor KIND --pg PG` (section 02-24) takes every KIND and Jahn symbol for
the decagonal point groups and prints the blocks of the 32 groups; the
`* Point group *` block names the Hermann-Mauguin system, `decagonal` (as for
-10 and -10m2), the Laue class (10/m for 10 and 10/m, 10/mmm for 1022, 10mm
and 10/mmm) and every axis of the group, the in-plane ones by their azimuth in
degrees:

```bash
crystod-group --tensor elastic --pg 10/mmm
```

```
* Point group *
  10/mmm (D10h), order 40, decagonal, Laue class 10/mmm, centrosymmetric
  source: point group 10/mmm
  axes: z along the tenfold axis (the setting of --table)
  10 || z
  2 || x, y, (cos 18, sin 18, 0), (cos 36, sin 36, 0), (cos 54, sin 54, 0), (cos 72, sin 72, 0),
       (cos 108, sin 108, 0), (cos 126, sin 126, 0), (cos 144, sin 144, 0), (cos 162, sin 162, 0)
  m perpendicular to x, y, z, (cos 18, sin 18, 0), (cos 36, sin 36, 0), (cos 54, sin 54, 0),
                     (cos 72, sin 72, 0), (cos 108, sin 108, 0), (cos 126, sin 126, 0),
                     (cos 144, sin 144, 0), (cos 162, sin 162, 0)
  -1 (inversion)

* Tensor *
  kind: elastic stiffness c_ijkl, sigma_ij = c_ijkl e_kl
  Jahn symbol: [[V2]2] (polar, time-reversal even)
  rank: 4
  intrinsic symmetry: symmetric in (ij); symmetric in (kl); symmetric under the exchange of the index groups (ij), (kl)
  matrix notation: L = 1..6 for the index pairs 11, 22, 33, 23, 13, 12 (tensor components, no factors)

* Independent components *
  5: c11, c12, c13, c33, c44

* Matrix form *
c  1    2    3    4    5    6
1  c11  c12  c13  0    0    0
2  c12  c11  c13  0    0    0
3  c13  c13  c33  0    0    0
4  0    0    0    c44  0    0
5  0    0    0    0    c44  0
6  0    0    0    0    0    (c11-c12)/2

* Relations *
  c22 = c11
  c23 = c13
  c55 = c44
  c66 = (c11-c12)/2
  every other component is zero
```

Up to rank 5 a tenfold axis, like a sixfold one, acts as an axis of infinite
order on a tensor (theory section), so the forms of 10, 10/m, 1022, 10mm and
10/mmm are those of 6, 6/m, 622, 6mm and 6/mmm: 5 elastic constants with
c66 = (c11 - c12)/2, and the piezoelectric d14, d15, d31, d33 in 10, d14 in
1022 and d15, d31, d33 in 10mm. At rank 6 the two differ. The numbers of
independent components (the same for the hexagonal groups in the order 6,
6/m, 622, 6mm, 6/mmm, except `[V6]`, where these have 6, 6, 5, 5, 5):

| KIND | 10 | 10/m | 1022 | 10mm | 10/mmm |
|---|---|---|---|---|---|
| dielectric `[V2]` | 2 | 2 | 2 | 2 | 2 |
| pyroelectric `V` | 1 | 0 | 0 | 1 | 0 |
| piezoelectric `V[V2]` | 4 | 0 | 1 | 3 | 0 |
| elastic, compliance `[[V2]2]` | 5 | 5 | 5 | 5 | 5 |
| gyration `e[V2]` | 2 | 0 | 2 | 0 | 0 |
| `eV` | 1 | 1 | 0 | 0 | 0 |
| `[V3]` | 2 | 0 | 0 | 2 | 0 |
| `[V4]` | 3 | 3 | 3 | 3 | 3 |
| `[V5]` | 3 | 0 | 0 | 3 | 0 |
| `[V6]` | 4 | 4 | 4 | 4 | 4 |
| `V3` | 7 | 0 | 3 | 4 | 0 |

A time-odd Jahn symbol (`aV`, `a[V2]`, ...) is forbidden in the non-magnetic
point group, and `* Relations *` names its grey group (`10mm1'`), as for the
32 groups. `--tensor phason-elastic` and
`--tensor phonon-phason` give the generalized elasticity of a decagonal
quasicrystal (`--tensor phason-elastic --pg 10/mmm`: three phason elastic
constants, one phonon-phason coupling constant;
[section 02-36](#02-36-generalized-elasticity-of-the-quasicrystals-with-a-quasiperiodic-plane---tensor-phason-elastic-phonon-phason)).

`--coset --pg G --subgroup H` (section 02-24-C) takes every subgroup type of
`--correlate`; with several orientations H is the first of them, and the
output says so:

```bash
crystod-group --coset --pg 10/mmm --subgroup -10m2
```

```
* Groups *
 G = 10/mmm (order 40)
 H = -10m2 (order 20)
 H is -10m2 (-10 || z, 2_x), the first of the 2 inequivalent orientations of --correlate

* Coset decomposition G = sum_i g_i H *
 index [G:H] = 2
 coset 1 (representative: E):
   { E, C5#1, C5#2, C5^2#1, C5^2#2, C2'#1, C2'#2, C2'#3, C2'#4, C2'#5, S5#1, S5#2, S5^3#1, S5^3#2,
     sgh, sgv#1, sgv#2, sgv#3, sgv#4, sgv#5 }
 coset 2 (representative: C10#1):
   { C10#1, C10^3#1, C10#2, C2, C10^3#2, C2''#1, C2''#2, C2''#3, C2''#4, C2''#5, S10#1, S10^3#2,
     S10^3#1, i, S10#2, sgd#2, sgd#3, sgd#4, sgd#5, sgd#1 }
```

`--coset --pg 10/mmm --subgroup mmm` has the index 5, `--pg 10mm --subgroup 5m`
the index 2 and `--pg 10 --subgroup 2` the index 5.
:::

:::{dropdown} Bethe notation

The labels in the brackets follow the rule of the pentagonal point groups, a
convention of CrystOD: the rows are numbered GM1, GM2, ... in printed order; a
pair of complex-conjugate irreps takes two consecutive numbers in one label
(`GM3GM4`, `-GM11/-GM12`); the double-valued rows continue the numbers, with
the leading `-`; `+` and `-` appear only in 10/m and 10/mmm, the groups with
the inversion, where a g row and its u row share the number.

| point group | single-valued rows | double-valued rows |
|---|---|---|
| `10` | A GM1, B GM2, E1 GM3GM4, E2 GM5GM6, E3 GM7GM8, E4 GM9GM10 | E1/2 -GM11/-GM12, E3/2 -GM13/-GM14, E5/2 -GM15/-GM16, E7/2 -GM17/-GM18, E9/2 -GM19/-GM20 |
| `10/m` | Ag GM1+, Bg GM2+, E1g GM3+GM4+, E2g GM5+GM6+, E3g GM7+GM8+, E4g GM9+GM10+ (u: -) | E1/2g -GM11+/-GM12+ ... E9/2g -GM19+/-GM20+ (u: -) |
| `1022`, `10mm` | A1 GM1, A2 GM2, B1 GM3, B2 GM4, E1 GM5, E2 GM6, E3 GM7, E4 GM8 | E1/2 -GM9, E3/2 -GM10, E5/2 -GM11, E7/2 -GM12, E9/2 -GM13 |
| `10/mmm` | A1g GM1+ ... E4g GM8+ (u: -) | E1/2g -GM9+ ... E9/2g -GM13+ (u: -) |

The single-valued labels are irrep input of `--product`, `--jahn-teller`,
`--multiplet` and `--isotropy`, a pair label only as a whole (`GM3GM4` of 10
is E1).
:::

:::{dropdown} Comparison with the published tables

The character tables of C10, C10h, D10, C10v and D10h in Gernot Katzer's
online collection of character tables were read and compared with the
output; no second printed table of these groups was found, and Volume A of
International Tables for Crystallography could not be read. The comparison:

- **Classes and their order** agree: E, 2C10, 2C5, 2C10^3, 2C5^2, C2, 5C2',
  5C2'', i, 2S10, 2S5, 2S10^3, 2S5^3, sgh, 5sgv, 5sgd for D10h (the collection
  labels 2S5^3 as 2S5^2, see the table below), and the same subsets for the
  other four.
- **Axes.** The collection puts one C2' along x and one C2'' along y, sgv
  through the xz plane and sgd through the yz plane, the setting of CrystOD.
- **Rows** have the same names in the same order (A1, A2, B1, B2, E1 to E4,
  g before u), B1 with +1 on C2' (D10) and on sgv (C10v).
- **Characters.** All 564 entries of the five tables agree once the decimals
  1.6180 and 0.6180 are read as tau and tau - 1.
- **Basis functions.** Each of the 240 polynomials of the collection's
  lists (up to degree 6, a pair counted as two) lies in the span of the
  functions that `--generate-basis` prints for the same row at its degree,
  and in no other row (an exact check with sympy; the rotations Rx, Ry, Rz
  were not compared). B1u of D10h, for example, is listed as
  x(x^2 - (5 + 2 sqrt 5) y^2)(x^2 - (5 - 2 sqrt 5) y^2), which expands to
  `x^5 - 10 x^3 y^2 + 5 xy^4`.

The differences are of naming and layout:

| collection | CrystOD |
|---|---|
| the class {i C10, i C10^-1} of C10h and D10h is labelled 2S5^2 | S5^3, the label of the rotoreflections by +-144 deg in the collection's own C5h and D5h tables |
| decimals, 1.6180 and 0.6180 | `tau`, `tau-1`, exact |
| C10 and C10h: each complex pair is one row marked with an asterisk | one row named E1 ... E4 with a pair label (`E1 [GM3GM4]`) |
| factored polynomials | expanded polynomials with integer coefficients |
| no double group | the double groups of `--spinor` (not compared) |

M. Hecker, A. Rastogi, D. F. Agterberg and R. M. Fernandes, arXiv:2402.17657,
treat the nematic order of D10h: their symmetrized squares
[E2g x E2g] = A1g + E4g and [E1g x E1g] = A1g + E2g agree with
`--product --symmetric`, the fifth-order invariant of their in-plane doublet
with the degree-5 invariant of `--isotropy --irrep E2g --invariants`, and
their residual groups D2h (E2g) and C2h (E1g) with the one-parameter rows mmm
and 2/m of `--isotropy`. No printed correlation table of these groups was
found; the correlations are checked by the program's own restriction of
characters and by an independent float64 computation in the tests.
:::

:::{dropdown} What is not available

`--spinor` with a mode other than `--table --point-group` and
`--ligand-field` (refused for all point groups, section 02-14), the
axial-vector components `Rx`, `Ry`, `Rz` in `--basis`, `--tensor` with
`-c POSCAR` or `--sg` (a crystal structure has no tenfold point group), and the
MCP server, whose tools serve the 32 crystallographic point groups.
`crystod-mol` takes a molecule whose point group is one of the five decagonal
point groups (C10, C10h, D10, C10v, D10h) with these tables
([07-06](crystod-mol.md#07-06-molecules-and-clusters-with-a-tenfold-axis)),
and a molecule of the other axial point groups up to an 18-fold axis (an
eightfold, twelvefold or sevenfold axis, D10d, S20) with the tables of
sections 02-26 and 02-27
([07-07](crystod-mol.md#07-07-molecules-and-clusters-with-a-7--to-18-fold-axis)).

A decagonal point group is a subgroup of no crystallographic point group
(dropdown "Correlation to the subgroups"), and of neither 235 nor m-3-5, which
have no tenfold rotation.
:::

:::{dropdown} From Python (`crystod.group`)

The functions of `crystod.group` that serve the pentagonal point groups take
the five symbols and their aliases with the same return shapes (dropdown "From
Python" of section 02-23): `get_character_table` (`"family": "pentagonal"`
for all twelve pentagonal and decagonal point groups, the characters as
floats), `icosahedral_irreps`, `double_group_table`, `double_group_table_text`,
`icosahedral_generate_basis_text`, `icosahedral_degree_decomposition`, the
functions behind `--product`, `--ligand-field` (with `multiplet_levels` and
`crystal_field_parameter_count`), `--jahn-teller`, `--decompose`,
`--multiplet` and `--correlate`, and `isotropy_subgroups`,
`irrep_invariants`, `tensor_form`, `raman_forms` and `point_group_cosets`.
`isotropy_subgroups` reads a string of digits from 1 to 230 as a space group:
`"10"` is P2/m there, so the point group 10 is written `"C10"`; `"1022"` is
not a space-group number and is the point group. Every other function raises
`ValueError` naming itself
(`icosahedral_classes is not yet supported for the decagonal point groups.`).

```python
>>> from crystod import group
>>> ct = group.get_character_table("10/mmm")
>>> ct["family"], ct["schoenflies"]
('pentagonal', 'D10h')
>>> ct["class_sizes"]
{'E': 1, 'C10': 2, 'C5': 2, 'C10^3': 2, 'C5^2': 2, 'C2': 1, "C2'": 5, "C2''": 5, 'i': 1, 'S10': 2, 'S5': 2, 'S10^3': 2, 'S5^3': 2, 'sgh': 1, 'sgv': 5, 'sgd': 5}
>>> group.icosahedral_irreps("10")
[('A', 'GM1', 1), ('B', 'GM2', 1), ('E1', 'GM3GM4', 2), ('E2', 'GM5GM6', 2), ('E3', 'GM7GM8', 2), ('E4', 'GM9GM10', 2)]
>>> group.double_group_table("1022")["characters"]["E1/2"]
('2', '-2', 'sqrt(2+tau)', '-sqrt(2+tau)', 'tau', '-tau', 'sqrt(3-tau)', '-sqrt(3-tau)', 'tau-1', '1-tau', '0', '0', '0')
>>> group.icosahedral_shell_decomposition("10/mmm", 5)
{'A2u': 1, 'B1u': 1, 'B2u': 1, 'E1u': 1, 'E2u': 1, 'E3u': 1, 'E4u': 1}
>>> group.double_group_product("10mm", "B1")
{'E9/2': 1}
>>> group.multiplet_levels("10mm", "15/2")
{'E1/2': 1, 'E3/2': 1, 'E5/2': 2, 'E7/2': 2, 'E9/2': 2}
>>> group.jahn_teller_modes("10mm", "E1").active
{'E2': 1}
>>> table = group.correlation_table("10/mmm", "-10m2")
>>> [label for label, rotations in table.orientations], table.conjugates
(['-10m2 (-10 || z, 2_x)', '-10m2 (-10 || z, 2_y)'], [1, 1])
>>> table.rows["B1g"]
[[("A1''", 1)], [("A2''", 1)]]
>>> [(r["subgroup"], r["index"]) for r in group.isotropy_subgroups("10/mmm", "E2g")]
[('mmm', 5), ('2/m', 10)]
>>> [(r["subgroup"], r["index"]) for r in group.isotropy_subgroups("C10", "E2")]
[('2', 5)]
>>> [(r["name"], r["new"]) for r in group.irrep_invariants("10/mmm", "E2g", 6)]
[('I2_1', True), ('I2_1^2', False), ('I5_1', True), ('I2_1^3', False)]
>>> group.tensor_form("10mm", "piezoelectric").independent
('d15', 'd31', 'd33')
>>> group.point_group_cosets("10/mmm", "mmm").index
5
>>> try:
...     group.icosahedral_classes("10/mmm")
... except ValueError as error:
...     print(f"ValueError: {error}")
...
ValueError: icosahedral_classes is not yet supported for the decagonal point groups.
```
:::

## 02-26. Octagonal and dodecagonal point groups (`--point-group 8`, ..., `12/mmm`)

*Example directory: `example/02-26_octagonal_dodecagonal_point_groups` (testsuite section 02-26)*

`--table --point-group` prints the character tables of the seven octagonal
point groups, the point groups with an eightfold rotation or rotoinversion
axis: `8` (C8), `-8` (S8), `8/m` (C8h), `822` (D8), `8mm` (C8v), `-82m`
(D4d) and `8/mmm` (D8h), and of the seven dodecagonal point groups, those
with a twelvefold axis: `12` (C12), `-12` (S12), `12/m` (C12h), `1222`
(D12), `12mm` (C12v), `-122m` (D6d) and `12/mmm` (D12h). They are the point
symmetries of octagonal and dodecagonal quasicrystals and of molecules and
clusters with such an axis. Like the pentagonal and the decagonal point
groups of sections 02-23 and 02-25 they are not crystallographic; CrystOD
builds them with the same exact engine and writes every character exactly,
with `sqrt(2)` in the octagonal and `sqrt(3)` in the dodecagonal point
groups. The modes take the options and print the display format of the
decagonal point groups: `--table` (with or without `--spinor`), `--basis` and
`--generate-basis` (orders 1 to 15), `--product`, `--ligand-field` (with
`--spinor`, and the J multiplets `J=15/2`, `f9`), `--jahn-teller`,
`--decompose`, `--multiplet` and `--tensor`, and `--isotropy` (with
`--invariants`) gives the isotropy subgroups of their irreps in the form of
the fivefold groups (section 02-29). `--correlate` (with `--spinor`) and
`--coset` serve them in the format of the decagonal point groups, with every
subgroup type in every inequivalent orientation (section 02-35). Each mode
of this section is in a dropdown below.

```{seealso}
**Theory:** [Octagonal and dodecagonal point groups](theory-representations.md#octagonal-and-dodecagonal-point-groups):
the setting and the generators, the rule i C(phi) = sgh C(phi + pi) behind
the names of the improper classes, the characters 2 cos(2 pi k m / n), the
groups -8, -82m, -12, -122m and the powers of S = sgh C_n, the double groups
with 2 cos(pi/8) = sqrt(2+sqrt(2)) and 2 cos(pi/12) = sqrt(2+sqrt(3)), the
rules k mod n (basis functions) and m mod n (shells, J multiplets), and why
every tensor up to rank 6 has the form of the decagonal point groups.
```

| Input | Command | Output |
|---|---|---|
| an octagonal or dodecagonal point group | `crystod-group --table --point-group 8/mmm` | terminal: the exact character table, in the parts `proper classes:` and `improper classes:` |
| the same with the double group | `crystod-group --table --point-group 8mm --spinor` | terminal: the character table and the double-group table (dropdown "The double group and the nested square roots") |
| a Schoenflies symbol or another alias | `crystod-group --table --point-group D4d` | terminal: the table of -82m, under the symbol as typed |
| point group and functions or orders | `crystod-group --basis x y z --point-group -82m`, `crystod-group --generate-basis --point-group 8/mmm [--order N ...]` | terminal: the functions sorted by irrep (orders 1 to 15; dropdown "Basis functions") |
| point group and irreps, or a shell | `crystod-group --product E1 E1 --point-group 822 [--symmetric] [--antisymmetric]`, `crystod-group --ligand-field f --point-group 8/mmm [--spinor]`, `crystod-group --ligand-field J=15/2 --point-group 1222` | terminal: the product, the splitting of the shell, the levels of a J multiplet (dropdown "Direct products, ligand-field levels and J multiplets") |
| point group and a level, characters or a configuration | `crystod-group --jahn-teller E2 --point-group 8mm`, `crystod-group --decompose --point-group 822 --characters 3 0.414 1 -2.414 -1 1 -1`, `crystod-group --multiplet "E2^2" --point-group 8mm --orbital d` | terminal: the Jahn-Teller modes, the irreps of the representation, the terms and their Coulomb energies (dropdown "Jahn-Teller modes, decomposition and multiplets") |
| point group and a tensor KIND | `crystod-group --tensor elastic --point-group 8/mmm` | terminal: the blocks of `--tensor` (dropdown "Tensors") |
| point group and a subgroup type | `crystod-group --correlate --point-group 8/mmm --subgroup 4/mmm [--spinor]`, `crystod-group --coset --point-group 8/mmm --subgroup 4/mmm` | terminal: the correlation table, one column per inequivalent orientation, or the cosets (section 02-35) |

```bash
crystod-group --table --pg 8/mmm
```

```
* Point group *
8/mmm

* Character Table *
proper classes:
irrep        E(1)     C8(2)  C4(2)   C8^3(2)  C2(1)  C2'(4)  C2''(4)
 A1g [GM1+]     1         1      1         1      1       1        1
 A2g [GM2+]     1         1      1         1      1      -1       -1
 B1g [GM3+]     1        -1      1        -1      1       1       -1
 B2g [GM4+]     1        -1      1        -1      1      -1        1
 E1g [GM5+]     2   sqrt(2)      0  -sqrt(2)     -2       0        0
 E2g [GM6+]     2         0     -2         0      2       0        0
 E3g [GM7+]     2  -sqrt(2)      0   sqrt(2)     -2       0        0
 A1u [GM1-]     1         1      1         1      1       1        1
 A2u [GM2-]     1         1      1         1      1      -1       -1
 B1u [GM3-]     1        -1      1        -1      1       1       -1
 B2u [GM4-]     1        -1      1        -1      1      -1        1
 E1u [GM5-]     2   sqrt(2)      0  -sqrt(2)     -2       0        0
 E2u [GM6-]     2         0     -2         0      2       0        0
 E3u [GM7-]     2  -sqrt(2)      0   sqrt(2)     -2       0        0
improper classes:
irrep        i(1)     S8(2)  S4(2)   S8^3(2)  sgh(1)  sgv(4)  sgd(4)
 A1g [GM1+]     1         1      1         1       1       1       1
 A2g [GM2+]     1         1      1         1       1      -1      -1
 B1g [GM3+]     1        -1      1        -1       1       1      -1
 B2g [GM4+]     1        -1      1        -1       1      -1       1
 E1g [GM5+]     2  -sqrt(2)      0   sqrt(2)      -2       0       0
 E2g [GM6+]     2         0     -2         0       2       0       0
 E3g [GM7+]     2   sqrt(2)      0  -sqrt(2)      -2       0       0
 A1u [GM1-]    -1        -1     -1        -1      -1      -1      -1
 A2u [GM2-]    -1        -1     -1        -1      -1       1       1
 B1u [GM3-]    -1         1     -1         1      -1      -1       1
 B2u [GM4-]    -1         1     -1         1      -1       1      -1
 E1u [GM5-]    -2   sqrt(2)      0  -sqrt(2)       2       0       0
 E2u [GM6-]    -2         0      2         0      -2       0       0
 E3u [GM7-]    -2  -sqrt(2)      0   sqrt(2)       2       0       0
```

How to read the output:

- `* Point group *` echoes the symbol as typed: `--pg D8h` and
  `--pg 8/m2/m2/m` print this table under `D8h` and `8/m2/m2/m`.
- **Two parts.** In one piece the table of 8/mmm would be wider than 100
  columns, so it is printed in the parts `proper classes:` and
  `improper classes:`, each with the row labels, as the table of 10/mmm.
  12/m and 12/mmm are printed in the same two parts; the other eleven tables,
  8/m included, fit in one piece.
- **Columns.** The 14 classes of D8h with their sizes: E; C8, C4, C8^3, the
  rotations by +-45, +-90 and +-135 deg about the eightfold axis z; C2, the
  rotation by 180 deg about z; C2', the four twofold axes in the xy plane at
  the azimuths 0, 45, 90 and 135 deg (one along x, one along y), and C2'', the
  four at 22.5, 67.5, 112.5 and 157.5 deg; i; S8, S4, S8^3, the
  rotoreflections sgh C(phi) by +-45, +-90 and +-135 deg; sgh, the xy plane;
  sgv, the four vertical mirror planes that contain a C2' axis (the xz and the
  yz plane are two of them), and sgd, the four that contain a C2'' axis. An
  improper class is named by the operation itself: i C8 lies in S8^3, i C4 in
  S4, i C8^3 in S8, i C2 is sgh, and, unlike 10/mmm, sgv = i C2' and
  sgd = i C2'' (theory section).
- **Entries.** The characters are exact: `sqrt(2)` = 2 cos 45 deg =
  1.414... and `-sqrt(2)` = 2 cos 135 deg; never decimals. The dodecagonal
  tables have `sqrt(3)` = 2 cos 30 deg, `-sqrt(3)` and integers.
- **Rows.** A and B are the one-dimensional irreps with the character +1 and
  -1 on C8, the index 1 or 2 the sign on C2' (on sgv in 8mm); E1, E2 and E3
  are two-dimensional, Ek with the character 2 cos(45 k m deg) on C8^m, so E1
  is the irrep of (x, y); g and u give the sign under i. The order is A1, A2,
  B1, B2, E1 to E3, the g rows first, then the u rows. B1g and B2g are +1 on
  sgh = i C2 (C2 = C8^4), where 10/mmm has -1.
- **Bethe notation.** The brackets hold GM1+ ... GM7+ for the g rows and
  GM1- ... GM7- for the u rows, by the rule of the pentagonal and decagonal
  point groups (dropdown "Bethe notation"). `--product`, `--jahn-teller` and
  `--multiplet` read them as input: `--product GM5- GM5- --pg 8/mmm` is
  `--product E1u E1u`.

The other thirteen groups have the same kind of table (dropdowns "The other
tables" and "The groups -8, -82m, -12 and -122m"); 12/mmm has 18 classes
and the rows A1, A2, B1, B2, E1 to E5 with g and u. A run takes about 0.2 s
on an Apple M3 Ultra, as `--table --pg 10/mmm` does.

:::{dropdown} Symbols, aliases and the setting

| group | order | `--pg` symbol | also accepted | irreps |
|---|---|---|---|---|
| C8 | 8 | `8` | `C8` | A, B, E1, E2, E3 |
| S8 | 8 | `-8` | `S8` | A, B, E1, E2, E3 |
| C8h | 16 | `8/m` | `C8h` | Ag, Bg, E1g, E2g, E3g, Au, Bu, E1u, E2u, E3u |
| D8 | 16 | `822` | `D8` | A1, A2, B1, B2, E1, E2, E3 |
| C8v | 16 | `8mm` | `C8v` | A1, A2, B1, B2, E1, E2, E3 |
| D4d | 16 | `-82m` | `-8m2`, `D4d` | A1, A2, B1, B2, E1, E2, E3 |
| D8h | 32 | `8/mmm` | `8/m2/m2/m`, `D8h` | A1g, A2g, B1g, B2g, E1g, E2g, E3g, A1u, A2u, B1u, B2u, E1u, E2u, E3u |
| C12 | 12 | `12` | `C12` | A, B, E1, E2, E3, E4, E5 |
| S12 | 12 | `-12` | `S12` | A, B, E1, E2, E3, E4, E5 |
| C12h | 24 | `12/m` | `C12h` | Ag, Bg, E1g ... E5g, Au, Bu, E1u ... E5u |
| D12 | 24 | `1222` | `D12` | A1, A2, B1, B2, E1, E2, E3, E4, E5 |
| C12v | 24 | `12mm` | `C12v` | A1, A2, B1, B2, E1, E2, E3, E4, E5 |
| D6d | 24 | `-122m` | `-12m2`, `D6d` | A1, A2, B1, B2, E1, E2, E3, E4, E5 |
| D12h | 48 | `12/mmm` | `12/m2/m2/m`, `D12h` | A1g, A2g, B1g, B2g, E1g ... E5g, A1u, A2u, B1u, B2u, E1u ... E5u |

The Hermann-Mauguin symbols follow the general rule for an axis of even order
n, which gives n, -n, n/m, n22, nmm, -n2m and n/mmm (for n = 4: 4, -4, 4/m,
422, 4mm, -42m, 4/mmm); `8/m2/m2/m` and `12/m2/m2/m` are the full symbols of
8/mmm and 12/mmm, and `-8m2` and `-12m2`, the spelling of the quasicrystal
literature, are accepted for -82m and -122m (with the setting below whatever
the spelling). They were not checked against a table of International Tables
for Crystallography, which could not be read. The Hermann-Mauguin symbols are
case-sensitive and must be written exactly; the Schoenflies symbols are not
(`c8v`, `d4D`) and take an optional `_` after the letter (`C_12v`; `C12_v`
is unknown).

Unknown are `82`, `8m`, `122` and `12m`. `-16`, `-162m` (D8d), `-24`,
`-242m` (D12d) and the axial point groups with a principal axis of order 7,
9, 11 and 13 to 18 (`7`, `9`, `14`, ...) are served by every point-group
mode of this page (sections 02-27, 02-29 and 02-37 to 02-40). An
unknown symbol gets the error of `--table` with the list
of the accepted symbols, which ends with
`..., 10/mmm, 8, -8, 8/m, 822, 8mm, -82m, 8/mmm, 12, -12, 12/m, 1222, 12mm, -122m, 12/mmm`
(60 symbols), and four lines that name the groups of section 02-27 (`Also the
axial point groups with a principal axis of order 7, 9, 11 and 13 to 18 ...`;
exit status 1).

The **setting** is fixed (a convention of CrystOD; it is not printed): the
n-fold axis along z (n = 8 or 12); the twofold axes C2' of n22 and n/mmm in
the xy plane at the azimuths 360 k / n deg (0, 45, 90, 135 deg for n = 8;
0, 30, 60, 90, 120, 150 deg for n = 12: one along x and one along y), the
twofold axes C2'' halfway between them (22.5 + 45 k deg; 15 + 30 k deg); the
mirror planes sgv contain z and a C2' direction (the xz plane, the mirror
m_y, and the yz plane, m_x, are both sgv), the planes sgd contain z and a
C2'' direction; sgh is the xy plane. 8mm and 12mm have no twofold axes in the
plane; their planes sgv and sgd are those of n/mmm. The generators are C8,
the rotation by +45 deg about z (the group 8), and in addition i (8/m), C2x
(822), the mirror plane with the normal y (8mm), or C2x and i (8/mmm); -8 is
generated by the rotoinversion i C8 and -82m by i C8 and C2x (its twofold
axes are the four C2', its mirror planes the four sgd). The dodecagonal
groups are generated in the same way from C12, the rotation by +30 deg. In
this setting each of the seven groups of a family is a subgroup of n/mmm with
the same element names. The setting is the one of the published tables
(dropdown "Comparison with the published tables"); the character tables do
not depend on it.
:::

:::{dropdown} The other tables

```bash
crystod-group --table --pg 8
```

```
* Point group *
8

* Character Table *
irrep         E(1)     C8(2)  C4(2)   C8^3(2)  C2(1)
 A  [GM1]        1         1      1         1      1
 B  [GM2]        1        -1      1        -1      1
 E1 [GM3GM4]     2   sqrt(2)      0  -sqrt(2)     -2
 E2 [GM5GM6]     2         0     -2         0      2
 E3 [GM7GM8]     2  -sqrt(2)      0   sqrt(2)     -2
```

```bash
crystod-group --table --pg 822
```

```
* Point group *
822

* Character Table *
irrep      E(1)     C8(2)  C4(2)   C8^3(2)  C2(1)  C2'(4)  C2''(4)
 A1 [GM1]     1         1      1         1      1       1        1
 A2 [GM2]     1         1      1         1      1      -1       -1
 B1 [GM3]     1        -1      1        -1      1       1       -1
 B2 [GM4]     1        -1      1        -1      1      -1        1
 E1 [GM5]     2   sqrt(2)      0  -sqrt(2)     -2       0        0
 E2 [GM6]     2         0     -2         0      2       0        0
 E3 [GM7]     2  -sqrt(2)      0   sqrt(2)     -2       0        0
```

```bash
crystod-group --table --pg 12/mmm
```

```
* Point group *
12/mmm

* Character Table *
proper classes:
irrep        E(1)    C12(2)  C6(2)  C4(2)  C3(2)  C12^5(2)  C2(1)  C2'(6)  C2''(6)
 A1g [GM1+]     1         1      1      1      1         1      1       1        1
 A2g [GM2+]     1         1      1      1      1         1      1      -1       -1
 B1g [GM3+]     1        -1      1     -1      1        -1      1       1       -1
 B2g [GM4+]     1        -1      1     -1      1        -1      1      -1        1
 E1g [GM5+]     2   sqrt(3)      1      0     -1  -sqrt(3)     -2       0        0
 E2g [GM6+]     2         1     -1     -2     -1         1      2       0        0
 E3g [GM7+]     2         0     -2      0      2         0     -2       0        0
 E4g [GM8+]     2        -1     -1      2     -1        -1      2       0        0
 E5g [GM9+]     2  -sqrt(3)      1      0     -1   sqrt(3)     -2       0        0
 A1u [GM1-]     1         1      1      1      1         1      1       1        1
 A2u [GM2-]     1         1      1      1      1         1      1      -1       -1
 B1u [GM3-]     1        -1      1     -1      1        -1      1       1       -1
 B2u [GM4-]     1        -1      1     -1      1        -1      1      -1        1
 E1u [GM5-]     2   sqrt(3)      1      0     -1  -sqrt(3)     -2       0        0
 E2u [GM6-]     2         1     -1     -2     -1         1      2       0        0
 E3u [GM7-]     2         0     -2      0      2         0     -2       0        0
 E4u [GM8-]     2        -1     -1      2     -1        -1      2       0        0
 E5u [GM9-]     2  -sqrt(3)      1      0     -1   sqrt(3)     -2       0        0
improper classes:
irrep        i(1)    S12(2)  S6(2)  S4(2)  S3(2)  S12^5(2)  sgh(1)  sgv(6)  sgd(6)
 A1g [GM1+]     1         1      1      1      1         1       1       1       1
 A2g [GM2+]     1         1      1      1      1         1       1      -1      -1
 B1g [GM3+]     1        -1      1     -1      1        -1       1       1      -1
 B2g [GM4+]     1        -1      1     -1      1        -1       1      -1       1
 E1g [GM5+]     2  -sqrt(3)     -1      0      1   sqrt(3)      -2       0       0
 E2g [GM6+]     2         1     -1     -2     -1         1       2       0       0
 E3g [GM7+]     2         0      2      0     -2         0      -2       0       0
 E4g [GM8+]     2        -1     -1      2     -1        -1       2       0       0
 E5g [GM9+]     2   sqrt(3)     -1      0      1  -sqrt(3)      -2       0       0
 A1u [GM1-]    -1        -1     -1     -1     -1        -1      -1      -1      -1
 A2u [GM2-]    -1        -1     -1     -1     -1        -1      -1       1       1
 B1u [GM3-]    -1         1     -1      1     -1         1      -1      -1       1
 B2u [GM4-]    -1         1     -1      1     -1         1      -1       1      -1
 E1u [GM5-]    -2   sqrt(3)      1      0     -1  -sqrt(3)       2       0       0
 E2u [GM6-]    -2        -1      1      2      1        -1      -2       0       0
 E3u [GM7-]    -2         0     -2      0      2         0       2       0       0
 E4u [GM8-]    -2         1      1     -2      1         1      -2       0       0
 E5u [GM9-]    -2  -sqrt(3)      1      0     -1   sqrt(3)       2       0       0
```

In 8 the rotation C8^m has the character exp(+-2 pi i k m / 8) in the two
members of a pair (k = 1 to 3 for E1 to E3); the row holds their sum,
2 cos(2 pi k m / 8). 8/m = 8 x {E, i} has the same pairs with g and u and is
printed in one piece; 12 and 12/m have the pairs E1 to E5. 822 and 8mm have
the same characters, the last two columns being the twofold axes C2' and C2''
in 822 and the mirror planes sgv and sgd in 8mm, as for 422 and 4mm; the same
holds for 1222 and 12mm. In 822 and 8/mmm (1222 and 12/mmm), B1 (B1g, B1u)
is +1 on C2' and B2 on C2''; in 8mm and 12mm, B1 is +1 on sgv and B2 on sgd.
The classes of the dodecagonal tables are C12, C6, C4, C3 and C12^5, the
rotations by +-30, +-60, +-90, +-120 and +-150 deg, and S12, S6, S4, S3 and
S12^5, the rotoreflections by the same angles; i C12 lies in S12^5, i C6 in
S3, i C4 in S4, i C3 in S6 and i C12^5 in S12.
:::

:::{dropdown} The groups -8, -82m, -12 and -122m

-8 (S8), -82m (D4d), -12 (S12) and -122m (D6d) contain an improper rotation
of order n, S = sgh C_n, whose powers are the cyclic part of the group, but
neither the inversion nor the plane sgh. Their classes are the powers of S,
S8, C4 (= S^2), S8^3 and C2 (= S^4) in -8, and S12, C6, S4, C3, S12^5 and C2
in -12, followed in -82m and -122m by the twofold axes C2' and the mirror
planes sgd:

```bash
crystod-group --table --pg -82m
```

```
* Point group *
-82m

* Character Table *
irrep      E(1)     S8(2)  C4(2)   S8^3(2)  C2(1)  C2'(4)  sgd(4)
 A1 [GM1]     1         1      1         1      1       1       1
 A2 [GM2]     1         1      1         1      1      -1      -1
 B1 [GM3]     1        -1      1        -1      1       1      -1
 B2 [GM4]     1        -1      1        -1      1      -1       1
 E1 [GM5]     2   sqrt(2)      0  -sqrt(2)     -2       0       0
 E2 [GM6]     2         0     -2         0      2       0       0
 E3 [GM7]     2  -sqrt(2)      0   sqrt(2)     -2       0       0
```

```bash
crystod-group --table --pg -12
```

```
* Point group *
-12

* Character Table *
irrep           E(1)    S12(2)  C6(2)  S4(2)  C3(2)  S12^5(2)  C2(1)
 A  [GM1]          1         1      1      1      1         1      1
 B  [GM2]          1        -1      1     -1      1        -1      1
 E1 [GM3GM4]       2   sqrt(3)      1      0     -1  -sqrt(3)     -2
 E2 [GM5GM6]       2         1     -1     -2     -1         1      2
 E3 [GM7GM8]       2         0     -2      0      2         0     -2
 E4 [GM9GM10]      2        -1     -1      2     -1        -1      2
 E5 [GM11GM12]     2  -sqrt(3)      1      0     -1   sqrt(3)     -2
```

The rows are named by the cyclic part as in 8 and 12, with S in the place of
C_n: A and B have the character +1 and -1 on S, Ek has 2 cos(2 pi k m / n) on
S^m, and the index 1 or 2 of -82m and -122m is the sign on C2'. There are no
primes and no g and u, and -8 and -12 have pair rows. This is the convention
of the published tables of S8, D4d, S12 and D6d: z belongs to B (B2), (x, y)
to E1, (xz, yz) to E3 in -8 and -82m and to E5 in -12 and -122m:

```bash
crystod-group --basis x y z --pg -82m
```

```
* Point group *
-82m

* Input basis functions *
 x, y, z

* Closed basis-function space *
 dimension: 3
 basis: [x, y, z]

* Reducible characters *
  E: 3
  S8: sqrt(2)-1
  C4: 1
  S8^3: -1-sqrt(2)
  C2: -1
  C2': -1
  sgd: 1

* Decomposition *
 1.0 [B2] + 1.0 [E1]

* Irreducible representations for basis functions *
  B2: [z]
  E1: [x, y]
```

In the double-group table the columns of the proper classes come first, then
those of the improper ones (the order of the data of `double_group_table` is
that of the single-valued table), because the double table is wider than 100
columns:

```bash
crystod-group --table --pg -82m --spinor
```

```
...
* Double-group Character Table *
proper classes:
irrep          E(1)  -E(1)     C4(2)    -C4(2)  C2(2)  C2'(8)
 E1/2 [-GM8]      2     -2   sqrt(2)  -sqrt(2)      0       0
 E3/2 [-GM9]      2     -2  -sqrt(2)   sqrt(2)      0       0
 E5/2 [-GM10]     2     -2  -sqrt(2)   sqrt(2)      0       0
 E7/2 [-GM11]     2     -2   sqrt(2)  -sqrt(2)      0       0
improper classes:
irrep                     S8(2)            -S8(2)           S8^3(2)          -S8^3(2)  sgd(8)
 E1/2 [-GM8]    sqrt(2-sqrt(2))  -sqrt(2-sqrt(2))   sqrt(2+sqrt(2))  -sqrt(2+sqrt(2))       0
 E3/2 [-GM9]   -sqrt(2+sqrt(2))   sqrt(2+sqrt(2))   sqrt(2-sqrt(2))  -sqrt(2-sqrt(2))       0
 E5/2 [-GM10]   sqrt(2+sqrt(2))  -sqrt(2+sqrt(2))  -sqrt(2-sqrt(2))   sqrt(2-sqrt(2))       0
 E7/2 [-GM11]  -sqrt(2-sqrt(2))   sqrt(2-sqrt(2))  -sqrt(2+sqrt(2))   sqrt(2+sqrt(2))       0
```

Each row is the restriction of the g row of the same name of 8/mmm (the
inversion acts as the identity on the spin), so the lift of S8 carries the
value of the rotation by 225 deg, S8 = i C(225 deg): E1/2 has
`sqrt(2-sqrt(2))` = 2 cos 67.5 deg there. These four groups differ from 8/m,
8/mmm, 12/m and 12/mmm in the levels with spin-orbit coupling (dropdown
"Direct products, ligand-field levels and J multiplets") and in the property
tensors of higher rank (dropdown "Tensors").
:::

:::{dropdown} The double group and the nested square roots (`--spinor`)

`--spinor` adds the block `* Double-group Character Table *` in the format of
section 02-14 and of the decagonal point groups: the columns X and -X (X
followed by a rotation by 2 pi), one column of twice the size for the
operations whose proper part is a rotation by pi (`C2(2)`, `C2'(8)`,
`C2''(8)`, `sgh(2)`, `sgv(8)`, `sgd(8)` in 8/mmm), the double-valued rows
E1/2, E3/2, E5/2 and E7/2 (octagonal) or E1/2 ... E11/2 (dodecagonal), with g
and u in n/m and n/mmm, and the inversion acting as the identity on the spin.
On the lift of C_n^m the row Ej has the character 2 cos(360 j m / n deg):
2 cos 22.5 deg = `sqrt(2+sqrt(2))`, 2 cos 67.5 deg = `sqrt(2-sqrt(2))`,
2 cos 15 deg = `sqrt(2+sqrt(3))`, 2 cos 75 deg = `sqrt(2-sqrt(3))`,
2 cos 45 deg = `sqrt(2)`, exact (theory section). A table wider than 100
columns continues in blocks under the title `proper classes (continued):` or
`improper classes (continued):`, and a column -X never starts a block:

```bash
crystod-group --table --pg 8mm --spinor
```

```
...
* Double-group Character Table *
proper classes:
irrep          E(1)  -E(1)             C8(2)            -C8(2)     C4(2)    -C4(2)
 E1/2 [-GM8]      2     -2   sqrt(2+sqrt(2))  -sqrt(2+sqrt(2))   sqrt(2)  -sqrt(2)
 E3/2 [-GM9]      2     -2   sqrt(2-sqrt(2))  -sqrt(2-sqrt(2))  -sqrt(2)   sqrt(2)
 E5/2 [-GM10]     2     -2  -sqrt(2-sqrt(2))   sqrt(2-sqrt(2))  -sqrt(2)   sqrt(2)
 E7/2 [-GM11]     2     -2  -sqrt(2+sqrt(2))   sqrt(2+sqrt(2))   sqrt(2)  -sqrt(2)
proper classes (continued):
irrep                   C8^3(2)          -C8^3(2)  C2(2)
 E1/2 [-GM8]    sqrt(2-sqrt(2))  -sqrt(2-sqrt(2))      0
 E3/2 [-GM9]   -sqrt(2+sqrt(2))   sqrt(2+sqrt(2))      0
 E5/2 [-GM10]   sqrt(2+sqrt(2))  -sqrt(2+sqrt(2))      0
 E7/2 [-GM11]  -sqrt(2-sqrt(2))   sqrt(2-sqrt(2))      0
improper classes:
irrep          sgv(8)  sgd(8)
 E1/2 [-GM8]        0       0
 E3/2 [-GM9]        0       0
 E5/2 [-GM10]       0       0
 E7/2 [-GM11]       0       0
```

(`...` stands for the blocks `* Point group *` and `* Character Table *` of
`--table`.) In the dodecagonal tables a rational multiple of sqrt(2) is
written `sqrt(2)`, although it is sqrt(2+sqrt(3)) - sqrt(2-sqrt(3)): E3/2 of
1222 has `sqrt(2)` on C12 and `-2` on C3. The double-valued rows of the
fourteen groups:

| point group | columns | rows (printed order) | complex-conjugate pairs | blocks |
|---|---|---|---|---|
| `8` | 9 | E1/2, E3/2, E5/2, E7/2 | all four | proper: 2 |
| `-8` | 9 | E1/2, E3/2, E5/2, E7/2 | all four | proper: 1, improper: 1 |
| `8/m` | 18 | E1/2g ... E7/2g, E1/2u ... E7/2u | all eight | proper: 2, improper: 2 |
| `822` | 11 | E1/2, E3/2, E5/2, E7/2 | (none) | proper: 2 |
| `8mm` | 11 | E1/2, E3/2, E5/2, E7/2 | (none) | proper: 2, improper: 1 |
| `-82m` | 11 | E1/2, E3/2, E5/2, E7/2 | (none) | proper: 1, improper: 1 |
| `8/mmm` | 22 | E1/2g ... E7/2g, E1/2u ... E7/2u | (none) | proper: 2, improper: 2 |
| `12` | 13 | E1/2 ... E11/2 | all six | proper: 2 |
| `-12` | 13 | E1/2 ... E11/2 | all six | proper: 1, improper: 2 |
| `12/m` | 26 | E1/2g ... E11/2g, E1/2u ... E11/2u | all twelve | proper: 3, improper: 3 |
| `1222` | 15 | E1/2 ... E11/2 | (none) | proper: 3 |
| `12mm` | 15 | E1/2 ... E11/2 | (none) | proper: 2, improper: 1 |
| `-122m` | 15 | E1/2 ... E11/2 | (none) | proper: 1, improper: 2 |
| `12/mmm` | 30 | E1/2g ... E11/2g, E1/2u ... E11/2u | (none) | proper: 3, improper: 2 |

As for the other groups, the number of columns is the number of
single-valued rows plus the number of double-valued rows. In the six cyclic
groups 8, -8, 8/m, 12, -12 and 12/m every double-valued row is a pair of
complex-conjugate one-dimensional irreps (`E1/2 [-GM9/-GM10]` in 8), as in 10
and 10/m.
:::

:::{dropdown} Basis functions (`--basis`, `--generate-basis`)

`--basis` and `--generate-basis` print the blocks, titles and line syntax of
the decagonal point groups (dropdown "Basis functions" of section 02-25):
the functions (x^2 + y^2)^b z^c Re (x + iy)^k and
(x^2 + y^2)^b z^c Im (x + iy)^k with coprime integer coefficients and a
positive first term, two-dimensional rows listed in pairs, and a pair row of
the cyclic groups listing the real and imaginary parts of its plane. The row
of a function follows from k mod n and its parity in z (theory section): A
for k = 0, Ek for k = 1 to n/2 - 1 and E(n - k) above n/2, B for k = n/2.
In -8, -82m, -12 and -122m the index is (k + (n/2) c) mod n instead, so z is
B there. The 4th order of 8/mmm has the first B rows, Re (x + iy)^4 in B1g and
Im (x + iy)^4 in B2g:

```bash
crystod-group --generate-basis --pg 8/mmm --order 4
```

```
...
* Decomposition: 4th order (quartic) *
 3.0 [A1g] + 1.0 [B1g] + 1.0 [B2g] + 2.0 [E1g] + 2.0 [E2g] + 1.0 [E3g]

* Irreducible representations for basis functions: 4th order (quartic) *
  A1g: [x^4 + 2 x^2 y^2 + y^4, x^2 z^2 + y^2 z^2, z^4]
  B1g: [x^4 - 6 x^2 y^2 + y^4]
  B2g: [x^3 y - xy^3]
  E1g: [x^3 z + xy^2 z, x^2 yz + y^3 z, xz^3, yz^3]
  E2g: [x^4 - y^4, x^3 y + xy^3, x^2 z^2 - y^2 z^2, xyz^2]
  E3g: [x^3 z - 3 xy^2 z, 3 x^2 yz - y^3 z]
```

The lower orders of 8/mmm give `A2u: [z]` and `E1u: [x, y]` (1st);
`A1g: [x^2 + y^2, z^2]`, `E1g: [xz, yz]` and `E2g: [x^2 - y^2, xy]` (2nd);
`E2u: [x^2 z - y^2 z, xyz]` and `E3u: [x^3 - 3 xy^2, 3 x^2 y - y^3]` among
the cubics. At the 5th order `B2u: [x^4 z - 6 x^2 y^2 z + y^4 z]` and
`B1u: [x^3 yz - xy^3 z]` appear. In 822 and 8mm the two quartics are B1 and
B2 as well, in 8 both are B, in 8/m they are Bg (4th order) and z times them
Bu (5th). In 12/mmm the quartics give
`E4g: [x^4 - 6 x^2 y^2 + y^4, x^3 y - xy^3]` and the B rows wait for the 6th
order, `B1g: [x^6 - 15 x^4 y^2 + 15 x^2 y^4 - y^6]` and
`B2g: [3 x^5 y - 10 x^3 y^3 + 3 xy^5]`. The order at which each row first
appears, read from `--generate-basis --order 1 2 ... 15`:

| group | rows (first order) |
|---|---|
| `8` | A (1), E1 (1), E2 (2), E3 (3), B (4) |
| `-8` | B (1), E1 (1), A (2), E2 (2), E3 (2) |
| `8/m` | Au (1), E1u (1), Ag (2), E1g (2), E2g (2), E2u (3), E3u (3), Bg (4), E3g (4), Bu (5) |
| `822` | A2 (1), E1 (1), A1 (2), E2 (2), E3 (3), B1 (4), B2 (4) |
| `8mm` | A1 (1), E1 (1), E2 (2), E3 (3), B1 (4), B2 (4), A2 (8) |
| `-82m` | B2 (1), E1 (1), A1 (2), E2 (2), E3 (2), B1 (4), A2 (5) |
| `8/mmm` | A2u (1), E1u (1), A1g (2), E1g (2), E2g (2), E2u (3), E3u (3), B1g (4), B2g (4), E3g (4), B1u (5), B2u (5), A2g (8), A1u (9) |
| `12` | A (1), E1 (1), E2 (2), E3 (3), E4 (4), E5 (5), B (6) |
| `-12` | B (1), E1 (1), A (2), E2 (2), E5 (2), E3 (3), E4 (3) |
| `12/m` | Au (1), E1u (1), Ag (2), E1g (2), E2g (2), E2u (3), E3u (3), E3g (4), E4g (4), E4u (5), E5u (5), Bg (6), E5g (6), Bu (7) |
| `1222` | A2 (1), E1 (1), A1 (2), E2 (2), E3 (3), E4 (4), E5 (5), B1 (6), B2 (6) |
| `12mm` | A1 (1), E1 (1), E2 (2), E3 (3), E4 (4), E5 (5), B1 (6), B2 (6), A2 (12) |
| `-122m` | B2 (1), E1 (1), A1 (2), E2 (2), E5 (2), E3 (3), E4 (3), B1 (6), A2 (7) |
| `12/mmm` | A2u (1), E1u (1), A1g (2), E1g (2), E2g (2), E2u (3), E3u (3), E3g (4), E4g (4), E4u (5), E5u (5), B1g (6), B2g (6), E5g (6), B1u (7), B2u (7), A2g (12), A1u (13) |

A2 of 8mm needs Im (x + iy)^8 and first appears at the 8th order
(`A2: [x^7 y - 7 x^5 y^3 + 7 x^3 y^5 - xy^7]`); A2 of -82m is
`A2: [x^4 z - 6 x^2 y^2 z + y^4 z]` at the 5th. Up to the 3rd order (the 5th
in the dodecagonal point groups) the polynomials of each row do not depend on how
the C2' axes and the mirror planes are turned about z; from the order n/2 on
they do, and the output holds for the setting of the tables.
`--generate-basis --pg 12/mmm --order 15` prints 255 lines in about 0.2 s on
an Apple M3 Ultra.

`--basis` reads polynomials in x, y, z up to degree 15 with rational
coefficients and `sqrt(2)` (octagonal) or `sqrt(3)` (dodecagonal), also
written `sqrt2`, `sqrt3`, exact: `--basis 'x^4-6*x^2*y^2+y^4' --pg 8mm` gives
`B1: [x^4 - 6 x^2 y^2 + y^4]`, and `--basis 'sqrt2*x^2+y^2' --pg 8/mmm` gives
`A1g: [x^2 + y^2]` and `E2g: [x^2 - y^2, xy]`. `tau`, the axial-vector
components and a degree above 15 are refused (exit status 1), and so is an
order outside 1 to 15 in `--generate-basis` (exit status 2):

```
ERROR: basis function "Rz" contains an axial component (Rx, Ry, Rz); the octagonal point groups take
  polynomials in x, y, z only.
```

```
ERROR: basis function "x^16" has degree 16; the dodecagonal point groups accept polynomials up to
  degree 15.
```

```
crystod-group: error: argument --order: 16 is out of range for the octagonal point groups (1-15).
```
:::

:::{dropdown} Direct products, ligand-field levels and J multiplets (`--product`, `--ligand-field`)

`--product` and `--ligand-field` print the blocks of the decagonal point
groups, with exact characters. The product of E1 with itself in D8, with its
squares:

```bash
crystod-group --product E1 E1 --pg 822 --symmetric --antisymmetric
```

```
* Point group *
822

* Direct product *
E1*E1

* Result *
 1(A1) + 1(A2) + 1(E2)

* Symmetric square *
[E1 x E1] = A1 + E2
dimension: 3 = 1 + 2

* Antisymmetric square *
{E1 x E1} = A2
dimension: 1 = 1
```

The products follow one rule, `Ea x Eb = E|a-b| + E(a+b)`, where E0 stands
for A1 + A2, E(n/2) for B1 + B2 and Ek for E(n-k) when k > n/2; a B row
turns Ek into E(n/2-k). In 822, 8mm and -82m (in 8/mmm with g and u; in 8, -8
and 8/m A1 + A2 reads `2(A)` and B1 + B2 reads `2(B)`):

| product | result | product | result |
|---|---|---|---|
| E1 x E1 | A1 + A2 + E2 | E2 x E3 | E1 + E3 |
| E1 x E2 | E1 + E3 | E3 x E3 | A1 + A2 + E2 |
| E1 x E3 | B1 + B2 + E2 | B1 x B2 | A2 |
| E2 x E2 | A1 + A2 + B1 + B2 | B1 x E1, B1 x E2, B1 x E3 | E3, E2, E1 |

and in 1222, 12mm and -122m:

| product | result | product | result |
|---|---|---|---|
| E1 x E1 | A1 + A2 + E2 | E2 x E5 | E3 + E5 |
| E1 x E2 | E1 + E3 | E3 x E3 | A1 + A2 + B1 + B2 |
| E1 x E3 | E2 + E4 | E3 x E4 | E1 + E5 |
| E1 x E4 | E3 + E5 | E3 x E5 | E2 + E4 |
| E1 x E5 | B1 + B2 + E4 | E4 x E4 | A1 + A2 + E4 |
| E2 x E2 | A1 + A2 + E4 | E4 x E5 | E1 + E3 |
| E2 x E3 | E1 + E5 | E5 x E5 | A1 + A2 + E2 |
| E2 x E4 | B1 + B2 + E2 | B1 x E1 ... B1 x E5 | E5, E4, E3, E2, E1 |

The symmetric squares are `[E1 x E1] = A1 + E2`, `[E2 x E2] = A1 + B1 + B2`
and `[E3 x E3] = A1 + E2` (octagonal) and `[E1 x E1] = A1 + E2`,
`[E2 x E2] = A1 + E4`, `[E3 x E3] = A1 + B1 + B2`, `[E4 x E4] = A1 + E4` and
`[E5 x E5] = A1 + E2` (dodecagonal); the antisymmetric square of each E row is
A2. In 8, `--product E2 E2 --pg 8` gives ` 2(A) + 2(B)`.

`--ligand-field ORB` splits the shells s to i: the component m of the l shell
goes to the row with k = |m| mod n folded to 0 ... n/2 (0 to A, n/2 to
B1 + B2, or 2 B in the cyclic groups), with the parity (-1)^l; in -8, -82m,
-12 and -122m k = (|m| + (n/2)(l + m)) mod n. The f shell in D8h:

```bash
crystod-group --ligand-field f --pg 8/mmm
```

```
* Point group *
8/mmm

* Orbital *
f

* Reducible representation of the f orbital in the 8/mmm field *
1E: 7
2C8: 1
2C4: -1
2C8^3: 1
1C2: -1
4C2': -1
4C2'': -1
1i: -7
2S8: -1
2S4: 1
2S8^3: -1
1sgh: 1
4sgv: 1
4sgd: 1

* Result *
1(A2u) + 1(E1u) + 1(E2u) + 1(E3u)
```

The shells, as `* Result *` prints them (8/m, 8/mmm, 12/m and 12/mmm add g
for an even l and u for an odd l):

| shell | `8`, `8/m` | `822`, `8/mmm` | `8mm` | `-8` | `-82m` |
|---|---|---|---|---|---|
| s | A | A1 | A1 | A | A1 |
| p | A + E1 | A2 + E1 | A1 + E1 | B + E1 | B2 + E1 |
| d | A + E1 + E2 | A1 + E1 + E2 | A1 + E1 + E2 | A + E2 + E3 | A1 + E2 + E3 |
| f | A + E1 + E2 + E3 | A2 + E1 + E2 + E3 | A1 + E1 + E2 + E3 | B + E1 + E2 + E3 | B2 + E1 + E2 + E3 |
| g | A + 2 B + E1 + E2 + E3 | A1 + B1 + B2 + E1 + E2 + E3 | A1 + B1 + B2 + E1 + E2 + E3 | A + 2 B + E1 + E2 + E3 | A1 + B1 + B2 + E1 + E2 + E3 |
| h | A + 2 B + E1 + E2 + 2 E3 | A2 + B1 + B2 + E1 + E2 + 2 E3 | A1 + B1 + B2 + E1 + E2 + 2 E3 | 2 A + B + E1 + E2 + 2 E3 | A1 + A2 + B2 + E1 + E2 + 2 E3 |
| i | A + 2 B + E1 + 2 E2 + 2 E3 | A1 + B1 + B2 + E1 + 2 E2 + 2 E3 | A1 + B1 + B2 + E1 + 2 E2 + 2 E3 | A + 2 B + 2 E1 + 2 E2 + E3 | A1 + B1 + B2 + 2 E1 + 2 E2 + E3 |

| shell | `12`, `12/m` | `1222`, `12/mmm` | `12mm` | `-12` | `-122m` |
|---|---|---|---|---|---|
| s | A | A1 | A1 | A | A1 |
| p | A + E1 | A2 + E1 | A1 + E1 | B + E1 | B2 + E1 |
| d | A + E1 + E2 | A1 + E1 + E2 | A1 + E1 + E2 | A + E2 + E5 | A1 + E2 + E5 |
| f | A + E1 + E2 + E3 | A2 + E1 + E2 + E3 | A1 + E1 + E2 + E3 | B + E1 + E3 + E4 | B2 + E1 + E3 + E4 |
| g | A + E1 + ... + E4 | A1 + E1 + ... + E4 | A1 + E1 + ... + E4 | A + E2 + E3 + E4 + E5 | A1 + E2 + E3 + E4 + E5 |
| h | A + E1 + ... + E5 | A2 + E1 + ... + E5 | A1 + E1 + ... + E5 | B + E1 + ... + E5 | B2 + E1 + ... + E5 |
| i | A + 2 B + E1 + ... + E5 | A1 + B1 + B2 + E1 + ... + E5 | A1 + B1 + B2 + E1 + ... + E5 | A + 2 B + E1 + ... + E5 | A1 + B1 + B2 + E1 + ... + E5 |

With `--spinor` the block `* Double-group Result *` follows (irrep x
D(1/2)). In the groups with a proper n-fold axis A1 and A2 give E1/2, B1 and
B2 give E7/2 (octagonal) or E11/2 (dodecagonal), and Ek gives
E(2k-1)/2 + E(2k+1)/2: the d shell of 8mm gives
`total: 2(E1/2) + 2(E3/2) + 1(E5/2)`, as in 10mm. In -8, -82m, -12 and -122m
an even k behaves in the same way, but an odd k behaves as n/2 - k: E1 gives
E5/2 + E7/2 and E3 gives E1/2 + E3/2 in -82m, E1 gives E9/2 + E11/2, E3 gives
E5/2 + E7/2 and E5 gives E1/2 + E3/2 in -122m (theory section):

```bash
crystod-group --ligand-field p --pg -82m --spinor
```

```
* Point group *
-82m

* Orbital *
p

* Reducible representation of the p orbital in the -82m field *
1E: 3
2S8: sqrt(2)-1
2C4: 1
2S8^3: -1-sqrt(2)
1C2: -1
4C2': -1
4sgd: 1

* Result *
1(B2) + 1(E1)

* Double-group Result *
irrep x D(1/2) -> double-valued irreps
  B2 -> 1(E7/2)
  E1 -> 1(E5/2) + 1(E7/2)
total: 1(E5/2) + 2(E7/2)
```

A J multiplet (`J=15/2`, or a configuration such as `f9`) splits by m_J mod
n into the double-valued rows, and the last block counts the crystal-field
parameters (section 02-17): ranks 2, 4 and 6 have one each in all fourteen
groups, the zonal term q = 0:

```bash
crystod-group --ligand-field J=15/2 --pg 1222
```

```
* Point group *
1222

* Multiplet *
J = 15/2, even parity

* Reducible representation of the J = 15/2 multiplet in the 1222 field *
E(1): 16
-E(1): -16
C12(2): -2sqrt(2+sqrt(3))+sqrt(2-sqrt(3))
-C12(2): 2sqrt(2+sqrt(3))-sqrt(2-sqrt(3))
C6(2): sqrt(3)
-C6(2): -sqrt(3)
C4(2): 0
-C4(2): 0
C3(2): -1
-C3(2): 1
C12^5(2): sqrt(2+sqrt(3))-2sqrt(2-sqrt(3))
-C12^5(2): -sqrt(2+sqrt(3))+2sqrt(2-sqrt(3))
C2(2): 0
C2'(12): 0
C2''(12): 0

* Result *
1(E1/2) + 1(E3/2) + 1(E5/2) + 1(E7/2) + 2(E9/2) + 2(E11/2)

* Crystal-field parameters *
rank 2: 1
  q = 0: -x^2 - y^2 + 2 z^2
rank 4: 1
  q = 0: 3 x^4 + 6 x^2 y^2 - 24 x^2 z^2 + 3 y^4 - 24 y^2 z^2 + 8 z^4
rank 6: 1
  q = 0: -5 x^6 - 15 x^4 y^2 + 90 x^4 z^2 - 15 x^2 y^4 + 180 x^2 y^2 z^2 - 120 x^2 z^4 - 5 y^6
           + 90 y^4 z^2 - 120 y^2 z^4 + 16 z^6
```

The value on C12 is -2 sqrt(2+sqrt(3)) + sqrt(2-sqrt(3)) =
sin(240 deg) / sin(15 deg), the character of D(15/2) on the rotation by
30 deg. In 822, 8mm and -82m `J=5/2` gives `1(E1/2) + 1(E3/2) + 1(E5/2)` and
`J=15/2` gives `2(E1/2) + 2(E3/2) + 2(E5/2) + 2(E7/2)`;
`--ligand-field f9 --pg 8/mmm` gives
`2(E1/2u) + 2(E3/2u) + 2(E5/2u) + 2(E7/2u)`, and `J=4` in 8/mmm the levels
of the g shell above. In -82m, `J=5/2u` gives `1(E3/2) + 1(E5/2) + 1(E7/2)`:
without the inversion the parity of the multiplet changes the levels.
:::

:::{dropdown} Jahn-Teller modes, decomposition and multiplets (`--jahn-teller`, `--decompose`, `--multiplet`)

The three modes print the blocks of the decagonal point groups. The level E2
of C8v couples linearly to the one-dimensional rows of its symmetric square,
because E2 x E2 contains E4 = B1 + B2:

```bash
crystod-group --jahn-teller E2 --pg 8mm
```

```
* Point group *
8mm

* Jahn-Teller active modes *
[E2 x E2] = A1 + B1 + B2
JT-active: B1 + B2
  (linear vibronic coupling allowed by symmetry; the Jahn-Teller theorem)
```

E1 and E3 of 8mm are active with E2; `--jahn-teller B1 --pg 8mm` prints
`[B1 x B1] = A1` and `JT-active: none (a nondegenerate level has no
Jahn-Teller effect)`; in C8 `[E2 x E2] = A + 2B`, in D8h
`[E2u x E2u] = A1g + B1g + B2g`. In 12mm, E1 and E5 are active with E2, E2
and E4 with E4, and E3 with B1 + B2. Two levels give the pseudo-Jahn-Teller
coupling modes: `--jahn-teller E1 E2 --pg 8mm` prints `E1 x E2 = E1 + E3`.

`--decompose` takes one character per column of `--table`, typed exactly
(`sqrt(2)`, `1-sqrt(2)`, `2sqrt(2)`, also `sqrt2`; `sqrt(3)` in the
dodecagonal point groups) or as decimals, which are read as the nearest P + Q
sqrt(2) (or P + Q sqrt(3)) with a note; the class lines that
`--ligand-field ORB --pg PG` prints, typed back, give its `* Result *`:

```bash
crystod-group --decompose --pg 822 --characters 3 0.414 1 -2.414 -1 1 -1
```

```
* Point group *
822

* Reducible representation *
1E: 3
2C8: sqrt(2)-1
2C4: 1
2C8^3: -1-sqrt(2)
1C2: -1
4C2': 1
4C2'': -1
(decimals read as the nearest P + Q sqrt(2), difference below 0.001): 0.414 -> sqrt(2)-1,
  -2.414 -> -1-sqrt(2)

* Result *
1(B1) + 1(E1)
```

`tau` and `sqrt(5)` are not values of these groups:
`ERROR: cannot read the character 'tau'` follows, with the exact forms that
the group takes (exit status 1).

`--multiplet` gives the terms of a configuration and, with `--orbital`, their
Coulomb energies. In 8mm the d shell is A1 + E1 + E2, E1 = d(xz, yz) and
E2 = d(x2-y2, xy):

```bash
crystod-group --multiplet "E2^2" --pg 8mm --orbital d
```

```
* Point group *
8mm

* Ligand-field splitting of the d orbital *
1(A1) + 1(E1) + 1(E2)

* Configuration *
(E2)^2

* Term Symbols *
(E2)^2 = ^3A2 + ^1A1 + ^1B1 + ^1B2
check: 6 states = C(4,2) = 6

* Multiplet Energies (Racah parameters A, B, C; Coulomb part only) *
^3A2: A + 4B
^1A1: A + 4B + 4C
^1B1: A + 4B + 2C
^1B2: A + 4B + 2C
(the one-electron / crystal-field part is an additive constant within the configuration)

* Ground-state Term Symbol (within this configuration) *
^3A2   (lowest for any B > 0, C > 0)
```

`(E1)^2` in 8mm gives `^3A2 + ^1A1 + ^1E2` with the energies of 10mm
(`A - 5B`, `A + 7B + 4C`, `A + B + 2C`), and `(E3)^2` gives
`^3A2 + ^1A1 + ^1E2`. In the dodecagonal point groups `(E2)^2 = ^3A2 + ^1A1 + ^1E4`,
`(E3)^2 = ^3A2 + ^1A1 + ^1B1 + ^1B2` and `(E5)^2 = ^3A2 + ^1A1 + ^1E2`; in
C8 `(E1)^2 = ^3A + ^1A + ^1E2`. `--visualize` (with `--orbital`) writes the
term-state viewer under the symbol without the slash:
`--multiplet "E1g^2" --pg 8/mmm --orbital d --visualize` writes
`Multiplet_8mmm_E1g2.html`.
:::

:::{dropdown} Tensors (`--tensor`)

`--tensor KIND --pg PG` (section 02-24) takes every KIND and Jahn symbol for
the fourteen groups and prints the blocks of the 32 groups; the
`* Point group *` block names the system, `octagonal` or `dodecagonal`, the
Laue class (8/m for 8, -8 and 8/m, 8/mmm for 822, 8mm, -82m and 8/mmm; 12/m
and 12/mmm in the same way) and every axis of the group, the in-plane ones by
their azimuth in degrees:

```bash
crystod-group --tensor elastic --pg 8/mmm
```

```
* Point group *
  8/mmm (D8h), order 32, octagonal, Laue class 8/mmm, centrosymmetric
  source: point group 8/mmm
  axes: z along the eightfold axis (the setting of --table)
  8 || z
  2 || x, y, (cos 22.5, sin 22.5, 0), (cos 45, sin 45, 0), (cos 67.5, sin 67.5, 0),
       (cos 112.5, sin 112.5, 0), (cos 135, sin 135, 0), (cos 157.5, sin 157.5, 0)
  m perpendicular to x, y, z, (cos 22.5, sin 22.5, 0), (cos 45, sin 45, 0), (cos 67.5, sin 67.5, 0),
                     (cos 112.5, sin 112.5, 0), (cos 135, sin 135, 0), (cos 157.5, sin 157.5, 0)
  -1 (inversion)

* Tensor *
  kind: elastic stiffness c_ijkl, sigma_ij = c_ijkl e_kl
  Jahn symbol: [[V2]2] (polar, time-reversal even)
  rank: 4
  intrinsic symmetry: symmetric in (ij); symmetric in (kl); symmetric under the exchange of the index groups (ij), (kl)
  matrix notation: L = 1..6 for the index pairs 11, 22, 33, 23, 13, 12 (tensor components, no factors)

* Independent components *
  5: c11, c12, c13, c33, c44

* Matrix form *
c  1    2    3    4    5    6
1  c11  c12  c13  0    0    0
2  c12  c11  c13  0    0    0
3  c13  c13  c33  0    0    0
4  0    0    0    c44  0    0
5  0    0    0    0    c44  0
6  0    0    0    0    0    (c11-c12)/2

* Relations *
  c22 = c11
  c23 = c13
  c55 = c44
  c66 = (c11-c12)/2
  every other component is zero
```

A rotation axis of order n acts on a tensor of rank r < n as an axis of
infinite order (theory section), and the program takes ranks up to 6, so for
every KIND and Jahn symbol the forms of 8, 8/m, 822, 8mm, 8/mmm and of 12,
12/m, 1222, 12mm, 12/mmm are those of 10, 10/m, 1022, 10mm, 10/mmm (section
02-25): 5 elastic constants with c66 = (c11 - c12)/2, and the piezoelectric
d14, d15, d31, d33 in 8, d14 in 822 and d15, d31, d33 in 8mm. The groups -8,
-82m, -12 and -122m have no inversion and yet no pyroelectric, piezoelectric
or gyration tensor:

```bash
crystod-group --tensor piezoelectric --pg -82m
```

```
* Point group *
  -82m (D4d), order 16, octagonal, Laue class 8/mmm, non-centrosymmetric
  source: point group -82m
  axes: z along the eightfold axis (the setting of --table)
  -8 || z
  2 || x, y, (cos 45, sin 45, 0), (cos 135, sin 135, 0)
  m perpendicular to (cos 22.5, sin 22.5, 0), (cos 67.5, sin 67.5, 0), (cos 112.5, sin 112.5, 0),
                     (cos 157.5, sin 157.5, 0)

* Tensor *
  kind: piezoelectric strain coefficients d_ijk, P_i = d_ijk sigma_jk
  Jahn symbol: V[V2] (polar, time-reversal even)
  rank: 3
  intrinsic symmetry: symmetric in (jk)
  matrix notation (Nye): d_iL, L = 1..6 for jk = 11, 22, 33, 23, 13, 12; d_iL = d_ijk for L = 1-3 and 2 d_ijk for L = 4-6

* Independent components *
  0

* Matrix form *
d  1  2  3  4  5  6
1  0  0  0  0  0  0
2  0  0  0  0  0  0
3  0  0  0  0  0  0

* Relations *
  every component is zero
```

They differ from 8/m, 8/mmm, 12/m and 12/mmm only at higher rank. The numbers
of independent components:

| KIND | 8, 12 | -8 | -12 | 8/m, 12/m | 822, 1222 | 8mm, 12mm | -82m | -122m | 8/mmm, 12/mmm |
|---|---|---|---|---|---|---|---|---|---|
| dielectric `[V2]` | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 |
| pyroelectric `V` | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 |
| piezoelectric `V[V2]` | 4 | 0 | 0 | 0 | 1 | 3 | 0 | 0 | 0 |
| elastic, compliance `[[V2]2]` | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 5 |
| gyration `e[V2]` | 2 | 0 | 0 | 0 | 2 | 0 | 0 | 0 | 0 |
| `eV` | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 |
| `[V3]` | 2 | 0 | 0 | 0 | 0 | 2 | 0 | 0 | 0 |
| `V3` | 7 | 0 | 0 | 0 | 3 | 4 | 0 | 0 | 0 |
| `[V4]` | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 |
| `eV4` | 19 | 2 | 0 | 0 | 10 | 9 | 1 | 0 | 0 |
| `[V5]` | 3 | 2 | 0 | 0 | 0 | 3 | 1 | 0 | 0 |
| `V5` | 51 | 10 | 0 | 0 | 25 | 26 | 5 | 0 | 0 |
| `[V6]` | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 |
| `eV6` | 141 | 42 | 2 | 0 | 71 | 70 | 21 | 1 | 0 |

A time-odd Jahn symbol (`aV`, `a[V2]`, ...) is forbidden in the non-magnetic
point group, and `* Relations *` names its grey group (`8/mmm1'`), as for the
32 groups. `--tensor phason-elastic` and `--tensor phonon-phason` give the
generalized elasticity of an octagonal or dodecagonal quasicrystal, as for
the decagonal point groups ([section 02-36](#02-36-generalized-elasticity-of-the-quasicrystals-with-a-quasiperiodic-plane---tensor-phason-elastic-phonon-phason)):
four phason elastic constants in 8/mmm and 12/mmm, one phonon-phason
coupling constant in 8/mmm and none in the twelvefold groups:

```bash
crystod-group --tensor phason-elastic --pg 8/mmm | sed -n '/Independent components/,$p'
```

```
* Independent components *
  4

* Invariant forms *
  invariant quadratic forms of w (reduced echelon basis):
  Q1 = w11^2 - 2 w12 w21 + w22^2
  Q2 = w11 w22 - w12 w21
  Q3 = w12^2 + 2 w12 w21 + w21^2
  Q4 = w13^2 + w23^2
  energy density: k1 Q1 + k2 Q2 + k3 Q3 + k4 Q4 with one free constant per form; the phonon part
    (u u) is --tensor elastic (5 constants), the phason part (w w) --tensor phason-elastic (4), the
    coupling (u w) --tensor phonon-phason (1)
```
:::

:::{dropdown} Bethe notation

The labels in the brackets follow the rule of the pentagonal and decagonal
point groups, a convention of CrystOD: the rows are numbered GM1, GM2, ... in
printed order; a pair of complex-conjugate irreps takes two consecutive
numbers in one label (`GM3GM4`, `-GM9/-GM10`); the double-valued rows continue
the numbers, with the leading `-`; `+` and `-` appear only in n/m and n/mmm,
the groups with the inversion, where a g row and its u row share the number.

| point group | single-valued rows | double-valued rows |
|---|---|---|
| `8`, `-8` | A GM1, B GM2, E1 GM3GM4, E2 GM5GM6, E3 GM7GM8 | E1/2 -GM9/-GM10, E3/2 -GM11/-GM12, E5/2 -GM13/-GM14, E7/2 -GM15/-GM16 |
| `8/m` | Ag GM1+, Bg GM2+, E1g GM3+GM4+, E2g GM5+GM6+, E3g GM7+GM8+ (u: -) | E1/2g -GM9+/-GM10+ ... E7/2g -GM15+/-GM16+ (u: -) |
| `822`, `8mm`, `-82m` | A1 GM1, A2 GM2, B1 GM3, B2 GM4, E1 GM5, E2 GM6, E3 GM7 | E1/2 -GM8, E3/2 -GM9, E5/2 -GM10, E7/2 -GM11 |
| `8/mmm` | A1g GM1+ ... E3g GM7+ (u: -) | E1/2g -GM8+ ... E7/2g -GM11+ (u: -) |
| `12`, `-12` | A GM1, B GM2, E1 GM3GM4, ..., E5 GM11GM12 | E1/2 -GM13/-GM14, ..., E11/2 -GM23/-GM24 |
| `12/m` | Ag GM1+, Bg GM2+, E1g GM3+GM4+, ..., E5g GM11+GM12+ (u: -) | E1/2g -GM13+/-GM14+ ... E11/2g -GM23+/-GM24+ (u: -) |
| `1222`, `12mm`, `-122m` | A1 GM1, A2 GM2, B1 GM3, B2 GM4, E1 GM5, ..., E5 GM9 | E1/2 -GM10, ..., E11/2 -GM15 |
| `12/mmm` | A1g GM1+ ... E5g GM9+ (u: -) | E1/2g -GM10+ ... E11/2g -GM15+ (u: -) |

The single-valued labels are irrep input of `--product`, `--jahn-teller`,
`--multiplet` and `--isotropy`, a pair label only as a whole (`GM3GM4` of 8 is
E1).
:::

:::{dropdown} Comparison with the published tables

The character tables of D8h, D4d, S8, D12h, D6d and S12 in Gernot Katzer's
online collection of character tables (the collection of the comparison in
section 02-25) were read and compared with the output; the
other eight groups (C8, C8h, D8, C8v, C12, C12h, D12, C12v) were not compared
with a printed table, no second printed table of these groups was found, and
Volume A of International Tables for Crystallography could not be read. The
comparison:

- **Classes and their order** agree: E, 2C8, 2C4, 2C8^3, C2, 4C2', 4C2'', i,
  2S8, 2S4, 2S8^3, sgh, 4sgv, 4sgd for D8h; E, 2S8, 2C4, 2S8^3, C2, 4C2',
  4sgd for D4d; E, 2S8, 2C4, 2S8^3, C2 for S8; the 18 classes of D12h, E,
  2C12, 2C6, 2C4, 2C3, 2C12^5, C2, 6C2', 6C2'', i, 2S12, 2S6, 2S4, 2S3,
  2S12^5, sgh, 6sgv, 6sgd; E, 2S12, 2C6, 2S4, 2C3, 2S12^5, C2, 6C2', 6sgd for
  D6d and its first seven for S12.
- **Axes.** The collection puts both x and y into the set C2' and both the xz
  and the yz plane into sgv (D8h, D12h), and in D4d and D6d the x and y axes
  into C2' and neither plane into sgd, the setting of CrystOD.
- **Rows** have the same names in the same order (A1, A2, B1, B2, E1 to E3 or
  E5, g before u; A, B, E1 ... in S8 and S12), B1 with +1 on C2' (D8h, D12h,
  D4d, D6d).
- **Characters.** All 724 entries of the six tables agree once the decimals
  1.4142 and 1.7320 are read as sqrt(2) and sqrt(3) (difference below 0.001).
- **Basis functions.** Each of the 288 polynomials of the collection's lists
  of the six groups (up to degree 6, a pair counted as two) lies in the span of
  the functions that `--generate-basis` prints for the same row at its degree,
  and in no other row (an exact check with sympy; the rotations Rx, Ry, Rz
  were not compared). z is listed in B2 of D4d and D6d and in B of S8 and S12,
  (xz, yz) in E3 of D4d and S8 and in E5 of D6d and S12.

The differences are of naming and layout:

| collection | CrystOD |
|---|---|
| decimals, 1.4142 and 1.7320 | `sqrt(2)`, `sqrt(3)`, exact |
| S8 and S12: each complex pair is one row marked with an asterisk | one row named E1 ... with a pair label (`E1 [GM3GM4]`) |
| factored polynomials | expanded polynomials with integer coefficients |
| no double group | the double groups of `--spinor` (not compared) |

No printed double-group table of these groups was found; the double-valued
characters are checked by the program's own exact arithmetic and by an
independent float64 computation in the tests.
:::

:::{dropdown} What is not available

Every point-group mode serves the fourteen groups: `--isotropy` in section
02-29, `--correlate` and `--coset` in section 02-35. One of the fourteen
groups as `--subgroup` of a crystallographic point group gets the error of
section 02-25,

```
ERROR: 8mm is not a subgroup of 4/mmm: it is an octagonal point group (an eightfold axis),
  which no crystallographic point group contains.
```

and as `--subgroup` of a pentagonal or decagonal point group, or of an
octagonal or dodecagonal point group that does not contain it, the list of
the subgroup types of `--pg` (section 02-35). Not available: `--spinor` with a mode other
than `--table --point-group`, `--ligand-field` and `--correlate` (refused for
all point groups, sections 02-14 and 02-33), the axial-vector components `Rx`, `Ry`, `Rz` in
`--basis`, `--tensor` with `-c POSCAR` or `--sg` (a crystal structure has no
eightfold or twelvefold point group), and the MCP server, whose tools serve
the 32 crystallographic point groups. `crystod-mol` takes a molecule with an
eightfold or twelvefold axis with these tables in every mode (D8h for the
planar C8H8(2-) ring, D4d for crown S8, D6d for staggered bis(benzene)chromium;
[07-07](crystod-mol.md#07-07-molecules-and-clusters-with-a-7--to-18-fold-axis)).
:::

:::{dropdown} From Python (`crystod.group`)

The functions of `crystod.group` that serve the decagonal point groups take
the fourteen symbols and their aliases with the same return shapes (dropdown
"From Python" of section 02-25): `get_character_table` (`"family":
"pentagonal"`, the characters as floats), `icosahedral_irreps`,
`double_group_table`, `double_group_table_text`,
`icosahedral_generate_basis_text`, `icosahedral_degree_decomposition`, the
functions behind `--product`, `--ligand-field` (with `multiplet_levels`,
`crystal_field_parameter_count` and `crystal_field_terms`), `--jahn-teller`,
`--decompose` and `--multiplet`, `tensor_form` and `raman_forms`, and those
of `--isotropy`, `isotropy_subgroups` and `irrep_invariants` (section 02-29,
dropdown "From Python"), and those of `--correlate` and `--coset`,
`correlation_table`, `format_correlation_table`, `double_correlation_table`,
`format_spinor_correlation_table`, `point_group_cosets` and
`format_point_group_cosets` (section 02-35). Every other function raises
`ValueError` naming itself
(`icosahedral_classes is not yet supported for the octagonal point groups.`).
Every function that serves these groups reads `"8"` and
`"12"` as the point groups (`tensor_form("8", "elastic")`). Only
`isotropy_subgroups`, which takes space groups as well, keeps a string of
digits from 1 to 230 a space-group number (`"8"` is Cm there); the point
groups 8 and 12 are `"C8"` and `"C12"` there.

```python
>>> from crystod import group
>>> ct = group.get_character_table("8/mmm")
>>> ct["family"], ct["schoenflies"]
('pentagonal', 'D8h')
>>> ct["class_sizes"]
{'E': 1, 'C8': 2, 'C4': 2, 'C8^3': 2, 'C2': 1, "C2'": 4, "C2''": 4, 'i': 1, 'S8': 2, 'S4': 2, 'S8^3': 2, 'sgh': 1, 'sgv': 4, 'sgd': 4}
>>> group.icosahedral_irreps("8")
[('A', 'GM1', 1), ('B', 'GM2', 1), ('E1', 'GM3GM4', 2), ('E2', 'GM5GM6', 2), ('E3', 'GM7GM8', 2)]
>>> group.double_group_table("822")["characters"]["E1/2"]
('2', '-2', 'sqrt(2+sqrt(2))', '-sqrt(2+sqrt(2))', 'sqrt(2)', '-sqrt(2)', 'sqrt(2-sqrt(2))', '-sqrt(2-sqrt(2))', '0', '0', '0')
>>> group.icosahedral_shell_decomposition("8/mmm", 3)
{'A2u': 1, 'E1u': 1, 'E2u': 1, 'E3u': 1}
>>> group.double_group_product("-82m", "E1")
{'E5/2': 1, 'E7/2': 1}
>>> group.multiplet_levels("1222", "15/2")
{'E1/2': 1, 'E3/2': 1, 'E5/2': 1, 'E7/2': 1, 'E9/2': 2, 'E11/2': 2}
>>> group.jahn_teller_modes("8mm", "E2").active
{'B1': 1, 'B2': 1}
>>> group.tensor_form("-82m", "piezoelectric").independent
()
>>> group.tensor_form("12mm", "piezoelectric").independent
('d15', 'd31', 'd33')
>>> table = group.correlation_table("8/mmm", "4/mmm")
>>> [label for label, rotations in table.orientations], table.conjugates
(['4/mmm (4 || z, 2_x)', '4/mmm (4 || z, 2_(22.5))'], [1, 1])
>>> group.point_group_cosets("12/mmm", "6/mmm").index
2
>>> try:
...     group.icosahedral_classes("8/mmm")
... except ValueError as error:
...     print(f"ValueError: {error}")
...
ValueError: icosahedral_classes is not yet supported for the octagonal point groups.
```
:::

## 02-27. Axial point groups with a principal axis of order 7 to 18 (`--table --point-group 7`, ..., `18/mmm`)

*Example directory: `example/02-27_general_axial_point_groups` (testsuite section 02-27)*

`--table --point-group` prints the character tables of 69 more axial point
groups, the point groups with one principal axis of order n and nothing of
higher order: the seven groups C_n, S_2n, C_nh, D_n, C_nv, D_nd and D_nh for
each of n = 7, 9, 11, 13, 14, 15, 16, 17 and 18 (63 groups), and the six
groups of n = 8, 10 and 12 that sections 02-25 and 02-26 do not have: `-16`
(S16), `-162m` (D8d), `-20` (S20), `-202m` (D10d), `-24` (S24) and `-242m`
(D12d). Together with the pentagonal, decagonal, octagonal and dodecagonal
point groups of sections 02-23, 02-25 and 02-26 they complete the axial point
groups with a principal axis of order 5, 7 to 18. The tables have the layout
of those sections and are computed exactly; a character without a short
closed form is printed as a symbol `c1`, `c2`, ... that a legend under the
table defines. These groups are served by `--table` and by `--isotropy`
(section 02-29), and by `--product`, `--jahn-teller`, `--decompose`,
`--ligand-field` and `--table --spinor`
([section 02-37](#02-37-character-modes-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---product---jahn-teller---decompose---ligand-field---table---spinor)),
and by `--correlate` and `--coset`
([section 02-38](#02-38-correlations-and-cosets-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---correlate---coset)),
and by `--tensor` and `--multiplet`
([section 02-39](#02-39-property-tensors-and-multi-electron-terms-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---tensor---multiplet)),
and by `--basis` and `--generate-basis`
([section 02-40](#02-40-basis-functions-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---basis---generate-basis)):
every point-group mode of this page serves them.

```{seealso}
**Theory:** [Axial point groups with a principal axis of order 7 to 18](theory-representations.md#axial-point-groups-with-a-principal-axis-of-order-7-to-18):
the seven groups of an n-fold axis and their generators, the class names
Cq^p and Sq^p and the rule i C(phi) = sgh C(phi + pi), the characters
2 cos(2 pi k m / n) of C_n and 2 cos(pi k m / n) of the powers of
S = sgh C_2n, the definition of ck = 2 cos(2 pi k / M) and how M is chosen.
```

| Input | Command | Output |
|---|---|---|
| an axial point group with a principal axis of order 7, 9, 11 or 13 to 18, or `-16`, `-162m`, `-20`, `-202m`, `-24`, `-242m` | `crystod-group --table --point-group 72` | terminal: the exact character table and the legend of its symbols |
| a Schoenflies symbol or another alias | `crystod-group --table --point-group C7h` | terminal: the table of -14, under its Hermann-Mauguin symbol |
| a table wider than 100 columns | `crystod-group --table --point-group 14/mmm` | terminal: the table in parts or blocks (dropdown "Wide tables: parts and blocks") |

```bash
crystod-group --table --pg 72
```

```
* Point group *
72

* Character Table *
irrep      E(1)  C7(2)  C7^2(2)  C7^3(2)  C2'(7)
 A1 [GM1]     1      1        1        1       1
 A2 [GM2]     1      1        1        1      -1
 E1 [GM3]     2     c1       c2       c3       0
 E2 [GM4]     2     c2       c3       c1       0
 E3 [GM5]     2     c3       c1       c2       0
c1 = 2cos(2pi/7) = 1.24698, c2 = 2cos(4pi/7) = -0.44504, c3 = 2cos(6pi/7) = -1.80194
```

How to read the output:

- **Columns.** The five classes of D7 with their sizes: E; C7, C7^2 and
  C7^3, the rotations by +-360/7, +-2 x 360/7 and +-3 x 360/7 deg about the
  sevenfold axis z (two each); C2', the seven twofold axes in the xy plane, one
  of them along x.
- **Rows.** A1 and A2 are one-dimensional, the index 1 or 2 the sign on C2';
  E1, E2 and E3 are two-dimensional, Ek with the character 2 cos(2 pi k m / 7)
  on C7^m, so E1 is the irrep of (x, y). The Bethe notation in the brackets
  numbers the rows in printed order, as in the pentagonal point groups.
- **Symbols and legend.** The three values 2 cos(2 pi k / 7) have no short
  closed form, so they are printed as `c1`, `c2`, `c3`, and the line under the
  last row gives each symbol with its definition and its value to five
  decimals. The table is exact: `c1 + c2 + c3 = -1`, and the row E2 holds the
  same three numbers as E1 in another order (2 cos(4 pi m / 7) on C7^m).
  Integers and the values that already have a spelling in CrystOD (`tau`,
  `sqrt(2)`, `sqrt(3)`, ...) are written as such.
- `* Point group *` prints the Hermann-Mauguin symbol of the group whatever
  spelling was typed: `--pg D7` prints this table under `72`.

The other 68 groups have the same kind of table (dropdowns below). A run
takes about 0.3 to 0.4 s on an Apple M3 Ultra, as long as
`--table --pg 10/mmm`; the largest table, 18/mmm (order 72, 24 classes),
takes about 10 ms of that time.

:::{dropdown} The 69 point groups, their symbols and aliases

| n | C_n | S_2n | C_nh | D_n | C_nv | D_nd | D_nh |
|---|---|---|---|---|---|---|---|
| 7 | `7` (C7) | `-7` (S14) | `-14` (C7h) | `72` (D7) | `7m` (C7v) | `-7m` (D7d) | `-14m2` (D7h) |
| 9 | `9` (C9) | `-9` (S18) | `-18` (C9h) | `92` (D9) | `9m` (C9v) | `-9m` (D9d) | `-18m2` (D9h) |
| 11 | `11` (C11) | `-11` (S22) | `-22` (C11h) | `112` (D11) | `11m` (C11v) | `-11m` (D11d) | `-22m2` (D11h) |
| 13 | `13` (C13) | `-13` (S26) | `-26` (C13h) | `132` (D13) | `13m` (C13v) | `-13m` (D13d) | `-26m2` (D13h) |
| 14 | `14` (C14) | `-28` (S28) | `14/m` (C14h) | `1422` (D14) | `14mm` (C14v) | `-282m` (D14d) | `14/mmm` (D14h) |
| 15 | `15` (C15) | `-15` (S30) | `-30` (C15h) | `152` (D15) | `15m` (C15v) | `-15m` (D15d) | `-30m2` (D15h) |
| 16 | `16` (C16) | `-32` (S32) | `16/m` (C16h) | `1622` (D16) | `16mm` (C16v) | `-322m` (D16d) | `16/mmm` (D16h) |
| 17 | `17` (C17) | `-17` (S34) | `-34` (C17h) | `172` (D17) | `17m` (C17v) | `-17m` (D17d) | `-34m2` (D17h) |
| 18 | `18` (C18) | `-36` (S36) | `18/m` (C18h) | `1822` (D18) | `18mm` (C18v) | `-362m` (D18d) | `18/mmm` (D18h) |
| 8 | | `-16` (S16) | | | | `-162m` (D8d) | |
| 10 | | `-20` (S20) | | | | `-202m` (D10d) | |
| 12 | | `-24` (S24) | | | | `-242m` (D12d) | |

The orders are n (C_n), 2n (S_2n, C_nh, D_n, C_nv) and 4n (D_nd, D_nh); the
largest group is 18/mmm = D18h of order 72. The Hermann-Mauguin symbols follow
the rule of the 26 axial groups of sections 02-23, 02-25 and 02-26: for odd n
`n`, `-n`, `-(2n)`, `n2`, `nm`, `-nm`, `-(2n)m2`; for even n `n`, `-(2n)`,
`n/m`, `n22`, `nmm`, `-(2n)2m`, `n/mmm`. Also accepted (the canonical symbol
after the equals sign):

* for odd n, `n/m` = `-(2n)`, `-n2/m` = `-nm` and `-(2n)2m` = `-(2n)m2`:
  `7/m` = `-14`, `-72/m` = `-7m`, `-142m` = `-14m2`, and in the same way for
  n = 9, 11, 13, 15 and 17 (`9/m`, `-92/m`, `-182m`, ..., `17/m`, `-172/m`,
  `-342m`);
* for even n, `-(2n)m2` = `-(2n)2m` and `n/m2/m2/m` = `n/mmm`: `-28m2`,
  `-32m2`, `-36m2`, `-16m2`, `-20m2`, `-24m2` and `14/m2/m2/m`,
  `16/m2/m2/m`, `18/m2/m2/m`;
* the Schoenflies symbols of the table and `C7i`, `C9i`, ..., `C17i` for
  `-7`, `-9`, ..., `-17` (102 aliases in all).

The Hermann-Mauguin symbols are case-sensitive and must be written exactly;
the Schoenflies symbols are not (`c7h`, `d7D`) and take an optional `_` after
the letter (`C_7h`; `C7_h` is unknown). `112` and `11m` (D11 and C11v) are
the point groups of order 22, not monoclinic setting symbols of 2 and m, which
CrystOD does not accept. Every symbol and alias is checked in the tests
against the symbols accepted before, and none of them collides.

Unknown are, among others, `19`, `20`, `24`, `-40`, `D20d`, `S40`, `82`, `8m`,
`122` and `12m`. An unknown symbol gets the error of `--table` with the list
of the 60 other symbols of `--table`, four more lines that
name these groups and two lines on the point groups of linear molecules
([section 02-34](#02-34-point-groups-of-linear-molecules-cv-dh); exit status 1):

```bash
crystod-group --table --pg 19
```

```
ERROR: "19" is not in the point groups.
Choose from: 1, -1, 2, m, 2/m, 222, mm2, mmm, 4, -4, 4/m, 422, 4mm, -42m, 4/mmm, 3, -3, 32, 3m, -3m, 6, -6, 6/m, 622, 6mm, -6m2, 6/mmm, 23, m-3, 432, -43m, m-3m, 235, m-3-5, 5, -5, 52, 5m, -5m, -10, -10m2, 10, 10/m, 1022, 10mm, 10/mmm, 8, -8, 8/m, 822, 8mm, -82m, 8/mmm, 12, -12, 12/m, 1222, 12mm, -122m, 12/mmm
Also the axial point groups with a principal axis of order 7, 9, 11 and 13 to 18 (7, -7, -14, 72,
  7m, -7m, -14m2 = C7, S14, C7h, D7, C7v, D7d, D7h; 14, -28, 14/m, 1422, 14mm, -282m, 14/mmm = C14,
  S28, C14h, D14, C14v, D14d, D14h; ...) and -16, -162m, -20, -202m, -24, -242m (S16, D8d, S20,
  D10d, S24, D12d).
With --table also the point groups of linear molecules: C*v (C_infv, Cinfv) and
  D*h (D_infh, Dinfh).
```
:::

:::{dropdown} Setting, classes and rows

The **setting** is that of the 26 axial groups of sections 02-23, 02-25 and
02-26 with n general (a convention of CrystOD; it is not printed): the
principal axis along z; the twofold axes C2' in the xy plane, one of them
along x, and for even n the axes C2'' halfway between them; sgh the xy plane;
the planes sgv contain a C2' direction, the planes sgd a C2'' direction (even
n) or bisect two C2' axes (odd n, D_nd). The groups are generated by C_n (the
rotation by +360/n deg about z) and in addition by i (S_2n of odd n, n/m of
even n), sgh (C_nh of odd n), C2x (D_n), the mirror plane with the normal y
(C_nv), C2x and i (D_nd of odd n, n/mmm of even n) or C2x and sgh (D_nh of
odd n).
S_2n of even n (`-16`, `-20`, `-24`, `-28`, `-32`, `-36`) is the cyclic group
of the rotoreflection S = sgh C_2n, and D_nd of even n (`-162m`, ...,
`-362m`) is generated by S and C2x.

The **classes** are named by the operation itself, as in the 26 tables: a
rotation about z by 360 p/q deg (p/q in lowest terms, at most 1/2) is
`Cq^p` (`Cq` for p = 1, `C2` for 1/2); a rotoreflection sgh C(phi) with
phi = 360 p/q deg is `Sq^p` for odd p and `Sq^(q-p)` for even p (the class
holds phi and -phi); sgh C(0) is `sgh` and sgh C(180) is `i`. So the product
i Cq^p, the rotoreflection by 180 - 360 p/q deg, gets the name of that angle:
in -7, i C7^3 is the rotoreflection by 360/14 deg and is the column `S14`. In
a cyclic group an operation and its inverse share a column. The order of the
columns: the rotations about z by increasing angle, `C2'`, `C2''`, then `i`
(if the group has it), the rotoreflections by increasing angle, `sgh` (after
them when the group has `i`, before them when it has not), `sgv`, `sgd`. In
S_2n and D_nd of even n the columns are the powers of S by increasing angle,
`E S16 C8 S16^3 C4 S16^5 C8^3 S16^7 C2` in -16, then `C2'` and `sgd`.

The **rows** follow the rules of the 26 tables: `A` and `B` (only for even n,
character -1 on C_n) with the index 1 or 2 by the sign on C2' or sgv; `E1`,
`E2`, ... with the character 2 cos(2 pi k m / n) on C_n^m; `g` and `u` by the
sign under i (S_2n and D_nd of odd n, n/m and n/mmm of even n), `'` and `''`
by the sign under sgh (C_nh and D_nh of odd n). In S_2n and D_nd of even n
the rows are named by the powers of S, `A` and `B` by the character +1 or -1
on S and `E1` ... `E(n-1)` with 2 cos(pi k m / n) on S^m, without primes or
g and u. In C_n, S_2n and C_nh each E row is a pair of complex-conjugate
irreps printed as one row with a pair label (`GM2GM3`). The row order is
`A`, `B`, `E1`, ... (or `A1`, `A2`, `B1`, `B2`, `E1`, ...), all g before all
u and all `'` before all `''`; the Bethe notation numbers the rows in printed
order, a pair takes two numbers and `+` / `-` appear only with the inversion.
There is no T or F: these groups have no irreps of dimension above 2.

```bash
crystod-group --table --pg -7
```

```
* Point group *
-7

* Character Table *
irrep            E(1)  C7(2)  C7^2(2)  C7^3(2)  i(1)  S14(2)  S14^3(2)  S14^5(2)
 Ag  [GM1+]         1      1        1        1     1       1         1         1
 E1g [GM2+GM3+]     2     c1       c2       c3     2      c3        c2        c1
 E2g [GM4+GM5+]     2     c2       c3       c1     2      c1        c3        c2
 E3g [GM6+GM7+]     2     c3       c1       c2     2      c2        c1        c3
 Au  [GM1-]         1      1        1        1    -1      -1        -1        -1
 E1u [GM2-GM3-]     2     c1       c2       c3    -2     -c3       -c2       -c1
 E2u [GM4-GM5-]     2     c2       c3       c1    -2     -c1       -c3       -c2
 E3u [GM6-GM7-]     2     c3       c1       c2    -2     -c2       -c1       -c3
c1 = 2cos(2pi/7) = 1.24698, c2 = 2cos(4pi/7) = -0.44504, c3 = 2cos(6pi/7) = -1.80194
```

```bash
crystod-group --table --pg C7h
```

```
* Point group *
-14

* Character Table *
irrep             E(1)  C7(2)  C7^2(2)  C7^3(2)  sgh(1)  S7(2)  S7^5(2)  S7^3(2)
 A'   [GM1]          1      1        1        1       1      1        1        1
 E1'  [GM2GM3]       2     c1       c2       c3       2     c1       c2       c3
 E2'  [GM4GM5]       2     c2       c3       c1       2     c2       c3       c1
 E3'  [GM6GM7]       2     c3       c1       c2       2     c3       c1       c2
 A''  [GM8]          1      1        1        1      -1     -1       -1       -1
 E1'' [GM9GM10]      2     c1       c2       c3      -2    -c1      -c2      -c3
 E2'' [GM11GM12]     2     c2       c3       c1      -2    -c2      -c3      -c1
 E3'' [GM13GM14]     2     c3       c1       c2      -2    -c3      -c1      -c2
c1 = 2cos(2pi/7) = 1.24698, c2 = 2cos(4pi/7) = -0.44504, c3 = 2cos(6pi/7) = -1.80194
```

```bash
crystod-group --table --pg -14m2
```

```
* Point group *
-14m2

* Character Table *
irrep         E(1)  C7(2)  C7^2(2)  C7^3(2)  C2'(7)  sgh(1)  S7(2)  S7^5(2)  S7^3(2)  sgv(7)
 A1'  [GM1]      1      1        1        1       1       1      1        1        1       1
 A2'  [GM2]      1      1        1        1      -1       1      1        1        1      -1
 E1'  [GM3]      2     c1       c2       c3       0       2     c1       c2       c3       0
 E2'  [GM4]      2     c2       c3       c1       0       2     c2       c3       c1       0
 E3'  [GM5]      2     c3       c1       c2       0       2     c3       c1       c2       0
 A1'' [GM6]      1      1        1        1       1      -1     -1       -1       -1      -1
 A2'' [GM7]      1      1        1        1      -1      -1     -1       -1       -1       1
 E1'' [GM8]      2     c1       c2       c3       0      -2    -c1      -c2      -c3       0
 E2'' [GM9]      2     c2       c3       c1       0      -2    -c2      -c3      -c1       0
 E3'' [GM10]     2     c3       c1       c2       0      -2    -c3      -c1      -c2       0
c1 = 2cos(2pi/7) = 1.24698, c2 = 2cos(4pi/7) = -0.44504, c3 = 2cos(6pi/7) = -1.80194
```

In -14 = C7h and -14m2 = D7h the rotoreflections sgh C(phi) by 360/7,
2 x 360/7 and 3 x 360/7 deg are the columns `S7`, `S7^5` and `S7^3`, and the
characters on them are those of the rotations times the sign under sgh.
:::

:::{dropdown} The values c1, c2, ... and the legend

A character is written as an integer, with an existing spelling of CrystOD if
the value has one (`tau`, `tau-1`, `1-tau`, `-tau`; `sqrt(2)`, `-sqrt(2)`;
`sqrt(3)`, `-sqrt(3)`), and otherwise as `ck` or `-ck` with
ck = 2 cos(2 pi k / M). M is the smallest integer for which every value of
the table that needs a symbol is +-2 cos(2 pi k / M), so the tables of 14,
14/m, 1422, 14mm and 14/mmm use the three symbols of 7 and those of 18 the
symbols of 9 (2 cos(pi / 7) = -c3 with M = 7). The legend lists only the
symbols that occur, in increasing k, so the indices may have gaps: in 9m,
2 cos(6 pi / 9) = -1 is an integer and there is no `c3`:

```bash
crystod-group --table --pg 9m
```

```
* Point group *
9m

* Character Table *
irrep      E(1)  C9(2)  C9^2(2)  C3(2)  C9^4(2)  sgv(9)
 A1 [GM1]     1      1        1      1        1       1
 A2 [GM2]     1      1        1      1        1      -1
 E1 [GM3]     2     c1       c2     -1       c4       0
 E2 [GM4]     2     c2       c4     -1       c1       0
 E3 [GM5]     2     -1       -1      2       -1       0
 E4 [GM6]     2     c4       c1     -1       c2       0
c1 = 2cos(2pi/9) = 1.53209, c2 = 2cos(4pi/9) = 0.34730, c4 = 2cos(8pi/9) = -1.87939
```

A legend wider than 100 columns is wrapped between two entries; a wrapped line
ends with the comma, and the next line starts without indentation:

```bash
crystod-group --table --pg 17
```

```
* Point group *
17

* Character Table *
irrep           E(1)  C17(2)  C17^2(2)  C17^3(2)  C17^4(2)  C17^5(2)  C17^6(2)  C17^7(2)  C17^8(2)
 A  [GM1]          1       1         1         1         1         1         1         1         1
 E1 [GM2GM3]       2      c1        c2        c3        c4        c5        c6        c7        c8
 E2 [GM4GM5]       2      c2        c4        c6        c8        c7        c5        c3        c1
 E3 [GM6GM7]       2      c3        c6        c8        c5        c2        c1        c4        c7
 E4 [GM8GM9]       2      c4        c8        c5        c1        c3        c7        c6        c2
 E5 [GM10GM11]     2      c5        c7        c2        c3        c8        c4        c1        c6
 E6 [GM12GM13]     2      c6        c5        c1        c7        c4        c2        c8        c3
 E7 [GM14GM15]     2      c7        c3        c4        c6        c1        c8        c2        c5
 E8 [GM16GM17]     2      c8        c1        c7        c2        c6        c3        c5        c4
c1 = 2cos(2pi/17) = 1.86494, c2 = 2cos(4pi/17) = 1.47802, c3 = 2cos(6pi/17) = 0.89148,
c4 = 2cos(8pi/17) = 0.18454, c5 = 2cos(10pi/17) = -0.54733, c6 = 2cos(12pi/17) = -1.20527,
c7 = 2cos(14pi/17) = -1.70043, c8 = 2cos(16pi/17) = -1.96595
```

The S-type groups of even n need M = 2n: -16 has `c1` = 2 cos(pi/8) and
`c3` = 2 cos(3 pi/8), and 2 cos(pi/4) keeps its spelling `sqrt(2)`:

```bash
crystod-group --table --pg -16
```

```
* Point group *
-16

* Character Table *
irrep           E(1)    S16(2)     C8(2)  S16^3(2)  C4(2)  S16^5(2)   C8^3(2)  S16^7(2)  C2(1)
 A  [GM1]          1         1         1         1      1         1         1         1      1
 B  [GM2]          1        -1         1        -1      1        -1         1        -1      1
 E1 [GM3GM4]       2        c1   sqrt(2)        c3      0       -c3  -sqrt(2)       -c1     -2
 E2 [GM5GM6]       2   sqrt(2)         0  -sqrt(2)     -2  -sqrt(2)         0   sqrt(2)      2
 E3 [GM7GM8]       2        c3  -sqrt(2)       -c1      0        c1   sqrt(2)       -c3     -2
 E4 [GM9GM10]      2         0        -2         0      2         0        -2         0      2
 E5 [GM11GM12]     2       -c3  -sqrt(2)        c1      0       -c1   sqrt(2)        c3     -2
 E6 [GM13GM14]     2  -sqrt(2)         0   sqrt(2)     -2   sqrt(2)         0  -sqrt(2)      2
 E7 [GM15GM16]     2       -c1   sqrt(2)       -c3      0        c3  -sqrt(2)        c1     -2
c1 = 2cos(pi/8) = 1.84776, c3 = 2cos(3pi/8) = 0.76537
```

A table without symbols has no legend; the 26 tables of sections 02-23, 02-25
and 02-26 do not change.
:::

:::{dropdown} Wide tables: parts and blocks

No line is longer than 100 columns. A table that fits is printed in one
piece. Otherwise it is first printed in the parts `proper classes:` and
`improper classes:`, each with the row labels, as the tables of 10/mmm and
8/mmm:

```bash
crystod-group --table --pg 14/mmm
```

```
* Point group *
14/mmm

* Character Table *
proper classes:
irrep         E(1)  C14(2)  C7(2)  C14^3(2)  C7^2(2)  C14^5(2)  C7^3(2)  C2(1)  C2'(7)  C2''(7)
 A1g [GM1+]      1       1      1         1        1         1        1      1       1        1
 A2g [GM2+]      1       1      1         1        1         1        1      1      -1       -1
 B1g [GM3+]      1      -1      1        -1        1        -1        1     -1       1       -1
 B2g [GM4+]      1      -1      1        -1        1        -1        1     -1      -1        1
 E1g [GM5+]      2     -c3     c1       -c2       c2       -c1       c3     -2       0        0
 E2g [GM6+]      2      c1     c2        c3       c3        c2       c1      2       0        0
 E3g [GM7+]      2     -c2     c3       -c1       c1       -c3       c2     -2       0        0
 E4g [GM8+]      2      c2     c3        c1       c1        c3       c2      2       0        0
 E5g [GM9+]      2     -c1     c2       -c3       c3       -c2       c1     -2       0        0
 E6g [GM10+]     2      c3     c1        c2       c2        c1       c3      2       0        0
 A1u [GM1-]      1       1      1         1        1         1        1      1       1        1
 A2u [GM2-]      1       1      1         1        1         1        1      1      -1       -1
 B1u [GM3-]      1      -1      1        -1        1        -1        1     -1       1       -1
 B2u [GM4-]      1      -1      1        -1        1        -1        1     -1      -1        1
 E1u [GM5-]      2     -c3     c1       -c2       c2       -c1       c3     -2       0        0
 E2u [GM6-]      2      c1     c2        c3       c3        c2       c1      2       0        0
 E3u [GM7-]      2     -c2     c3       -c1       c1       -c3       c2     -2       0        0
 E4u [GM8-]      2      c2     c3        c1       c1        c3       c2      2       0        0
 E5u [GM9-]      2     -c1     c2       -c3       c3       -c2       c1     -2       0        0
 E6u [GM10-]     2      c3     c1        c2       c2        c1       c3      2       0        0
improper classes:
irrep         i(1)  S14(2)  S7(2)  S14^3(2)  S7^5(2)  S14^5(2)  S7^3(2)  sgh(1)  sgv(7)  sgd(7)
 A1g [GM1+]      1       1      1         1        1         1        1       1       1       1
 A2g [GM2+]      1       1      1         1        1         1        1       1      -1      -1
 B1g [GM3+]      1       1     -1         1       -1         1       -1      -1      -1       1
 B2g [GM4+]      1       1     -1         1       -1         1       -1      -1       1      -1
 E1g [GM5+]      2      c3    -c1        c2      -c2        c1      -c3      -2       0       0
 E2g [GM6+]      2      c1     c2        c3       c3        c2       c1       2       0       0
 E3g [GM7+]      2      c2    -c3        c1      -c1        c3      -c2      -2       0       0
 E4g [GM8+]      2      c2     c3        c1       c1        c3       c2       2       0       0
 E5g [GM9+]      2      c1    -c2        c3      -c3        c2      -c1      -2       0       0
 E6g [GM10+]     2      c3     c1        c2       c2        c1       c3       2       0       0
 A1u [GM1-]     -1      -1     -1        -1       -1        -1       -1      -1      -1      -1
 A2u [GM2-]     -1      -1     -1        -1       -1        -1       -1      -1       1       1
 B1u [GM3-]     -1      -1      1        -1        1        -1        1       1       1      -1
 B2u [GM4-]     -1      -1      1        -1        1        -1        1       1      -1       1
 E1u [GM5-]     -2     -c3     c1       -c2       c2       -c1       c3       2       0       0
 E2u [GM6-]     -2     -c1    -c2       -c3      -c3       -c2      -c1      -2       0       0
 E3u [GM7-]     -2     -c2     c3       -c1       c1       -c3       c2       2       0       0
 E4u [GM8-]     -2     -c2    -c3       -c1      -c1       -c3      -c2      -2       0       0
 E5u [GM9-]     -2     -c1     c2       -c3       c3       -c2       c1       2       0       0
 E6u [GM10-]    -2     -c3    -c1       -c2      -c2       -c1      -c3      -2       0       0
c1 = 2cos(2pi/7) = 1.24698, c2 = 2cos(4pi/7) = -0.44504, c3 = 2cos(6pi/7) = -1.80194
```

A piece that is still wider than 100 columns is cut into blocks of whole
columns, each with the header line and every row. A piece is cut into as few
blocks as possible, and its columns are distributed over them as evenly as
possible, the earlier blocks taking the extra column (12 columns in two
blocks print as 6 + 6, 13 as 7 + 6). The title of a block names its columns,
counted inside its piece: `columns 1 to 6:` in a table without parts,
`proper classes, columns 1 to 6:`, and `improper classes, columns 1 to 6:`,
where the count restarts at 1; a block of a single column would be titled
`column a:`. The columns of S_2n and D_nd of even n alternate between proper
and improper operations, so these tables are never split into the two parts;
when they are too wide they are cut into blocks titled `columns a to b:`
only. The legend comes once, after the last block. D8d has 11 columns, cut
into 6 + 5:

```bash
crystod-group --table --pg -162m
```

```
* Point group *
-162m

* Character Table *
columns 1 to 6:
irrep       E(1)    S16(2)     C8(2)  S16^3(2)  C4(2)  S16^5(2)
 A1 [GM1]      1         1         1         1      1         1
 A2 [GM2]      1         1         1         1      1         1
 B1 [GM3]      1        -1         1        -1      1        -1
 B2 [GM4]      1        -1         1        -1      1        -1
 E1 [GM5]      2        c1   sqrt(2)        c3      0       -c3
 E2 [GM6]      2   sqrt(2)         0  -sqrt(2)     -2  -sqrt(2)
 E3 [GM7]      2        c3  -sqrt(2)       -c1      0        c1
 E4 [GM8]      2         0        -2         0      2         0
 E5 [GM9]      2       -c3  -sqrt(2)        c1      0       -c1
 E6 [GM10]     2  -sqrt(2)         0   sqrt(2)     -2   sqrt(2)
 E7 [GM11]     2       -c1   sqrt(2)       -c3      0        c3
columns 7 to 11:
irrep        C8^3(2)  S16^7(2)  C2(1)  C2'(8)  sgd(8)
 A1 [GM1]          1         1      1       1       1
 A2 [GM2]          1         1      1      -1      -1
 B1 [GM3]          1        -1      1       1      -1
 B2 [GM4]          1        -1      1      -1       1
 E1 [GM5]   -sqrt(2)       -c1     -2       0       0
 E2 [GM6]          0   sqrt(2)      2       0       0
 E3 [GM7]    sqrt(2)       -c3     -2       0       0
 E4 [GM8]         -2         0      2       0       0
 E5 [GM9]    sqrt(2)        c3     -2       0       0
 E6 [GM10]         0  -sqrt(2)      2       0       0
 E7 [GM11]  -sqrt(2)        c1     -2       0       0
c1 = 2cos(pi/8) = 1.84776, c3 = 2cos(3pi/8) = 0.76537
```
:::

:::{dropdown} What is not available

Every point-group mode of this page takes the 69 groups as `--pg`; the last
two, `--basis` and `--generate-basis`, since section 02-40, where
`crystod-group --basis x y z --pg D8d` gives `B2: [z]` and `E1: [x, y]`.
One of the 69 groups as `--subgroup` of a point group outside them gets the
sentence that this point group prints for any other type it does not
contain, with the list of its subgroup types (exit status 1; one line for a
crystallographic point group, lines of at most 100 columns for the others,
section 02-38):

```bash
crystod-group --correlate --pg m-3m --subgroup 72
```

```
ERROR: 72 is not a subgroup of m-3m (its subgroup types: 1, -1, 2, m, 2/m, 222, mm2, mmm, 4, -4, 4/m, 422, 4mm, -42m, 4/mmm, 3, -3, 32, 3m, -3m, 23, m-3, 432, -43m, m-3m).
```

Not available either: the MCP server, whose tools serve the 32
crystallographic point groups (the isotropy subgroups of these groups are in
section 02-29; their products, Jahn-Teller modes, decompositions,
ligand-field levels and double groups in section 02-37; their correlation
tables and cosets in section 02-38; their property tensors and
multi-electron terms in section 02-39; their basis functions in section
02-40).
`crystod-mol` takes a molecule of these groups with these tables in every
mode (D7h for the tropylium cation, D9h for C9H9(-); the characters are
printed with the symbols ck of the legend;
[07-07](crystod-mol.md#07-07-molecules-and-clusters-with-a-7--to-18-fold-axis)).
:::

:::{dropdown} From Python (`crystod.group`, `crystod.axial_tables`)

`group.get_character_table` and `group.icosahedral_irreps` take the 69
symbols and their aliases with the return shapes they have for 10/mmm
(`"family": "general_axial"`, the characters as floats), and
`group.isotropy_subgroups` and `group.irrep_invariants` give their isotropy
subgroups and invariants (section 02-29), and the functions of
`--product`, `--jahn-teller`, `--decompose`, `--ligand-field` and
`--table --spinor` (section 02-37), of `--correlate` and `--coset`
(section 02-38), of `--tensor` and `--multiplet` (section 02-39) and of
`--basis` and `--generate-basis` (section 02-40) serve them; every other
function of `crystod.group` (`icosahedral_table_text`,
`icosahedral_classes`, `icosahedral_partner_sets`, ...) raises
`ValueError` naming itself, except
`generalized_elasticity`, which keeps its message (defined for 235, m-3-5
and the pentagonal, decagonal, octagonal and dodecagonal point groups
only). The module `crystod.axial_tables` (standard library only) computes the
tables; `axial_tables.format_table(symbol)` returns the printed text (with a
leading newline and without the final one),
`axial_tables.legend(symbol)` the symbols with their definitions and values,
and `axial_tables.self_check()` checks all 69 groups and the 26 axial groups
of the engine of sections 02-23, 02-25 and 02-26 in exact arithmetic: each
group is built from exact 3x3 matrices, each printed column is one conjugacy
class with the printed size and name, the class sizes add up to the order,
the rows are orthonormal, the squared dimensions add up to the order, and the
number of rows equals the number of classes (about 2 s on an Apple M3 Ultra).
`isotropy_subgroups`, which takes space groups as well, keeps a string of
digits from 1 to 230 a space-group number (`"72"` is Ibam there); the point
group 72 is `"D7"` there.

```python
>>> from crystod import group
>>> ct = group.get_character_table("D7")
>>> ct["symbol"], ct["schoenflies"], ct["family"]
('72', 'D7', 'general_axial')
>>> ct["class_sizes"]
{'E': 1, 'C7': 2, 'C7^2': 2, 'C7^3': 2, "C2'": 7}
>>> group.icosahedral_irreps("-14")
[("A'", 'GM1', 1), ("E1'", 'GM2GM3', 2), ("E2'", 'GM4GM5', 2), ("E3'", 'GM6GM7', 2), ("A''", 'GM8', 1), ("E1''", 'GM9GM10', 2), ("E2''", 'GM11GM12', 2), ("E3''", 'GM13GM14', 2)]
>>> from crystod import axial_tables
>>> axial_tables.legend("72")
[('c1', '2cos(2pi/7)', 1.2469796037174672), ('c2', '2cos(4pi/7)', -0.4450418679126287), ('c3', '2cos(6pi/7)', -1.801937735804838)]
>>> print(axial_tables.format_table("92"))
<BLANKLINE>
* Point group *
92
<BLANKLINE>
* Character Table *
irrep      E(1)  C9(2)  C9^2(2)  C3(2)  C9^4(2)  C2'(9)
 A1 [GM1]     1      1        1      1        1       1
 A2 [GM2]     1      1        1      1        1      -1
 E1 [GM3]     2     c1       c2     -1       c4       0
 E2 [GM4]     2     c2       c4     -1       c1       0
 E3 [GM5]     2     -1       -1      2       -1       0
 E4 [GM6]     2     c4       c1     -1       c2       0
c1 = 2cos(2pi/9) = 1.53209, c2 = 2cos(4pi/9) = 0.34730, c4 = 2cos(8pi/9) = -1.87939
>>> try:
...     group.icosahedral_table_text("72")
... except ValueError as error:
...     print(f"ValueError: {error}")
...
ValueError: icosahedral_table_text is not yet supported for the point group 72.
```
:::

## 02-29. Isotropy subgroups of the axial point groups with a principal axis of order 7 to 18 (`--isotropy`)

*Example directory: `example/02-29_axial_point_group_isotropy` (testsuite section 02-29)*

`--isotropy --point-group PG --irrep IR [--invariants [--degree N]]`
(section 02-12) serves 83 more axial point groups: the fourteen octagonal and
dodecagonal point groups of section 02-26 (`8`, `-8`, `8/m`, `822`, `8mm`,
`-82m`, `8/mmm`, `12`, `-12`, `12/m`, `1222`, `12mm`, `-122m`, `12/mmm`) and
the 69 axial point groups of section 02-27, those with a principal axis of
order 7, 9, 11 and 13 to 18 (`7`, `-7`, `-14`, `72`, ..., `18/mmm`) and
`-16`, `-162m`, `-20`, `-202m`, `-24`, `-242m`. Here, as in the title, the
order n of the principal axis is the order of the rotation axis of a family
of seven groups C_n, S_2n, C_nh, D_n, C_nv, D_nd, D_nh (dropdown "The 83
point groups"); `-8`, `-82m`, `-12` and `-122m` (S8, D4d, S12, D6d), whose
rotation axes have the order 4 and 6, belong to the octagonal and
dodecagonal point groups. With the 32 crystallographic
point groups (section 02-11) and the fourteen groups with a fivefold or
tenfold axis (section 02-12), `--isotropy` now takes every point group that
`--table` takes, 129 in all. The output has the form of section 02-12: the
basis of the order parameter, then one row per conjugacy class of isotropy
subgroups with the direction, the subgroup type, its order and its index
(the number of domains); `--invariants` gives the Landau condition and the
invariant polynomials up to degree 4, or `--degree N` up to 6. The irreps of
these groups have the dimension 1 or 2, so a table has one, two or three
rows. Everything is exact: the module `crystod.axial_isotropy` works in the
model of the character tables of section 02-27 (integers and fractions of a
turn), and a direction that has no rational member is written with a
tangent, `(a,tan(pi/8) a)`.

```{seealso}
**Theory:** [Isotropy subgroups and invariants of the axial point groups with a principal axis of order 7 to 18](theory-representations.md#isotropy-subgroups-and-invariants-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18-crystod-group---isotropy):
the action of the group on the plane of Re and Im of w^j z^p, the kernel and
the image C_m' or D_m', the classes of fixed lines, the directions with a
tangent, and the invariants |zeta|^2, Re zeta^m' and Im zeta^m'.
```

| Input | Command | Output |
|---|---|---|
| point group and one irrep | `crystod-group --isotropy --point-group 72 --irrep E1` | terminal: the basis of the order parameter and one row per isotropy subgroup (direction, subgroup type, order, index) |
| the same, a Schoenflies symbol and the Bethe notation | `crystod-group --isotropy --pg D7 --irrep GM3` | the same table, under the symbol `72` |
| an octagonal or dodecagonal point group | `crystod-group --isotropy --pg 8mm --irrep E1` | terminal: the same table; a direction without a rational member is written with a tangent |
| a pair row of a cyclic group (C_n, S_2n, C_nh) | `crystod-group --isotropy --pg 7 --irrep GM2GM3` | terminal: one row, the irrep printed by its Mulliken name `E1` |
| point group, one irrep and the Landau expansion | `crystod-group --isotropy --pg 12mm --irrep E4 --invariants [--degree N]` | terminal: the Landau condition and the invariant polynomials up to degree N (default 4, at most 6) |

The point group 72 (D7) and its vector irrep E1:

```bash
crystod-group --isotropy --pg 72 --irrep E1
```

```
* Point group *
72

* Irrep *
E1: order parameter dimension 2

* Basis of the order parameter *
E1: [x, y]

* Order parameter directions and isotropy subgroups *
irrep            subgroup  order  index
E1(a,0)          2         2      7
E1(a,b)          1         1      14
```

The one-dimensional irrep A2 of the same group:

```bash
crystod-group --isotropy --pg 72 --irrep A2
```

```
* Point group *
72

* Irrep *
A2: order parameter dimension 1

* Basis of the order parameter *
A2: [z]

* Order parameter directions and isotropy subgroups *
irrep            subgroup  order  index
A2(a)            7         7      2
```

How to read the output:

- `* Point group *` is the canonical symbol of the group (`--pg D7` prints
  `72`), and `* Irrep *` the Mulliken name of the irrep, typed as a Mulliken
  name or in Bethe notation, with the dimension of the order parameter.
- **Basis of the order parameter.** With $w = x + iy$ the partner functions
  are $\mathrm{Re}\,(w^j z^p)/k_1$ and $\mathrm{Im}\,(w^j z^p)/k_2$
  ($p = 0$ or 1), each divided by the common factor of its integer
  coefficients, of the lowest degree $j + p$ that carries the irrep; a
  one-dimensional irrep has one of them, the identity irrep the constant `1`.
  They are written as `--generate-basis` writes them for the octagonal and
  dodecagonal point groups (section 02-26). E1 of 72 is the vector
  $(x, y)$ in the xy plane, A2 the component $z$, which the twofold axes
  C2' reverse.
- **Rows.** `E1(a,0)` is the vector along x, whose stabiliser is the
  subgroup `2` = {E, C2'} with the twofold axis C2' along x; the seven C2'
  axes of D7 give seven such directions (`index` 7). `E1(a,b)` is the general
  direction; its subgroup is the kernel of the irrep, here `1`, with
  $|G|/|K| = 14$ domains. For A2, `A2(a)` has the subgroup `7` (C7), the
  rotations about z, and two domains, $\pm a$.
- **Number of rows.** The identity irrep has one row, the group itself, with
  index 1, and every other one-dimensional irrep one row, its kernel, with
  index 2. A two-dimensional irrep of a group without twofold axes or mirrors
  that contain z (C_n, S_2n, C_nh) has one row, `(a,b)`, the kernel. In the
  other groups (D_n, C_nv, D_nd, D_nh) the irrep maps G onto the symmetry
  group $D_{m'}$ of a regular $m'$-gon in the plane of the order parameter
  ($m'$ = the number of rotations in the image, at least 3); the directions
  along the lines of its reflections are isotropy directions, one row when
  $m'$ is odd and two when $m'$ is even, each with the subgroup of order
  $2|K|$ and the index $m'$, and the general direction `(a,b)` has the
  kernel $K$ and the index $2m'$:

  $$
  [G : H_{\text{line}}] = m' = \frac{|G|}{2|K|}, \qquad [G : K] = 2m' .
  $$

  For E1 of 72, $m' = 7$ and $|K| = 1$: one row of index 7 and the general
  row of index 14.
- **Directions.** `(a,0)`, `(0,a)` and `(a,b)` are directions in the plane of
  the order parameter, with the components on the two printed functions,
  not the x or y axis of space: in -9m (D9d) the basis of E4u carries the
  factor z, and `E4u(0,a)` is the line of the twofold axis C2' along x
  (subgroup `2`), `E4u(a,0)` that of a mirror sgd (subgroup `m`).
- **Equal symbols.** Two rows with the same subgroup symbol (`m` and `m` in
  8mm E1, `mmm` and `mmm` in 16/mmm E2g below) are two different subgroups
  that are not conjugate in G: they hold elements of different classes, as
  the rule of the order of the rows below states (the twofold axes C2' or
  C2'', the planes sgv or sgd).
- **Domains.** The index is the number of domains in the orbit of the
  printed direction. When $m'$ is odd, the directions $a$ and $-a$ of a line
  are not equivalent (no element maps one onto the other), so the index
  $m'$ counts the domains of one sign: E1(a,0) of 72 has index 7, the
  vector along one of the seven axes C2' in one sense, and the seven domains
  of $-a$, the opposite senses, come in addition (14 in all, with the same
  seven subgroups). When
  $m'$ is even, $-a$ is in the orbit and is counted by the index.
- Every row is checked exactly: the character of the printed functions is
  the row of `--table`, dim Fix(H) = (1/|H|) sum chi(h), and the stabiliser
  of the printed direction is the printed subgroup.

The spelling `--irrep GM1+` (a Bethe label with a parity) is refused with the list of the irreps.
D7 has no inversion, so its Bethe notation, GM1 to GM5, has no `+` or `-`:

```bash
crystod-group --isotropy --pg 72 --irrep GM1+
```

```
ERROR: "GM1+" is not in irreps of 72.
Choose from: A1, A2, E1, E2, E3
(or in Bethe notation: GM1, GM2, GM3, GM4, GM5)
```

`--irrep GM1` is A1, whose single row is the group itself (`A1(a)`, `72`,
order 14, index 1), and `--pg D7 --irrep GM3` prints the table of E1 above.

**Directions written with a tangent.** In 8mm (C8v) the eight vertical
mirrors fall into two classes, the planes sgv at the azimuths 0, 45, 90 and
135 degrees and the planes sgd halfway between them:

```bash
crystod-group --isotropy --pg 8mm --irrep E1
```

```
* Point group *
8mm

* Irrep *
E1: order parameter dimension 2

* Basis of the order parameter *
E1: [x, y]

* Order parameter directions and isotropy subgroups *
irrep              subgroup  order  index
E1(0,a)            m         2      8
E1(a,tan(pi/8) a)  m         2      8
E1(a,b)            1         1      16
```

- `E1(0,a)` is a vector along y, in the mirror plane yz. The class of the
  planes sgv holds both axes, x and y (and the two diagonals); of its members
  the simplest direction is printed, and `(0,a)` comes before `(a,0)` in the
  order of the strings, as `E(0,a)` of 4mm.
- `E1(a,tan(pi/8) a)` is a vector in the mirror plane sgd at 22.5 degrees
  from x: the direction $(\cos 22.5^\circ, \sin 22.5^\circ)$, written with the
  first component `a`. No member of this class has rational components, so
  the ratio is written as a tangent, exactly:

  $$
  \tan\frac{\pi}{8} = \sqrt 2 - 1 = 0.41421\ldots
  $$

- In general the line at the angle $\varphi$ in the plane of
  $\mathrm{Re}\,u$ and $\mathrm{Im}\,u$ has the components
  $(k_1\cos\varphi,\ k_2\sin\varphi)$ on the printed basis, and a class of
  lines without a rational member is printed by its member at the smallest
  positive angle, $\varphi = \pi/m'$, as `(a,<r>tan(pi/<m'>) a)` with the
  integer $r = k_2/k_1$ (left out when it is 1). This happens exactly when
  $m'$ is a multiple of 8 (60 rows of the 83 groups, with $m'$ = 8, 16, 24
  or 32); the seven forms are `(a,tan(pi/8) a)`, `(a,2tan(pi/8) a)`,
  `(a,4tan(pi/8) a)`, `(a,tan(pi/16) a)`, `(a,2tan(pi/16) a)`,
  `(a,tan(pi/24) a)` and `(a,tan(pi/32) a)`. Every other class contains one
  of the lines at 0, 45, 90 or 135 degrees and is printed with integers,
  `(a,0)`, `(0,a)` or `(a,ra)`.

The quadrupole E2g of 16/mmm has $k_2 = 2$ (its second function $xy$ is
$\mathrm{Im}\,w^2 / 2$), so the factor 2 appears in front of the tangent:

```bash
crystod-group --isotropy --pg 16/mmm --irrep E2g
```

```
* Point group *
16/mmm

* Irrep *
E2g: order parameter dimension 2

* Basis of the order parameter *
E2g: [x^2 - y^2, xy]

* Order parameter directions and isotropy subgroups *
irrep                subgroup  order  index
E2g(0,a)             mmm       8      8
E2g(a,2tan(pi/8) a)  mmm       8      8
E2g(a,b)             2/m       4      16
```

The order parameter $Q_1(x^2 - y^2) + Q_2\,xy$ with $Q_2 = 2\tan(\pi/8)\,Q_1$
is $Q_1\,\mathrm{Re}\,[(1 - i\tan(\pi/8))\,w^2]$, a quadrupole whose axes
are turned by $\pi/16$ = 11.25 degrees from x, onto a twofold axis C2'' of
D16h. In 8mm, E2 has $m' = 4$; its second class holds the line at 45 degrees
of the plane of the order parameter, and it prints integers, `E2(0,a)` and `E2(a,2a)` (both `mm2`, index 4).

**Two rows of the same index.** When $m'$ is even the two classes of lines
give two rows of the same index, and their subgroup names may be equal (two
`m` above). The order of the two rows is: (1) the subgroup that contains
twofold axes in the xy plane comes before the one that contains none (`2`
before `m`, `222` before `mm2`, `422` before `4mm`); (2) otherwise the class
of lines that holds the line of the twofold axis C2' along x (in D_n, D_nd
and D_nh), or of the mirror y -> -y (in C_nv), comes first. Rule (1) decides
in -82m (D4d):

```bash
crystod-group --isotropy --pg -82m --irrep E1
```

```
* Point group *
-82m

* Irrep *
E1: order parameter dimension 2

* Basis of the order parameter *
E1: [x, y]

* Order parameter directions and isotropy subgroups *
irrep              subgroup  order  index
E1(0,a)            2         2      8
E1(a,tan(pi/8) a)  m         2      8
E1(a,b)            1         1      16
```

`2` is {E, C2'} with the twofold axis along y (a member of the class of
C2' along x), `m` the mirror sgd at 22.5 degrees. Rule (2) decides in 1622
(D16), where both subgroups are `2`:

```bash
crystod-group --isotropy --pg 1622 --irrep E1
```

```
* Point group *
1622

* Irrep *
E1: order parameter dimension 2

* Basis of the order parameter *
E1: [x, y]

* Order parameter directions and isotropy subgroups *
irrep               subgroup  order  index
E1(0,a)             2         2      16
E1(a,tan(pi/16) a)  2         2      16
E1(a,b)             1         1      32
```

The first row is the class of the axes C2' (along x, and also along y,
which is printed); the second the class of the axes C2'' at 11.25 degrees.
The rule speaks of the class of lines, not of the printed member: the class
of C2' along x prints `(0,a)` here. In 12mm (C12v) the two classes of E1 are
printed `E1(0,a)` (the class of the mirrors sgv, which holds both axes) and
`E1(a,a)` (the mirrors sgd at 45 degrees), both `m`, index 12.

**Landau condition.** A cubic invariant exists exactly when $m' = 3$ (and
for the identity irrep). The identity irrep breaks no symmetry (its single
row is the group itself, and `I1_1 = Q1` is an invariant of degree 1), so the
Landau lines printed for it, `violated (1 cubic invariant)` and `forbidden`,
have no meaning for it; they are printed in the same way for every point
group that `--invariants` serves (section 02-12). E4 of 12mm (C12v) has
$m' = 3$: the rotation by 30 degrees turns $w^4$ by 120 degrees, so the
image is $D_3$:

```bash
crystod-group --isotropy --pg 12mm --irrep E4 --invariants
```

```
* Point group *
12mm

* Irrep *
E4: order parameter dimension 2
  Landau condition: violated (1 cubic invariant)
  -> a continuous transition is forbidden (Landau)

* Basis of the order parameter *
E4: [x^4 - 6 x^2 y^2 + y^4, x^3 y - xy^3]

* Invariant polynomials (degree <= 4) *
Order-parameter components: (Q1, Q2), in the order of the basis of the order parameter
degree 2: 1 invariant
  I2_1 = Q1^2 + 1/16*Q2^2
degree 3: 1 invariant
  I3_1 = Q1^3 - 3/16*Q1*Q2^2
degree 4: 1 invariant (1 from lower degrees, 0 new)
  I2_1^2
Numbers of invariants checked against the Molien series.
```

- The second function is $\mathrm{Im}\,w^4/4$, so with
  $\zeta = Q_1 + iQ_2/4$ the invariants are $I_{2,1} = |\zeta|^2$ and
  $I_{3,1} = \mathrm{Re}\,\zeta^3$: the weight 1/16 and the coefficient
  -3/16 come from the factor 4, not from the group.
- The cubic invariant forbids a continuous transition driven by E4 alone.
  Without `--invariants` the table has the rows `E4(a,0)` (`4mm`, order 8,
  index 3) and `E4(a,b)` (`4`, order 4, index 6): one class of lines, since
  $m' = 3$ is odd, and the directions $\pm a$ along a line are not
  equivalent (the cubic term has opposite signs on them).
- In the 83 groups 30 irreps have $m' = 3$: E3 (E3g, E3') of the seven
  groups of n = 9, E4 (E4g) of the seven dodecagonal point groups, E5 (E5g,
  E5') of the seven groups of n = 15, E6 (E6g) of 18, 18/m, 1822, 18mm and
  18/mmm, E12 of -36 and -362m, and E8 of -24 and -242m (S_2n and D_nd of
  even n number their rows by the powers of S). A cyclic image $C_3$ (C_n,
  S_2n, C_nh) has two cubic invariants, $\mathrm{Re}\,\zeta^3$ and
  $\mathrm{Im}\,\zeta^3$, a dihedral image one.

**Pairs, ties and long functions.** A complex-conjugate pair of a cyclic
group is one real two-dimensional irrep, typed by its pair label or its
Mulliken name and printed by the Mulliken name; the group 7 (C7) has no
element that fixes a vector of the xy plane other than E, so the only row is
the general one:

```bash
crystod-group --isotropy --pg 7 --irrep GM2GM3
```

```
* Point group *
7

* Irrep *
E1: order parameter dimension 2

* Basis of the order parameter *
E1: [x, y]

* Order parameter directions and isotropy subgroups *
irrep            subgroup  order  index
E1(a,b)          1         1      7
```

A single member of a pair (`GM2` of 7) is refused with the list of the
irreps. In some rows two function pairs of the same lowest degree carry the
irrep; the one with the smaller power of w is taken, as `--generate-basis`
lists them first. E3g of -7 (S14) is carried by $z\,w^3$ and by $w^4$, both
of degree 4:

```bash
crystod-group --isotropy --pg -7 --irrep E3g
```

```
* Point group *
-7

* Irrep *
E3g: order parameter dimension 2

* Basis of the order parameter *
E3g: [x^3 z - 3 xy^2 z, 3 x^2 yz - y^3 z]

* Order parameter directions and isotropy subgroups *
irrep            subgroup  order  index
E3g(a,b)         -1        2      7
```

The kernel is `-1` (the inversion acts trivially on a g irrep). These ties
occur in 32 rows of the 95 axial groups: the one-dimensional B rows of C_n
and the Bg / Bu rows of C_nh for even n (Re against Im of $w^{n/2}$), and
the row E_kg or E_ku with k = (n - 1)/2 of S_2n and D_nd for odd n (E3g of -7
and -7m, E4u of -9 and -9m, ...). The subgroups, their orders and indices
and the order of the rows do not depend on which of the two candidates is
taken. Besides the basis, the choice changes the coefficients of the
invariants of the 14 two-dimensional rows and, in the rows E_k of the groups
D_nd of odd n alone (-7m E3g, -9m E4u, -11m E5g, -13m E6u, -15m E7g, -17m
E8u; -5m E2u of section 02-12), the direction labels: the other candidate
would print `(a,0)` instead of `(0,a)` in a row with one class of lines (-7m
E3g) and exchange `(0,a)` and `(a,0)` in a row with two (-9m E4u).

A function too long for one line is wrapped as `--generate-basis` wraps it.
The widest line of the 83 groups (98 columns) is that of A2g of 16/mmm, a
function of degree 16; the functions of the highest degree, 19, are those of
A2 of -362m and A1u of 18/mmm:

```bash
crystod-group --isotropy --pg 16/mmm --irrep A2g
```

```
* Point group *
16/mmm

* Irrep *
A2g: order parameter dimension 1

* Basis of the order parameter *
A2g: [x^15 y - 35 x^13 y^3 + 273 x^11 y^5 - 715 x^9 y^7 + 715 x^7 y^9 - 273 x^5 y^11 + 35 x^3 y^13
        - xy^15]

* Order parameter directions and isotropy subgroups *
irrep            subgroup  order  index
A2g(a)           16/m      32     2
```

The function is $\mathrm{Im}\,w^{16}/16$, the polynomial of lowest degree
that the rotations about z leave invariant and the sixteen vertical mirrors
reverse.

What `--isotropy` does not do for these groups: it names a subgroup by its
type only. `--correlate` and `--coset` serve the fourteen octagonal and
dodecagonal point groups (section 02-35) and the 69 other axial point groups
(section 02-38); there the subgroup of a row can be correlated and listed by
coset in each of its orientations. The names `2`,
`m`, `mm2` and `2/m` stand for subgroups in different orientations: `2` is
the rotation about z in `-8` E2 (`E2(a,b)`, the kernel) and a twofold axis in
the xy plane in 72 E1; `m` is the plane sgh in -14 E1' (`E1'(a,b)`, the
kernel) and a vertical mirror in 8mm E1. The
direction decides: the subgroup of a line row is the kernel together with
the twofold axes C2' or C2'' in the xy plane, or the vertical mirrors, whose
line in the plane of the order parameter is the printed direction, and the
rules (1) and (2) above fix which of two rows of one index comes first. As in
section 02-12: one irrep at a time, no double-valued irreps (`--spinor`), no
energies, no MCP tool and no `crystod-mol`.

A run takes about 0.3 s on an Apple M3 Ultra, about as long as
`--isotropy --pg 10/mmm`; the 986 irreps of the 83 groups take about 2 s in
one Python process.

:::{dropdown} The 83 point groups
By the order n of the principal axis and the seven kinds of axial groups
(the symbols of sections 02-26 and 02-27; the aliases of those sections are
accepted as well):

| n | C_n | S_2n | C_nh | D_n | C_nv | D_nd | D_nh |
|---|---|---|---|---|---|---|---|
| 4 | | `-8` (S8) | | | | `-82m` (D4d) | |
| 6 | | `-12` (S12) | | | | `-122m` (D6d) | |
| 7 | `7` (C7) | `-7` (S14) | `-14` (C7h) | `72` (D7) | `7m` (C7v) | `-7m` (D7d) | `-14m2` (D7h) |
| 8 | `8` (C8) | `-16` (S16) | `8/m` (C8h) | `822` (D8) | `8mm` (C8v) | `-162m` (D8d) | `8/mmm` (D8h) |
| 9 | `9` (C9) | `-9` (S18) | `-18` (C9h) | `92` (D9) | `9m` (C9v) | `-9m` (D9d) | `-18m2` (D9h) |
| 10 | | `-20` (S20) | | | | `-202m` (D10d) | |
| 11 | `11` (C11) | `-11` (S22) | `-22` (C11h) | `112` (D11) | `11m` (C11v) | `-11m` (D11d) | `-22m2` (D11h) |
| 12 | `12` (C12) | `-24` (S24) | `12/m` (C12h) | `1222` (D12) | `12mm` (C12v) | `-242m` (D12d) | `12/mmm` (D12h) |
| 13 | `13` (C13) | `-13` (S26) | `-26` (C13h) | `132` (D13) | `13m` (C13v) | `-13m` (D13d) | `-26m2` (D13h) |
| 14 | `14` (C14) | `-28` (S28) | `14/m` (C14h) | `1422` (D14) | `14mm` (C14v) | `-282m` (D14d) | `14/mmm` (D14h) |
| 15 | `15` (C15) | `-15` (S30) | `-30` (C15h) | `152` (D15) | `15m` (C15v) | `-15m` (D15d) | `-30m2` (D15h) |
| 16 | `16` (C16) | `-32` (S32) | `16/m` (C16h) | `1622` (D16) | `16mm` (C16v) | `-322m` (D16d) | `16/mmm` (D16h) |
| 17 | `17` (C17) | `-17` (S34) | `-34` (C17h) | `172` (D17) | `17m` (C17v) | `-17m` (D17d) | `-34m2` (D17h) |
| 18 | `18` (C18) | `-36` (S36) | `18/m` (C18h) | `1822` (D18) | `18mm` (C18v) | `-362m` (D18d) | `18/mmm` (D18h) |

The empty cells are the groups of the other sections: for n = 4 and 6 the
crystallographic point groups (section 02-11), for n = 10 the decagonal
point groups (section 02-12). Over the 83 groups the 986 irreps give 1607
rows: 592 irreps with one row, 167 with two and 227 with three.
:::

:::{dropdown} From Python (`crystod.group`, `crystod.axial_isotropy`)
`crystod.group.isotropy_subgroups` and `crystod.group.irrep_invariants`
serve the 83 groups with the return shapes of section 02-12 (dropdown "From
Python"). `isotropy_subgroups` takes space groups as well and keeps a string
of digits from 1 to 230 a space-group number: `"72"` is Ibam and `"8"` is Cm
there, so the point groups 72 and 8 are written `"D7"` and `"C8"` (a symbol
that is not a space-group number, such as `"8mm"`, `"1422"` or `"-14m2"`, is
the point group). `irrep_invariants` takes point groups only and reads `"72"`
as the point group. The module `crystod.axial_isotropy` holds the engine:
`isotropy_rows(symbol, irrep)`, `isotropy_text(symbol, irrep,
invariants=False, degree=4)` (the printed text), `invariant_records`,
`molien_counts(symbol, irrep, top)` (the Molien coefficients up to degree
`top`), `self_check()` (the internal checks on every row) and the tuples
`SERVED_SYMBOLS` (the 83 groups) and `ALL_SYMBOLS` (with the twelve
pentagonal and decagonal groups, 95).

```python
>>> from crystod import group
>>> [(r["direction"], r["subgroup"], r["index"]) for r in group.isotropy_subgroups("D7", "E1")]
[('(a,0)', '2', 7), ('(a,b)', '1', 14)]
>>> group.isotropy_subgroups("8mm", "E1")[1]
{'irrep': 'E1', 'direction': '(a,tan(pi/8) a)', 'subgroup': 'm', 'order': 2, 'index': 8, 'dimension': 1}
>>> [(r["name"], r["polynomial"]) for r in group.irrep_invariants("12mm", "E4")]
[('I2_1', 'Q1^2 + 1/16*Q2^2'), ('I3_1', 'Q1^3 - 3/16*Q1*Q2^2'), ('I2_1^2', 'I2_1^2')]
>>> [(r["name"], r["new"]) for r in group.irrep_invariants("72", "E1", 6)]
[('I2_1', True), ('I2_1^2', False), ('I2_1^3', False)]
>>> from crystod import axial_isotropy
>>> len(axial_isotropy.SERVED_SYMBOLS), len(axial_isotropy.ALL_SYMBOLS)
(83, 95)
>>> axial_isotropy.molien_counts("8mm", "E2", 8)
{1: 0, 2: 1, 3: 0, 4: 2, 5: 0, 6: 2, 7: 0, 8: 3}
```

`isotropy_subgroups("72", "E1")` reads E1 as an irrep of the space group
Ibam and raises `ValueError` (it has no such irrep). Errors are
`ValueError` with the message of the command.
:::

## 02-30. Isotropy subgroups of the bilinears of a double-valued irrep (`--parent`)

*Example directory: `example/02-30_spinor_isotropy` (testsuite section 02-30)*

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

- `* Irrep *`: the double-valued irrep and its dimension; when time reversal
  pairs it with its complex conjugate or doubles it, the line says so and
  gives the dimension n of the multiplet.
- `* Bilinear order parameters *`: V x conj(V) as single-valued Γ irreps, the
  dimension in parentheses after every label and a multiplicity in front
  (the style of `--correlate-double-group`); then its time-reversal-even part
  (the antisymmetric square, n(n−1)/2 dimensions) and its time-reversal-odd
  part (the symmetric square, n(n+1)/2 dimensions, labels with `m`). A
  complex-conjugate pair is one entry under the pair label of `--parent`.
- The table: the rows of `crystod-group --parent SG --irrep IR` for every
  even irrep but the identity, then the rows of `crystod-mag --parent SG
  --irrep mIR` for every odd irrep with `m` in front of the label, each
  unchanged and each irrep once (2 mGM4+ gives the mGM4+ rows once). `index`
  is the number of domains, [G1' : H] (for an even row equal to [G : H]);
  coupled bilinears give intersections of these subgroups.
- A Kramers doublet (n = 2) has the identity alone as its even part (the
  line says `Kramers doublet: no structural lowering`), so all its rows are
  magnetic: -GM6+ of Pm-3m gives exactly the six mGM4+ rows of the
  ferromagnet.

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

The user's example, G8⁻ x G7⁺ of the double group O_h (Koster et al.:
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

The blocks are those of `--product --sg` (section 02-01). The last paragraph
replaces the DIRPRO line of the single-valued products: DIRPRO serves
single-valued irreps only, so the double-valued products are not
cross-validated against it.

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

How to read the output:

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

### 02-31-B. Point-group rows (`--pg`)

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

How to read the output:

- The blocks are those of `--product --pg` (sections 02-01 and 02-02); the
  terms are rows of `--table --pg PG --spinor`. `--show-irrep-table` prints
  that double-group table before the product.
- A complex-conjugate pair row of the table (`E1/2` of 4, `-GM5/-GM6` in
  Bethe notation) is one entity, as in the table: a factor, a term (with the
  norm of the pair) and the squares of the pair row. One member alone
  (`-GM5`) is refused with the name of its pair row.
- The last paragraph names the table and, for the 32 crystallographic
  groups, the reference: G. F. Koster, J. O. Dimmock, R. G. Wheeler and H.
  Statz, *Properties of the Thirty-Two Point Groups* (MIT Press, 1963). For
  the icosahedral, pentagonal, decagonal, octagonal and dodecagonal groups
  and the axial groups of section 02-37 it says that every reduction is
  checked by the dimensions.
- The point groups served are the 129 groups with a double table
  (section 02-14, sections 02-22 to 02-26 and, for the 69 axial groups of
  section 02-27, section 02-37: `--product E1/2 E1/2 --pg 72` gives
  A1 + A2 + E1). The point groups of linear molecules keep the refusal of
  `--product`.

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
* The 60 point groups with a double table: 4836 products of two rows, and
  for the 32 crystallographic groups 893 products and squares against the
  `--sg` route at Γ of the reference space group of the Bethe notation.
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

- The blocks up to `* Character Table *` are those of `--table --sg`
  without `--spinor`. `* Double-group Character Table *` has the same
  layout, the same columns in the same order and the same number format;
  `irrep_N` numbers the double-valued irreps in the order of spgrep, and
  `-DT6` is the name of `--correlate-double-group`.
- A column is the operation g of its symbol together with one SU(2) matrix
  U(g) (dropdown "The lift rule"); the column of the barred operation, g
  followed by a rotation by 2π, is not printed and has the opposite
  character. At 4^+_010 the characters are ±√2 = ±2 cos(π/4), the trace of
  U for a rotation by π/2.
- The legend line and, where the names differ from Bradley & Cracknell
  (1972), the `NOTE:` lines of `crystod --spinor` follow the rows.
- `* Time reversal *` gives Herring's case of each double-valued irrep:
  `a` (time reversal adds nothing, the irrep is its own Kramers partner),
  `b` (the irrep is doubled: `-S3/-S3(4)` of Pnma), `c` (the irrep is
  degenerate with another one at the same k: `-GM5/-GM6(2)` of P4). The last
  column is the set of degenerate irreps with its total dimension, the
  dimension of a band level with spin-orbit coupling and time reversal.
- When -k is not in the star of k, `* Time reversal *` is one line instead:
  each irrep at k is degenerate with one at -k, which is another star.
- How the double-valued irreps of two special points connect along a line:
  `--correlate-kpath --sg SG --kpoint K0 K1 --spinor` ([section 02-33](#02-33-compatibility-relations-of-double-valued-irreps---correlate---correlate-kpath---spinor)).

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
  case c and 312 k points where −k is not in the star; even degenerate sets in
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

- The blocks `* Point group *`, `* Subgroup *` and `* Correlation table *`
  and the note are those of `--correlate --pg` without `--spinor`.
- `* Double-group correlation table *` has the header of the correlation
  table (one column per inequivalent orientation of H) and one row per
  double-valued row of `--table --pg G --spinor`, in its order, named as
  there without the Bethe notation. The entries are rows of `--table --pg H
  --spinor`. A complex-conjugate pair row (`E3/2g` of -3m, `E1/2` of 4) is one
  entity, as in the tables.
- In Koster's notation the rows read Γ6 → Γ6, Γ7 → Γ7, Γ8 → Γ6 + Γ7 for
  O_h → D_4h. For O_h → D_3d the quartet G3/2 gives the doublet E1/2 and the
  pair row E3/2 (`-3m`, see the README).
- With several orientations (`--pg 4/mmm --subgroup mm2`, four columns) the
  columns of the double-group table always coincide: the real and pair rows
  depend only on the parity, the rotation angle and the sign of the trace of
  the lift, which are the same in every orientation of one subgroup type.
  The columns are kept for the layout of the single-valued table (checked
  for all subgroup types of every served group).

The point groups with a fivefold or tenfold axis take the same block after
their exact single-valued table (sections 02-22-E, 02-23 and 02-25), and so
do the octagonal and dodecagonal point groups (section 02-35). For the
icosahedral group I_h and its cubic approximant T_h the four double-valued
rows of each parity (dimensions 2, 2, 4, 6) become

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

- Under the line header the rows of `--correlate-kpath` without `--spinor`
  come first, unchanged. The double-valued small irreps of the two end points
  follow, `-GM8+ (dim 4) -> -DT6 + -DT7`, in the same syntax, with their
  own column width. The end points are the arms named in the header, and
  the names are those of `--correlate-double-group` at those coordinates.
- After them come the `NOTE:` lines of `--correlate-double-group` for the
  end points and the line, where the names differ from Bradley & Cracknell
  (1972). For Γ–R of Pm-3m the line LD has the pair -LD4, -LD5 and the
  doublet -LD6, and the NOTE says how Bradley & Cracknell number them.
- Time reversal is not applied, as in the single-valued rows and in
  `--correlate-double-group`: complex irreps are listed one by one (P4 Γ–Z:
  `-GM5 -> -LD5`, ..., in the README). The sets that time reversal makes
  degenerate on the line are given by `--table --sg SG --kpoint <a point of
  the line> --spinor`
  ([section 02-32](#02-32-double-group-character-tables-of-the-little-group---table---sg---kpoint---spinor)):
  on LD of Pm-3m, `-LD4/-LD5(2)`.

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

## 02-34. Point groups of linear molecules (C\*v, D\*h)

*Example directory: `example/02-34_linear_point_groups` (testsuite section 02-34; not in the pip package)*

`--table --point-group D_infh` prints the Character Table of D\*h
(D-infinity-h; N2, CO2, C2H2), and `--table --point-group C_infv` that of
C\*v (C-infinity-v; CO, HCN), the two continuous point groups of linear
molecules. `crystod-mol` decomposes the representations of a linear molecule
with these characters (section 07-09); with the printed table every
decomposition it prints can be checked by hand, as done for the vibrations of
CO2 in [02-34-C](#02-34-c-hand-check-the-vibrations-of-co2). The row names,
the class names, the characters and the legend `ck = 2cos(k phi)` are those
of `crystod-mol`, taken from the same code, so the two commands cannot
disagree. Only `--table` serves the two groups; every other mode stops with a
two-line error (dropdown "What is not available").

```{seealso}
**Theory:** [Linear molecules: characters of C-infinity-v and D-infinity-h](theory-representations.md#linear-molecules-characters-of-c-infinity-v-and-d-infinity-h-crystod-mol) —
the classes and irreps of the two groups, the link to |m_l|, the characters
of an l shell and the faithful finite subgroup C18v / D18h.
```

| Input | Command | Output |
|---|---|---|
| D\*h (`D_infh`, `Dinfh` or `"D*h"`) | `crystod-group --table --point-group D_infh` | terminal: the Character Table of D\*h for Lambda = 0 to 3, the legend and three notes |
| C\*v (`C_infv`, `Cinfv` or `"C*v"`) | `crystod-group --table --point-group C_infv` | terminal: the same for C\*v |

The six spellings `D*h`, `D_infh`, `Dinfh`, `C*v`, `C_infv` and `Cinfv` are
accepted, in upper or lower case, as the other Schoenflies symbols
(`dinfh` prints the same table); `C_*v`, `Dooh` and other spellings get the
message of an unknown point group. `D*h` and `C*v` must be quoted in a
shell, because `*` is a file-name pattern: zsh stops with
`zsh: no matches found: D*h` before `crystod-group` starts, and bash passes
`D*h` unchanged only when no file of the current directory matches it (a
file `Dish` would be passed instead). `D_infh` and `Dinfh` need no quotes.

```bash
crystod-group --table --pg D_infh
```

```
* Point group *
D*h (D_infh; continuous point group of linear molecules)

* Character Table *
irrep      E  2C(phi)  (inf)sgv   i  2S(phi)  (inf)C2'
 Sigma_g+  1        1         1   1        1         1
 Sigma_g-  1        1        -1   1        1        -1
 Pi_g      2       c1         0   2      -c1         0
 Delta_g   2       c2         0   2       c2         0
 Phi_g     2       c3         0   2      -c3         0
 Sigma_u+  1        1         1  -1       -1        -1
 Sigma_u-  1        1        -1  -1       -1         1
 Pi_u      2       c1         0  -2       c1         0
 Delta_u   2       c2         0  -2      -c2         0
 Phi_u     2       c3         0  -2       c3         0
ck = 2cos(k phi)
The table continues with Lambda = k = 4, 5, ... (Lambda4_g, Lambda4_u, ...): the rows
  2, ck, 0, 2, (-1)^k ck, 0 (g) and 2, ck, 0, -2, -(-1)^k ck, 0 (u).
C(phi): rotation by phi about the molecular axis z; sgv: mirror plane that contains z;
  S(phi) = sgh C(phi) = i C(phi + pi); C2': twofold axis perpendicular to z.
g / u: even / odd under i.  + / -: even / odd under sgv (Sigma only).
```

How to read the output:

- **Point group.** `D*h`, the name that `crystod-mol` prints, with the
  spelling that needs no quotes, whatever spelling was typed.
- **Columns.** The six classes of D\*h, written as in the class line of
  `crystod-mol`: E; `2C(phi)`, the rotations by +phi and -phi about the
  molecular axis z, one class for every angle 0 < phi < pi; `(inf)sgv`, the
  infinitely many mirror planes that contain z; i; `2S(phi)`, the
  rotoreflections sgh C(phi) by +phi and -phi; `(inf)C2'`, the twofold axes
  perpendicular to z. A column stands for a whole family of classes, so the
  table has no class sizes; the characters are functions of phi. The mirror
  sgh perpendicular to z is S(0), and the rotation by pi about z is C(pi):
  their characters are the columns `2S(phi)` and `2C(phi)` at phi = 0 and
  phi = pi (i = S(pi) has its own column).
- **Rows.** `Sigma`, `Pi`, `Delta`, `Phi` are the rows with Lambda = 0, 1, 2,
  3, the absolute value of the angular momentum about the axis; `_g` / `_u`
  is the parity under i and `+` / `-` the parity under sgv, which only the
  Sigma rows have ([02-34-A](#02-34-a-the-two-parities-g--u-and----)). The g
  rows come first, then the u rows. There is no Bethe notation for these
  groups and no T: no row has a dimension above 2.
- **Characters and legend.** `c1`, `c2`, `c3` are 2cos(phi), 2cos(2 phi),
  2cos(3 phi) (the legend line), so the row `Pi_u` reads chi(C(phi)) =
  2cos(phi) and chi(S(phi)) = 2cos(phi). The texts are exact for every
  angle; they are the texts of `crystod-mol` (`1+c1`, `c1-1`, ... in its
  reducible representations).
- **Notes.** The table is infinite, and the first note gives the rows with
  Lambda = 4, 5, ... in the order of the columns, `Lambda4_g`: 2, c4, 0, 2,
  c4, 0. The other notes define the classes and the two parities.

```bash
crystod-group --table --pg C_infv
```

```
* Point group *
C*v (C_infv; continuous point group of linear molecules)

* Character Table *
irrep    E  2C(phi)  (inf)sgv
 Sigma+  1        1         1
 Sigma-  1        1        -1
 Pi      2       c1         0
 Delta   2       c2         0
 Phi     2       c3         0
ck = 2cos(k phi)
The table continues with Lambda = k = 4, 5, ... (Lambda4, Lambda5, ...): the rows 2, ck, 0.
C(phi): rotation by phi about the molecular axis z; sgv: mirror plane that contains z.
+ / -: even / odd under sgv (Sigma only).
```

C\*v is the subgroup of D\*h without i: its rows are the first three columns
of the rows of D\*h without the parity g / u. A run takes about 0.2 s on an
Apple M3 Ultra.

### 02-34-A. The two parities: g / u and + / -

A name such as `Sigma_u+` carries two parities, under two different
operations:

- **g / u** (gerade / ungerade) is the parity under the inversion $i$:
  $\chi(i) = +\dim$ for g and $-\dim$ for u. Since
  $D_{\infty h} = C_{\infty v} \times \{E, i\}$, every row $\Gamma$ of
  $C_{\infty v}$ gives two rows $\Gamma_g$ and $\Gamma_u$ of $D_{\infty h}$.
- **+ / -** is the parity under a vertical mirror $\sigma_v$, a mirror plane
  that contains the molecular axis. It exists only for $\Sigma$
  ($\Lambda = 0$).

The reason for the second rule: a row with $\Lambda \ge 1$ is spanned by two
functions with the angular factors $e^{+i\Lambda\phi}$ and $e^{-i\Lambda\phi}$
($\phi$ the azimuth about z). A rotation $C(\varphi)$ multiplies them by
phase factors, and the mirror $\sigma_v$ through the xz plane, which maps
$\phi$ to $-\phi$, exchanges them:

$$
C(\varphi):\ \begin{pmatrix} e^{-i\Lambda\varphi} & 0 \\ 0 & e^{i\Lambda\varphi} \end{pmatrix},
\quad \chi = 2\cos\Lambda\varphi ;
\qquad
\sigma_v:\ \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix},
\quad \chi = 0 .
$$

The trace of $\sigma_v$ is 0 in every row with $\Lambda \ge 1$, so these rows
have no sign under $\sigma_v$. A function with $\Lambda = 0$ does not depend
on $\phi$; the mirror maps it onto $+1$ or $-1$ times itself, which gives the
two one-dimensional rows $\Sigma^+$ and $\Sigma^-$. With the inversion there
are four one-dimensional rows, and the third character follows from the
other two, because $C_2' = i\,\sigma_v$ (the twofold rotation about the axis
perpendicular to the mirror plane):

$$
\begin{array}{c|ccc|c}
 & \chi(i) & \chi(\sigma_v) & \chi(C_2') = \chi(i)\,\chi(\sigma_v) & \text{basis function} \\ \hline
\Sigma_g^+ & 1 & 1 & 1 & x^2 + y^2,\ z^2 \\
\Sigma_g^- & 1 & -1 & -1 & R_z \\
\Sigma_u^+ & -1 & 1 & -1 & z \\
\Sigma_u^- & -1 & -1 & 1 & z R_z
\end{array}
$$

$z$ is odd under $i$ and even under $\sigma_v$; the rotation $R_z$ about the
axis is an axial vector, even under $i$, and a mirror through the axis
reverses its sense; their product $z R_z$, a pseudoscalar along the axis, is
odd under both. On the two remaining classes every row follows from
$C_{\infty v}$ in the same way:

$$
\chi_{\Gamma_{g/u}}\big(S(\varphi)\big) = \chi_{\Gamma_{g/u}}\big(i\,C(\varphi + \pi)\big)
= \pm\chi_\Gamma\big(C(\varphi + \pi)\big) = \pm(-1)^\Lambda\, 2\cos\Lambda\varphi ,
\qquad
\chi_{\Gamma_{g/u}}(C_2') = \pm\chi_\Gamma(\sigma_v) ,
$$

with $+1$ instead of $2\cos\Lambda\varphi$ for $\Sigma$, because
$2\cos\Lambda(\varphi + \pi) = (-1)^\Lambda\, 2\cos\Lambda\varphi$. This is
why the column `2S(phi)` of `Pi_g` reads `-c1` and that of `Delta_g` `c2`.

### 02-34-B. The reduction formula of a continuous group

For a finite group $G$ the multiplicity of the irrep $a$ in a representation
with the characters $\chi$ is
$n_a = \frac{1}{|G|}\sum_{g \in G} \chi_a(g)^* \chi(g)$. Half of the elements
of $C_{nv}$ are the rotations $C(2\pi m/n)$, $m = 0, \dots, n - 1$, and half
are mirrors; when all mirrors have the same character (always so in
$C_{\infty v}$, where they form one class),

$$
n_a = \frac{1}{2}\left[\frac{1}{n}\sum_{m=0}^{n-1} \chi_a\big(C(2\pi m/n)\big)\,\chi\big(C(2\pi m/n)\big)
+ \chi_a(\sigma_v)\,\chi(\sigma_v)\right] .
$$

For $n \to \infty$ the sum over the rotations becomes an integral over
$\varphi$ (the characters are real, so the complex conjugate is dropped):

$$
C_{\infty v}:\quad
n_a = \frac{1}{2}\left[\frac{1}{2\pi}\int_0^{2\pi} \chi_a\big(C(\varphi)\big)\,\chi\big(C(\varphi)\big)\,d\varphi
+ \chi_a(\sigma_v)\,\chi(\sigma_v)\right] ,
$$

$$
D_{\infty h}:\quad
n_a = \frac{1}{4}\left[\frac{1}{2\pi}\int_0^{2\pi} \chi_a\chi\big(C(\varphi)\big)\,d\varphi
+ \chi_a\chi(\sigma_v)
+ \frac{1}{2\pi}\int_0^{2\pi} \chi_a\chi\big(S(\varphi)\big)\,d\varphi
+ \chi_a\chi(C_2')\right] ,
$$

where $\chi_a\chi(R)$ stands for $\chi_a(R)\,\chi(R)$. The integrals need not
be done. With $c_k = 2\cos k\varphi$,

$$
\frac{1}{2\pi}\int_0^{2\pi} c_k\, d\varphi = 0 ,
\qquad
\frac{1}{2\pi}\int_0^{2\pi} c_k\, c_l\, d\varphi = 2\,\delta_{kl}
\qquad (k, l \ge 1) ,
$$

so a character written as a polynomial in the $c_k$,
$\chi(C(\varphi)) = a_0 + \sum_{k \ge 1} a_k c_k$, gives the **practical
rule** for $C_{\infty v}$:

$$
n_{\Lambda = k} = a_k \quad (k \ge 1) ,
\qquad
n_{\Sigma^+} + n_{\Sigma^-} = a_0 ,
\qquad
n_{\Sigma^+} - n_{\Sigma^-} = \chi(\sigma_v) ,
\qquad\text{so}\quad
n_{\Sigma^\pm} = \tfrac{1}{2}\big[a_0 \pm \chi(\sigma_v)\big] :
$$

the coefficient of $c_k$ in $\chi(C(\varphi))$ counts the rows with
$\Lambda = k$, the constant term counts the $\Sigma$ rows, and
$\chi(\sigma_v)$ separates $\Sigma^+$ from $\Sigma^-$. For $D_{\infty h}$ the
characters $\chi(i)$ and $\chi(S(\varphi))$ first separate the g part from
the u part. With $i\,C(\varphi) = S(\varphi + \pi)$ and $i\,\sigma_v = C_2'$,
the projectors $(1 \pm i)/2$ give

$$
\chi_{g/u}\big(C(\varphi)\big) = \tfrac{1}{2}\Big[\chi\big(C(\varphi)\big) \pm \chi\big(S(\varphi + \pi)\big)\Big] ,
\qquad
\chi_{g/u}(\sigma_v) = \tfrac{1}{2}\big[\chi(\sigma_v) \pm \chi(C_2')\big] ,
$$

and the rule above, applied to each part, gives the g rows and the u rows.
In the printed texts, $\chi(S(\varphi + \pi))$ is $\chi(S(\varphi))$ with
the sign of every $c_k$ of odd $k$ reversed, since
$c_k(\varphi + \pi) = (-1)^k c_k(\varphi)$.

### 02-34-C. Hand check: the vibrations of CO2

The atoms of CO2 lie on z, C at the origin and the two O at $\pm 1.16$ Å.
Each atom has three displacements, so the representation has dimension 9.
An operation $R$ that moves an atom to another atom contributes nothing to
the trace; an atom that stays in place contributes the trace of the $3 \times
3$ matrix of $R$, the character of a polar vector:

$$
\chi_{\mathrm{total}}(R) = N_{\mathrm{fixed}}(R)\,\chi_{\mathrm{polar}}(R),
\qquad
\chi_{\mathrm{polar}}(R) = \pm\,(1 + 2\cos\theta)
$$

($\theta$ the rotation angle of $R$ or of its proper part $-R$; $+$ for a
rotation, $-$ for an improper operation). The rotations about z and the
mirrors through z keep all three atoms; i, $S(\varphi)$ and $C_2'$ send
z to $-z$ and exchange the two O atoms, so only C stays:

$$
\begin{array}{c|cccccc}
 & E & C(\varphi) & \sigma_v & i & S(\varphi) & C_2' \\ \hline
N_{\mathrm{fixed}} & 3 & 3 & 3 & 1 & 1 & 1 \\
\chi_{\mathrm{polar}} & 3 & 1 + 2\cos\varphi & 1 & -3 & -1 + 2\cos\varphi & -1 \\ \hline
\chi_{\mathrm{total}} & 9 & 3 + 6\cos\varphi & 3 & -3 & -1 + 2\cos\varphi & -1
\end{array}
$$

($\sigma_v$ through the xz plane is $\mathrm{diag}(1, -1, 1)$, trace 1;
$S(\varphi) = \sigma_h C(\varphi)$ has the trace $2\cos\varphi - 1$;
$C_2'$ is a rotation by $\pi$, $1 + 2\cos\pi = -1$.) In the notation of the
output these are the rows `chi(perm)`, `chi(polar)` and `chi(total)` of
`crystod-mol` below: `9, 3+3c1, 3, -3, c1-1, -1`.

The practical rule of [02-34-B](#02-34-b-the-reduction-formula-of-a-continuous-group):
$\chi(S(\varphi + \pi)) = -1 - c_1$, so

$$
\chi_g\big(C(\varphi)\big) = \tfrac{1}{2}\big[(3 + 3c_1) + (-1 - c_1)\big] = 1 + c_1 ,
\qquad
\chi_g(\sigma_v) = \tfrac{1}{2}\big[3 + (-1)\big] = 1 ,
$$

$$
\chi_u\big(C(\varphi)\big) = \tfrac{1}{2}\big[(3 + 3c_1) - (-1 - c_1)\big] = 2 + 2c_1 ,
\qquad
\chi_u(\sigma_v) = \tfrac{1}{2}\big[3 - (-1)\big] = 2 .
$$

The g part has $a_0 = 1$, $a_1 = 1$, $\chi(\sigma_v) = 1$: one $\Sigma_g^+$,
no $\Sigma_g^-$, one $\Pi_g$. The u part has $a_0 = 2$, $a_1 = 2$,
$\chi(\sigma_v) = 2$: two $\Sigma_u^+$, no $\Sigma_u^-$, two $\Pi_u$. Hence

$$
\Gamma_{\mathrm{total}} = \Sigma_g^+ + 2\Sigma_u^+ + \Pi_g + 2\Pi_u ,
$$

and the rows of the printed table, added class by class, give
$\chi_{\mathrm{total}}$ back:

$$
\begin{array}{c|cccccc}
 & E & C(\varphi) & \sigma_v & i & S(\varphi) & C_2' \\ \hline
\Sigma_g^+ & 1 & 1 & 1 & 1 & 1 & 1 \\
2\Sigma_u^+ & 2 & 2 & 2 & -2 & -2 & -2 \\
\Pi_g & 2 & c_1 & 0 & 2 & -c_1 & 0 \\
2\Pi_u & 4 & 2c_1 & 0 & -4 & 2c_1 & 0 \\ \hline
\text{sum} & 9 & 3 + 3c_1 & 3 & -3 & c_1 - 1 & -1
\end{array}
$$

The three translations transform as $(x, y, z)$,
$\Gamma_{\mathrm{trans}} = \Sigma_u^+ + \Pi_u$ (characters
$3, 1 + c_1, 1, -3, c_1 - 1, -1$, those of $\chi_{\mathrm{polar}}$). A linear
molecule has only the two rotations $(R_x, R_y)$, because the rotation about
z moves no atom: $\Gamma_{\mathrm{rot}} = \Pi_g$ (characters
$2, c_1, 0, 2, -c_1, 0$). What remains are the $3N - 5 = 4$ vibrations,

$$
\Gamma_{\mathrm{vib}} = \Gamma_{\mathrm{total}} - \Gamma_{\mathrm{trans}} - \Gamma_{\mathrm{rot}}
= \Sigma_g^+ + \Sigma_u^+ + \Pi_u ,
\qquad
\chi_{\mathrm{vib}} = 4,\ 2 + c_1,\ 2,\ -2,\ c_1,\ 0 ,
$$

the symmetric stretch, the antisymmetric stretch and the doubly degenerate
bend. `crystod-mol` prints the same characters and the same decompositions
(the first blocks of the output; the whole output is in
[section 07-09](crystod-mol.md#vibrations-of-the-linear-molecules) and in
the README of the example directory):

```bash
crystod-mol --vibration --xyz XYZ_CO2.xyz
```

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
...
```

The same rule gives the other molecules of section 07-09 (C\*v has no g / u
step): HCN has `chi(total)` = `9, 3+3c1, 3`, so $a_0 = 3$, $a_1 = 3$,
$\chi(\sigma_v) = 3$ and $\Gamma_{\mathrm{total}} = 3\Sigma^+ + 3\Pi$; minus
$\Sigma^+ + \Pi$ and $\Pi$, $\Gamma_{\mathrm{vib}} = 2\Sigma^+ + \Pi$, as
`crystod-mol --vibration --xyz XYZ_HCN.xyz` prints
(`Gamma(vib)   = 2(Sigma+) + 1(Pi)`).

### 02-34-D. How the program computes

`crystod-mol` does not integrate over $\varphi$. Its engines work in the
finite subgroups $C_{18v} \subset C_{\infty v}$ and
$D_{18h} \subset D_{\infty h}$ (the rotations by $\varphi = 2\pi m/18$,
$m = 0, \dots, 17$, the 18 mirror planes through z and, in $D_{18h}$, their
products with the inversion), with the
finite reduction formula over their 36 or 72 elements, and they print the
characters with the symbols $c_k$, which hold for every angle. The rows
$A_1, A_2, E_1, E_2, \dots, E_8$ of $C_{18v}$ are the rows
$\Sigma^+, \Sigma^-, \Pi, \Delta, \dots, \Lambda = 8$ evaluated at
$\varphi = 2\pi m/18$; in $D_{18h}$, $A_{1g} = \Sigma_g^+$,
$A_{2g} = \Sigma_g^-$, $A_{2u} = \Sigma_u^+$, $A_{1u} = \Sigma_u^-$ and
$E_{kg}$, $E_{ku}$ are $\Lambda = k$ with g, u. (The legend of
`--point-group 18mm` and `18/mmm` defines $c_k = 2\cos(2\pi k/9)$, not
$2\cos k\varphi$: $E_1$ at $C_{18}$ is printed there as $-c_4 = 2\cos(\pi/9)$,
which is the $c_1$ of the linear tables at $\varphi = 2\pi/18$.) The two decompositions agree
for $\Lambda \le 8$, because the average over the 18 angles equals the
integral of 02-34-B there:

$$
\frac{1}{18}\sum_{m=0}^{17} c_k\!\left(\tfrac{2\pi m}{18}\right) c_l\!\left(\tfrac{2\pi m}{18}\right)
= 2\big[\delta_{k,l} + \delta_{k+l,18}\big]
\qquad (1 \le k, l \le 17) ,
$$

and $k + l = 18$ cannot occur for $k, l \le 8$. Above, the finite group
confuses the rows: $\Lambda = 10$ has the characters of $\Lambda = 8$ on
these angles, and $\Lambda = 9$, with $c_9 = 2(-1)^m$, falls apart into
$B_1 + B_2$. Every function that `crystod-mol` classifies (s, p, d and f
shells, the axial vector, the displacements) has $\Lambda \le 3$ (theory
subsection), and a
result that contains a $B$ row (a function with $\Lambda > 8$) stops the run
with an error message instead of a wrong label. Nothing of $C_{18v}$ or
$D_{18h}$ is printed.

`crystod-group --table` builds every printed row from the formulas of
02-34-A (exact integer coefficients of $1$ and the $c_k$) and, before it
prints, compares each row at $\varphi = 2\pi/18$ with the row of the same
name in the table of $D_{18h}$ / $C_{18v}$ that `crystod-mol` decomposes
with; a difference stops the command with an internal error.

:::{dropdown} What is not available

Only `--table` serves C\*v and D\*h. Every other point-group mode, `--isotropy`
and `--table --spinor`, with one of the two groups as `--pg`, stops with a
two-line error that names the mode and the group (exit status 1):

```bash
crystod-group --product Pi_u Pi_u --pg D_infh
```

```
ERROR: --product is not yet supported for the point group D*h.
Available for it now: --table.
```

```bash
crystod-group --table --pg D_infh --spinor
```

```
ERROR: --table --spinor is not yet supported for the point group D*h.
Available for it now: --table.
```

As `--subgroup` of `--correlate` the two groups are unknown symbols
(`crystod-group --correlate --pg m-3m --subgroup D_infh` prints
`ERROR: "D_infh" is not in the point groups.` and the list of the 32
crystallographic point groups). Not available either: products, direct sums
and decompositions of these groups in `crystod-group` (`crystod-mol` does
the decompositions for a molecule, section 07-09), the double groups, the
Hermann-Mauguin limit symbols (`inf/mm`, `infm`) and the other limit groups
(C\*, C\*h, D\*, K, K_h), and the MCP server.

An unknown point group gets two lines more than before, after the four lines
on the axial point groups (section 02-27):

```bash
crystod-group --table --pg Dooh
```

```
ERROR: "Dooh" is not in the point groups.
Choose from: 1, -1, 2, m, 2/m, 222, mm2, mmm, 4, -4, 4/m, 422, 4mm, -42m, 4/mmm, 3, -3, 32, 3m, -3m, 6, -6, 6/m, 622, 6mm, -6m2, 6/mmm, 23, m-3, 432, -43m, m-3m, 235, m-3-5, 5, -5, 52, 5m, -5m, -10, -10m2, 10, 10/m, 1022, 10mm, 10/mmm, 8, -8, 8/m, 822, 8mm, -82m, 8/mmm, 12, -12, 12/m, 1222, 12mm, -122m, 12/mmm
Also the axial point groups with a principal axis of order 7, 9, 11 and 13 to 18 (7, -7, -14, 72,
  7m, -7m, -14m2 = C7, S14, C7h, D7, C7v, D7d, D7h; 14, -28, 14/m, 1422, 14mm, -282m, 14/mmm = C14,
  S28, C14h, D14, C14v, D14d, D14h; ...) and -16, -162m, -20, -202m, -24, -242m (S16, D8d, S20,
  D10d, S24, D12d).
With --table also the point groups of linear molecules: C*v (C_infv, Cinfv) and
  D*h (D_infh, Dinfh).
```
:::

:::{dropdown} From Python (`crystod.group`, `crystod.linear_tables`)

`group.get_character_table` takes the six spellings and returns the table
as a dict: `"family": "linear"`, `symbol` and `schoenflies` (`"D*h"`),
`rotation_list` (the printed classes), `character_table` (the printed texts
per row), `terms` (one dict {`"1"` or `"ck"`: integer} per class, ck =
2cos(k phi)), `linear_irreps` ((Lambda, parity, sign) per row), `legend`,
`lambda_printed` (3) and `notes`. It is not the phonopy-shaped table of the
finite groups (the group is infinite). Every other function of
`crystod.group` that takes a point group raises `ValueError` with the
sentence of the command, except `spinor_direct_product` and
`generalized_elasticity`, which keep their own messages (as for 72). `crystod.linear_tables.format_table(symbol)`
returns the printed text (with a leading newline and without the final
one) and `crystod.linear_tables.table(symbol)` the dict.

```python
>>> from crystod import group
>>> ct = group.get_character_table("D_infh")
>>> ct["symbol"], ct["family"], ct["rotation_list"]
('D*h', 'linear', ('E', '2C(phi)', '(inf)sgv', 'i', '2S(phi)', "(inf)C2'"))
>>> ct["character_table"]["Pi_u"]
('2', 'c1', '0', '-2', 'c1', '0')
>>> ct["terms"]["Pi_u"]
({'1': 2}, {'c1': 1}, {'1': 0}, {'1': -2}, {'c1': 1}, {'1': 0})
>>> ct["linear_irreps"]["Sigma_u-"]
(0, 'u', '-')
>>> try:
...     group.tensor_form("D_infh", "elastic")
... except ValueError as error:
...     print(f"ValueError: {error}")
...
ValueError: tensor_form is not yet supported for the point group D*h.
```
:::

:::{dropdown} Validation

Testsuite section 02-34 checks:

- the two printed tables byte for byte, the six spellings (each in its own
  process) and the message of other spellings;
- every printed row against the traces of explicit matrices (C(phi) a
  rotation by Lambda phi on the two components, sgv = diag(1, -1),
  D\*h = C\*v x {E, i}, S(phi) = i C(phi + pi), C2' = i sgv) at several
  angles;
- the orthogonality of the printed rows with the formula of 02-34-B;
- the printed rows at phi = 2 pi m / 18 against the rows A1, A2, E1, E2, E3
  (g / u) of `crystod-group --table --pg 18mm` and `18/mmm`, class by class;
- the hand check of this section: `chi(total)` and `chi(vib)` of
  `crystod-mol --vibration` for CO2, C2H2 and HCN, reduced with the printed
  table, give the `Gamma` lines that `crystod-mol` prints;
- the refusal of every other mode and the two new lines of the message of an
  unknown point group.
:::

## 02-35. Correlations and cosets of the octagonal and dodecagonal point groups (`--correlate`, `--coset`)

*Example directory: `example/02-35_octagonal_dodecagonal_correlations` (testsuite section 02-35; not in the pip package)*

`--correlate --pg G --subgroup H` and `--coset --pg G --subgroup H` take as G
the fourteen octagonal and dodecagonal point groups of section 02-26: `8`,
`-8`, `8/m`, `822`, `8mm`, `-82m`, `8/mmm` (C8, S8, C8h, D8, C8v, D4d, D8h)
and `12`, `-12`, `12/m`, `1222`, `12mm`, `-122m`, `12/mmm` (C12, S12, C12h,
D12, C12v, D6d, D12h). H is any subgroup type of G: a group of the same
family, or a crystallographic point group (`4/mmm`, `422`, `4mm`, `-42m`,
`mmm`, ... below the octagonal groups; `6/mmm`, `-6m2`, `-3m`, `4/mmm`,
`mmm`, ... below the dodecagonal groups), 166 pairs (G, H) with 220
orientations in all. The output has the blocks and the layout of the
decagonal point groups (section 02-25, dropdown "Correlation to the
subgroups"): one column for every inequivalent orientation of H, with
`--spinor` also the double-valued rows (section 02-33), and with `--coset`
the cosets of the first orientation. The subgroups are found from the
elements of G with exact arithmetic, not read from a stored list; there is no
new option. Uses:

- **Quasicrystals and their approximants.** 8/mmm and 12/mmm are the point
  groups of octagonal and dodecagonal quasicrystals; `--subgroup 4/mmm` and
  `--subgroup 6/mmm` tell which irrep of the quasicrystal becomes which irrep
  of a tetragonal or hexagonal approximant.
- **Levels in a lowered symmetry.** A twofold degenerate level splits when
  the symmetry is lowered: E2g of D8h becomes B1g + B2g in D4h, E3g of D12h
  B1g + B2g in D6h.
- **Molecules and clusters** of D8h (planar C8H8(2-)), D4d (crown S8) and
  D6d (staggered bis(benzene)chromium) and their distortions, whose orbitals
  `crystod-mol` classifies with the same tables
  ([07-07](crystod-mol.md#07-07-molecules-and-clusters-with-a-7--to-18-fold-axis)).

```{seealso}
**Theory:** [Octagonal and dodecagonal point groups](theory-representations.md#octagonal-and-dodecagonal-point-groups):
the setting, the classes C2', C2'', sgv and sgd, and the characters
2 cos(2 pi k m / n) whose restriction is derived in
[02-35-B](#02-35-b-why-the-rows-split-the-restriction-of-2cos2-pi-k-m--n).
```

| Input | Command | Output |
|---|---|---|
| an octagonal or dodecagonal point group G and a subgroup type H | `crystod-group --correlate --point-group 8/mmm --subgroup 4/mmm` | terminal: `* Point group *`, `* Subgroup *` (one line per orientation), `* Correlation table *` (one column per orientation) and the note |
| the same with the double groups | `crystod-group --correlate --point-group 8/mmm --subgroup 4/mmm --spinor` | terminal: also `* Double-group correlation table *` before the note ([02-35-D](#02-35-d-double-valued-rows---spinor)) |
| G and a subgroup type H | `crystod-group --coset --point-group 8/mmm --subgroup 4/mmm` | terminal: `* Groups *` and the cosets g H of the first orientation ([02-35-E](#02-35-e-cosets---coset)) |

```bash
crystod-group --correlate --pg 8/mmm --subgroup 4/mmm
```

```
* Point group *
8/mmm (order 32)

* Subgroup *
4/mmm (order 16, index 2): 2 inequivalent orientations
  4/mmm (4 || z, 2_x): 1 conjugate subgroup; C2' = 2_x, 2_y; C2'' = 2_[110], 2_[1-10]
  4/mmm (4 || z, 2_(22.5)): 1 conjugate subgroup; C2' = 2_(22.5), 2_(112.5);
    C2'' = 2_(67.5), 2_(157.5)

* Correlation table *
irrep  4/mmm (4 || z, 2_x)  4/mmm (4 || z, 2_(22.5))
A1g    A1g                  A1g
A2g    A2g                  A2g
B1g    A1g                  A2g
B2g    A2g                  A1g
E1g    Eg                   Eg
E2g    B1g + B2g            B1g + B2g
E3g    Eg                   Eg
A1u    A1u                  A1u
A2u    A2u                  A2u
B1u    A1u                  A2u
B2u    A2u                  A1u
E1u    Eu                   Eu
E2u    B1u + B2u            B1u + B2u
E3u    Eu                   Eu

note: x, y, z are the Cartesian axes of the table of 8/mmm (the eightfold axis
      along z); (a) is the direction in the xy plane at the azimuth a deg from
      x towards y; 2_d is the twofold rotation about d, m_d the mirror normal
      to d; the symbols of H are those of phonopy's table of H with its
      classes as listed under * Subgroup * (B1/B2/B3 follow them).
```

How to read the output:

- **`* Subgroup *`** gives the order and the index of H and the number of its
  inequivalent orientations in G, then one line per orientation: its label
  ([02-35-A](#02-35-a-orientation-labels)), the number of conjugate
  subgroups, and, for a crystallographic H whose table names its classes
  after axes or planes (C2' and C2'' of 4/mmm, C2x and C2y of mmm, sgvxz and
  sgvyz of mm2), which elements of G these classes are. A line longer than
  100 columns continues after `; ` with four blanks.
- **Columns.** One per orientation: first the orientations made only of
  elements about z, then those with the C2' axes or the planes sgv of G,
  then those with the C2'' axes or the planes sgd. The 4/mmm of the first
  column holds the four C2' axes of 8/mmm (x, y, [110], [1-10]), that of the
  second column the four C2'' axes; they are normal subgroups of index 2 that
  conjugation in 8/mmm does not exchange, so each has one conjugate.
- **Rows.** The rows of `--table --pg G`, each restricted to H and decomposed
  into the rows of H: for a crystallographic H those of phonopy's table of
  H, with B1/B2/B3 fixed by the class statements of `* Subgroup *`; for an
  octagonal or dodecagonal H the rows of `--table --pg H` (the note says
  which). A complex pair of `8`, `-8`, `8/m`, `12`, `-12` and `12/m` is one
  row, as in their tables.
- **Note.** The axes are those of the table of G; the sentence on `(a)`
  appears whenever a label with an azimuth is printed.

The two columns differ only in the B rows: B1g is +1 on C2' and -1 on C2''
(section 02-26), so it is A1g where the twofold axes of 4/mmm are C2' axes
and A2g where they are C2'' axes. A run takes about 0.4 to 0.9 s on an Apple
M3 Ultra.

### 02-35-A. Orientation labels

The setting is that of the tables (section 02-26): the n-fold axis along z,
the C2' axes at the azimuths 360 k / n deg (one along x, one along y), the
C2'' axes halfway between them, and sgh the xy plane. For n = 8 and 12 the
direction perpendicular to a C2' axis is again a C2' axis (n/2 is even), so
the plane sgv = i C2', normal to a C2' axis, contains another C2' axis, and
sgd = i C2'' (the reverse of 10/mmm, where n/2 = 5 is odd). A direction in
the plane is written `x`, `y`, `[110]` or `[1-10]` at the azimuths 0, 90, 45
and 135 deg, and at any other azimuth a as `(a)`, in degrees from x towards
y; `2_d` is the twofold rotation about d and `m_d` the mirror normal to d.
The elements of 8/mmm and 12/mmm in the plane:

| class of G | 8/mmm: azimuth (deg) of the axis or of the normal | label | 12/mmm: azimuth (deg) | label |
|---|---|---|---|---|
| C2' | 0, 45, 90, 135 | `2_x`, `2_[110]`, `2_y`, `2_[1-10]` | 0, 30, 60, 90, 120, 150 | `2_x`, `2_(30)`, `2_(60)`, `2_y`, `2_(120)`, `2_(150)` |
| C2'' | 22.5, 67.5, 112.5, 157.5 | `2_(22.5)`, `2_(67.5)`, `2_(112.5)`, `2_(157.5)` | 15, 45, 75, 105, 135, 165 | `2_(15)`, `2_[110]`, `2_(75)`, `2_(105)`, `2_[1-10]`, `2_(165)` |
| sgv = i C2' | normals 0, 45, 90, 135 | `m_x`, `m_[110]`, `m_y`, `m_[1-10]` | normals 0, 30, ..., 150 | `m_x`, ..., `m_y`, ... (as C2') |
| sgd = i C2'' | normals 22.5, 67.5, 112.5, 157.5 | `m_(22.5)`, ..., `m_(157.5)` | normals 15, 45, ..., 165 | `m_(15)`, `m_[110]`, ... (as C2'') |
| sgh | normal z | `m_z` | normal z | `m_z` |

`[110]` lies in C2' in 8/mmm but in C2'' in 12/mmm. 822 and 1222 have the
classes C2' and C2''; 8mm and 12mm the planes sgv and sgd; -82m and -122m the
C2' axes and the planes sgd only (section 02-26). An orientation is named as
in section 02-25: by the axis of H when that tells the orientations apart
(`8mm (8 || z)`, `4/mmm (4 || z)` in 12/mmm, `2 (2 || (22.5))`,
`mm2 (2 || x)`, `m (m_(15))`), and otherwise by the axis and one element of
H in the plane (`4/mmm (4 || z, 2_(22.5))`, `-82m (-8 || z, 2_x)`,
`6/mmm (6 || z, 2_(15))`, `mm2 (2 || z, m_(112.5))`). An octagonal or
dodecagonal H typed by its Schoenflies alias keeps that name in the labels and
in the note of `--coset` (`--pg D8h --subgroup D4d`: `D4d (-8 || z, 2_x)`), as
in section 02-25.

For an mm2 whose twofold axis lies in the plane, the class sgvxz of
phonopy's table is the plane xy: `mm2 (2 || x)` and `mm2 (2 || (22.5))` of
8/mmm print `sgvxz = m_z`, as `--pg mmm --subgroup mm2` and the decagonal
groups do. `--pg 4/mmm --subgroup mm2` names instead the vertical plane
sgvxz for `mm2 (2 || [110])` (`sgvxz = m_[1-10]; sgvyz = m_z`), so B1 and B2
of that orientation are exchanged between the two outputs: the chain 8/mmm >
4/mmm (4 || z, 2_x) > mm2 (2 || [110]) gives B1 where `--pg 8/mmm --subgroup
mm2` gives B2 in the conjugate column `mm2 (2 || x)`, and the reverse (the
same for 12/mmm > 4/mmm > mm2). Each output names its classes under
`* Subgroup *`; read B1 and B2 by those statements. Mirror planes at
22.5 deg:

```bash
crystod-group --correlate --pg 8mm --subgroup m
```

```
* Point group *
8mm (order 16)

* Subgroup *
m (order 2, index 8): 2 inequivalent orientations
  m (m_x): 4 conjugate subgroups
  m (m_(22.5)): 4 conjugate subgroups

* Correlation table *
irrep  m (m_x)   m (m_(22.5))
A1     A'        A'
A2     A''       A''
B1     A'        A''
B2     A''       A'
E1     A' + A''  A' + A''
E2     A' + A''  A' + A''
E3     A' + A''  A' + A''

note: x, y, z are the Cartesian axes of the table of 8mm (the eightfold axis
      along z); (a) is the direction in the xy plane at the azimuth a deg from
      x towards y; 2_d is the twofold rotation about d, m_d the mirror normal
      to d; the symbols of H are those of phonopy's table of H.
```

`m (m_x)` is one of the four planes sgv (B1 is +1 on sgv in 8mm), `m (m_(22.5))`
one of the four planes sgd. `--isotropy --pg 8mm --irrep E1` (section 02-29)
writes the same two subgroups by the line of the order parameter, not by an
orientation label: `E1(0,a)` is fixed by the plane normal to x, the column
`m (m_x)`, and `E1(a,tan(pi/8) a)`, the line at 22.5 deg, by the plane with the
normal at 112.5 deg, a plane sgd and so a conjugate of `m (m_(22.5))`. In
12/mmm the subgroup m has three orientations, `m (m_z)`, `m (m_x)` and
`m (m_(15))` (example README).

### 02-35-B. Why the rows split: the restriction of 2cos(2 pi k m / n)

The two-dimensional rows E_k of an n-fold group have on the rotation C_n^m
about z the characters (section 02-26)

$$
\chi_{E_k}(C_n^m) = 2\cos\frac{2\pi k m}{n}, \qquad k = 1, \dots, \frac{n}{2} - 1 .
$$

A subgroup H whose principal axis has the order n' = n / d contains
C_{n'} = C_n^d, so

$$
\chi_{E_k}(C_{n'}^m) = \chi_{E_k}(C_n^{dm}) = 2\cos\frac{2\pi k d m}{n}
= 2\cos\frac{2\pi k m}{n'} = 2\cos\frac{2\pi k' m}{n'},
\qquad k' \equiv \pm k \pmod{n'}, \quad 0 \le k' \le \frac{n'}{2} .
$$

For 0 < k' < n'/2 this is the row E_{k'} of H. For k' = n'/2 it is
$2(-1)^m$ and for k' = 0 it is 2, the characters of two one-dimensional rows;
since every E_k is 0 on the twofold axes and the mirrors in the plane, these
are B1 + B2 and A1 + A2 when H has such elements, and 2 B and 2 A when it has
none (`--pg 12 --subgroup 4`: `E2 -> 2 B`, `E4 -> 2 A`). The parity g / u is
kept, since i is in both groups. For 8/mmm to 4/mmm (n' = 4) and 12/mmm to
6/mmm (n' = 6):

| G to H | k = 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| 8/mmm to 4/mmm: k' | 1 | 2 = n'/2 | 1 | | |
| rows | E1g -> Eg | E2g -> B1g + B2g | E3g -> Eg | | |
| 12/mmm to 6/mmm: k' | 1 | 2 | 3 = n'/2 | 2 | 1 |
| rows | E1g -> E1g | E2g -> E2g | E3g -> B1g + B2g | E4g -> E2g | E5g -> E1g |

As a check by the reduction formula
$m_\Gamma = \frac{1}{|H|} \sum_{h \in H} \chi(h)\, \chi_\Gamma(h)$ (real
characters), E2g of 8/mmm on the classes E, 2C4, C2, 2C2', 2C2'', i, 2S4,
sgh, 2sgv, 2sgd of 4/mmm has the characters 2, -2, 2, 0, 0, 2, -2, 2, 0, 0,
and B1g of 4/mmm has 1, -1, 1, 1, -1, 1, -1, 1, 1, -1:

$$
m_{B_{1g}} = \frac{1}{16}\left[2 + 2(-2)(-1) + 2 + 0 + 0 + 2 + 2(-2)(-1) + 2 + 0 + 0\right]
= \frac{16}{16} = 1 ,
$$

and in the same way $m_{B_{2g}} = 1$ and $m_{A_{1g}} = m_{A_{2g}} = m_{E_g} = 0$.

The one-dimensional rows follow from $\chi_{B_1}(C_n^m) = (-1)^m$, +1 on C2'
and -1 on C2''. With d = 2 the axis of H is C_n^2, on which B1 is +1, so B1
goes to an A row. The n/2 twofold axes of D_{n/2} in the plane are
360/n deg apart, so they are either all C2' axes of G or all C2'' axes (the
two classes alternate at 180/n deg): B1g gives A1g in the first orientation
and A2g in the second, and B2g the reverse. The dodecagonal case:

```bash
crystod-group --correlate --pg 12/mmm --subgroup 6/mmm
```

```
* Point group *
12/mmm (order 48)

* Subgroup *
6/mmm (order 24, index 2): 2 inequivalent orientations
  6/mmm (6 || z, 2_x): 1 conjugate subgroup; C2' = 2_x, 2_(60), 2_(120); C2'' = 2_y, 2_(30), 2_(150)
  6/mmm (6 || z, 2_(15)): 1 conjugate subgroup; C2' = 2_(15), 2_(75), 2_[1-10];
    C2'' = 2_[110], 2_(105), 2_(165)

* Correlation table *
irrep  6/mmm (6 || z, 2_x)  6/mmm (6 || z, 2_(15))
A1g    A1g                  A1g
A2g    A2g                  A2g
B1g    A1g                  A2g
B2g    A2g                  A1g
E1g    E1g                  E1g
E2g    E2g                  E2g
E3g    B1g + B2g            B1g + B2g
E4g    E2g                  E2g
E5g    E1g                  E1g
A1u    A1u                  A1u
A2u    A2u                  A2u
B1u    A1u                  A2u
B2u    A2u                  A1u
E1u    E1u                  E1u
E2u    E2u                  E2u
E3u    B1u + B2u            B1u + B2u
E4u    E2u                  E2u
E5u    E1u                  E1u

note: x, y, z are the Cartesian axes of the table of 12/mmm (the twelvefold
      axis along z); (a) is the direction in the xy plane at the azimuth a deg
      from x towards y; 2_d is the twofold rotation about d, m_d the mirror
      normal to d; the symbols of H are those of phonopy's table of H with its
      classes as listed under * Subgroup * (B1/B2/B3 follow them).
```

The C2' and C2'' axes of 6/mmm (2_x) are all at multiples of 30 deg, the
C2' axes of 12/mmm; those of 6/mmm (2_(15)) are all C2'' axes. With d = 3
(12 to 4, 12/mmm to 4/mmm) and d = 4 (12/mmm to -3m, 3m, 32, 3) the same
formula holds with n' = 4 and n' = 3: E3g of 12/mmm goes to A1g + A2g of -3m,
since $2\cos(2\pi \cdot 3 \cdot 4 m / 12) = 2$ on C3.

### 02-35-C. The subgroup types of the fourteen groups

The numbers of conjugate subgroups, as `* Subgroup *` prints them (one number
per orientation, in column order); the type names are those of the list that
the error message gives (dropdown "Errors"):

| G | subgroup types (number of conjugate subgroups) |
|---|---|
| `8` | `1` (1), `2` (1), `4` (1), `8` (1) |
| `-8` | `1` (1), `2` (1), `4` (1), `-8` (1) |
| `8/m` | `1` (1), `-1` (1), `2` (1), `m` (1), `2/m` (1), `4` (1), `-4` (1), `4/m` (1), `8` (1), `-8` (1), `8/m` (1) |
| `822` | `1` (1), `2` (1 + 4 + 4), `222` (2 + 2), `4` (1), `422` (1 + 1), `8` (1), `822` (1) |
| `8mm` | `1` (1), `2` (1), `m` (4 + 4), `mm2` (2 + 2), `4` (1), `4mm` (1 + 1), `8` (1), `8mm` (1) |
| `-82m` | `1` (1), `2` (1 + 4), `m` (4), `222` (2), `mm2` (2), `4` (1), `422` (1), `4mm` (1), `-8` (1), `-82m` (1) |
| `8/mmm` | `1` (1), `-1` (1), `2` (1 + 4 + 4), `m` (1 + 4 + 4), `2/m` (1 + 4 + 4), `222` (2 + 2), `mm2` (2 + 4 + 2 + 4), `mmm` (2 + 2), `4` (1), `-4` (1), `4/m` (1), `422` (1 + 1), `4mm` (1 + 1), `-42m` (2 + 2), `4/mmm` (1 + 1), `8` (1), `-8` (1), `8/m` (1), `822` (1), `8mm` (1), `-82m` (1 + 1), `8/mmm` (1) |
| `12` | `1` (1), `2` (1), `4` (1), `3` (1), `6` (1), `12` (1) |
| `-12` | `1` (1), `2` (1), `-4` (1), `3` (1), `6` (1), `-12` (1) |
| `12/m` | `1` (1), `-1` (1), `2` (1), `m` (1), `2/m` (1), `4` (1), `-4` (1), `4/m` (1), `3` (1), `-3` (1), `6` (1), `-6` (1), `6/m` (1), `12` (1), `-12` (1), `12/m` (1) |
| `1222` | `1` (1), `2` (1 + 6 + 6), `222` (3 + 3), `4` (1), `422` (3), `3` (1), `32` (2 + 2), `6` (1), `622` (1 + 1), `12` (1), `1222` (1) |
| `12mm` | `1` (1), `2` (1), `m` (6 + 6), `mm2` (3 + 3), `4` (1), `4mm` (3), `3` (1), `3m` (2 + 2), `6` (1), `6mm` (1 + 1), `12` (1), `12mm` (1) |
| `-122m` | `1` (1), `2` (1 + 6), `m` (6), `222` (3), `mm2` (3), `-4` (1), `-42m` (3), `3` (1), `32` (2), `3m` (2), `6` (1), `622` (1), `6mm` (1), `-12` (1), `-122m` (1) |
| `12/mmm` | `1` (1), `-1` (1), `2` (1 + 6 + 6), `m` (1 + 6 + 6), `2/m` (1 + 6 + 6), `222` (3 + 3), `mm2` (3 + 6 + 3 + 6), `mmm` (3 + 3), `4` (1), `-4` (1), `4/m` (1), `422` (3), `4mm` (3), `-42m` (3 + 3), `4/mmm` (3), `3` (1), `-3` (1), `32` (2 + 2), `3m` (2 + 2), `-3m` (2 + 2), `6` (1), `-6` (1), `6/m` (1), `622` (1 + 1), `6mm` (1 + 1), `-6m2` (2 + 2), `6/mmm` (1 + 1), `12` (1), `-12` (1), `12/m` (1), `1222` (1), `12mm` (1), `-122m` (1 + 1), `12/mmm` (1) |

All 70 subgroups of 8/mmm fall into 38 conjugacy classes, and all 124 of
12/mmm into 54. The square of S8 is C4, and -82m holds no fourfold
rotoinversion, so it has neither -4 nor -42m; -122m holds S4 = S12^3 and so
-4 and -42m (three conjugates, one for each pair of perpendicular C2' axes).
In 12/mmm the subgroups 4/mmm, 422 and 4mm hold two C2' and two C2'' axes
(or planes sgv and sgd) of 12/mmm; they have one orientation, with three
conjugates turned by 0, 30 and 60 deg. -42m, whose two twofold axes are both
C2' axes or both C2'' axes, has two orientations.

### 02-35-D. Double-valued rows (`--spinor`)

With `--spinor` the block `* Double-group correlation table *` comes before
the note (section 02-33); the other blocks are those without `--spinor`:

```bash
crystod-group --correlate --pg 8/mmm --subgroup 4/mmm --spinor
```

```
* Double-group correlation table *
irrep  4/mmm (4 || z, 2_x)  4/mmm (4 || z, 2_(22.5))
E1/2g  E1/2g                E1/2g
E3/2g  E3/2g                E3/2g
E5/2g  E3/2g                E3/2g
E7/2g  E1/2g                E1/2g
E1/2u  E1/2u                E1/2u
E3/2u  E3/2u                E3/2u
E5/2u  E3/2u                E3/2u
E7/2u  E1/2u                E1/2u
```

The double-valued rows E_j (j = 1/2, 3/2, ..., (n-1)/2) have on the lift of
the rotation by $2\pi m / n$ (m = 0, ..., 2n - 1; m and m + n differ by the
rotation by $2\pi$, on which the character changes its sign)

$$
\chi_{E_j}(C_n^m) = 2\cos\frac{2\pi j m}{n}
\quad\longrightarrow\quad
\chi_{E_j}(C_{n'}^m) = 2\cos\frac{2\pi j m}{n'} = 2\cos\frac{2\pi j' m}{n'},
\qquad j' \equiv \pm j \pmod{n'} ,
$$

so for 8/mmm to 4/mmm (n' = 4) j = 1/2, 3/2, 5/2, 7/2 give j' = 1/2, 3/2,
3/2, 1/2: E5/2g -> E3/2g and E7/2g -> E1/2g, with $2\cos(5\pi/4) = 2\cos(3\pi/4)
= -\sqrt2$ on C4. The B rows of the single-valued table distinguish the two
orientations; the double-valued rows do not, since no E_j has a nonzero
character on the twofold axes or the mirrors in the plane. The S-type groups
are restricted in the same way by the powers of S: `--pg -12 --subgroup -4
--spinor` gives E5/2 -> E3/2, E9/2 -> E1/2 and E11/2 -> E3/2 (example
README).

### 02-35-E. Cosets (`--coset`)

`--coset --pg G --subgroup H` takes every subgroup type of `--correlate`;
with several orientations H is the first column of `--correlate`, and
`* Groups *` says so:

```bash
crystod-group --coset --pg 8/mmm --subgroup 4/mmm
```

```
* Groups *
 G = 8/mmm (order 32)
 H = 4/mmm (order 16)
 H is 4/mmm (4 || z, 2_x), the first of the 2 inequivalent orientations of --correlate

* Coset decomposition G = sum_i g_i H *
 index [G:H] = 2
 coset 1 (representative: E):
   { E, C4#1, C4#2, C2, C2'#1, C2'#2, C2'#3, C2'#4, i, S4#1, S4#2, sgh, sgv#1, sgv#2, sgv#3, sgv#4 }
 coset 2 (representative: C8#1):
   { C8#1, C8^3#1, C8#2, C8^3#2, C2''#1, C2''#2, C2''#3, C2''#4, S8^3#1, S8#1, S8^3#2, S8#2, sgd#1,
     sgd#2, sgd#3, sgd#4 }
```

The operations are named by their classes in the table of G and numbered
inside a class (`C2'#1`); the first coset is H itself, here the four C2'
axes, the four planes sgv and the elements about z of 4/mmm, and every other
coset is g H with g its first operation. `--coset --pg 12/mmm --subgroup
4/mmm` has the index 3 (one orientation; H holds two C2' and two C2'' axes),
and `--coset --pg -122m --subgroup 3m` the index 4.

:::{dropdown} Errors
A type that G does not contain gets the list of the subgroup types of G
(exit status 1); the same with `--spinor` and with `--coset`:

```bash
crystod-group --correlate --pg 8mm --subgroup 5m
```

```
ERROR: 5m is not a subgroup of 8mm (its subgroup types: 1, 2, m, mm2, 4, 4mm, 8, 8mm).
```

One of the fourteen groups as `--subgroup` of a crystallographic point group
gets the error of section 02-26
(`ERROR: 8mm is not a subgroup of 4/mmm: it is an octagonal point group (an eightfold axis),`
and a second line), and as `--subgroup` of a decagonal point group the list
of its subgroup types; so does one of the 69 axial point groups of section
02-27 (`7`, ..., `18/mmm`, `-16`, ...) as `--subgroup` of one of the
fourteen groups (`ERROR: 72 is not a subgroup of 8/mmm (its subgroup types:
1, -1, 2, ...`). As G these 69 groups are served by section 02-38.
:::

:::{dropdown} From Python (`crystod.group`)
The functions of `--correlate` and `--coset` take the fourteen symbols and
their Schoenflies aliases with the return shapes of the decagonal point
groups (section 02-25, dropdown "From Python"): `correlation_table` and
`format_correlation_table`, `double_correlation_table` and
`format_spinor_correlation_table` (the double-valued rows), and
`point_group_cosets` and `format_point_group_cosets`. A type that G does not
contain raises `ValueError` with the sentence of the command line.
`python -m crystod.correlation` and `python -m crystod.coset` print the output
of `crystod-group`.

```python
>>> from crystod import group
>>> table = group.correlation_table("8/mmm", "4/mmm")
>>> [label for label, rotations in table.orientations], table.conjugates
(['4/mmm (4 || z, 2_x)', '4/mmm (4 || z, 2_(22.5))'], [1, 1])
>>> table.rows["E2g"]
[[('B1g', 1), ('B2g', 1)], [('B1g', 1), ('B2g', 1)]]
>>> group.double_correlation_table("8/mmm", "4/mmm").rows["E5/2g"]
[[('E3/2g', 1)], [('E3/2g', 1)]]
>>> group.point_group_cosets("D12h", "4/mmm").index
3
>>> try:
...     group.correlation_table("8mm", "5m")
... except ValueError as error:
...     print(f"ValueError: {error}")
...
ValueError: 5m is not a subgroup of 8mm (its subgroup types: 1, 2, m, mm2, 4, 4mm, 8, 8mm).
```
:::

:::{dropdown} Validation
Testsuite section 02-35 checks:

- whole outputs byte for byte (8/mmm > 4/mmm and 8mm > 4mm in their two
  orientations, 12/mmm > 6/mmm with `--spinor`, the S-type groups -82m > 2,
  D6d > 3m and -12 > -4 with `--spinor`, 12/mmm > -3m, mm2 and -122m,
  `--coset` 8/mmm / 4/mmm and -122m / 3m, the error of a pentagonal H), all
  lines ASCII and within 100 columns;
- the rows of 8/mmm > 4/mmm and 12/mmm > 6/mmm derived in 02-35-B;
- every pair (G, H) and every orientation of the fourteen groups (166 pairs,
  220 orientations) through the API, single- and double-valued: the columns
  equal the conjugacy classes of the subgroups, each closed with |H| elements
  and with the printed number of conjugates; the orientations are not
  conjugate to each other; every row keeps its dimension; the restriction of
  the regular representation; the orthogonality norms of every table;
- 178 chains G > K > H through an octagonal or dodecagonal K, single- and
  double-valued: the composition of G > K and K > H equals G > H;
- the 166 coset decompositions: a partition of G into [G:H] cosets of |H|
  operations, the first one H;
- the API, its errors and `python -m crystod.correlation` / `crystod.coset`.

The numbers of subgroups and conjugacy classes of 02-35-C for 822, 8mm, -82m,
8/m, -8, 8/mmm, 1222, 12mm, -122m, 12/m, -12 and 12/mmm also agree with a
separate enumeration of all subgroups from 3x3 matrices made when this
section was written. No printed correlation table of these groups was
consulted.
:::

## 02-36. Generalized elasticity of the quasicrystals with a quasiperiodic plane (`--tensor phason-elastic`, `phonon-phason`)

*Example directory: `example/02-36_quasicrystal_elasticity_2d` (testsuite section 02-36; not in the pip package)*

`--tensor phason-elastic --pg PG` and `--tensor phonon-phason --pg PG` give
the generalized elasticity of a quasicrystal with a quasiperiodic plane xy and
a periodic axis z, for the 26 point groups of such quasicrystals:

| system | point groups (Schoenflies) |
|---|---|
| pentagonal | `5`, `-5`, `52`, `5m`, `-5m` (C5, S10, D5, C5v, D5d) |
| decagonal | `10`, `-10`, `10/m`, `1022`, `10mm`, `-10m2`, `10/mmm` (C10, C5h, C10h, D10, C10v, D5h, D10h) |
| octagonal | `8`, `-8`, `8/m`, `822`, `8mm`, `-82m`, `8/mmm` (C8, S8, C8h, D8, C8v, D4d, D8h) |
| dodecagonal | `12`, `-12`, `12/m`, `1222`, `12mm`, `-122m`, `12/mmm` (C12, S12, C12h, D12, C12v, D6d, D12h) |

`-10` and `-10m2` are among the pentagonal point groups of section 02-23
(their tables have a fivefold axis); as point groups of a quasicrystal they
belong to the decagonal system, and `* Point group *` says so (`decagonal,
Laue class 10/mmm` for `-10m2`). The Schoenflies aliases are accepted
(`--pg D10h`). The two KINDs also serve the icosahedral point groups 235 and
m-3-5
([02-24-B](#02-24-b-generalized-elasticity-of-an-icosahedral-quasicrystal)),
and the output has the same blocks; there is no new option.

```{seealso}
**Theory:** [Tensors of the point groups with a fivefold axis and the elasticity of quasicrystals](theory-representations.md#tensors-of-the-point-groups-with-a-fivefold-axis-and-the-elasticity-of-quasicrystals) —
the icosahedral case; the rule of perpendicular space and the counts of the
26 groups are derived in [02-36-A](#02-36-a-the-energy-and-the-perpendicular-space).
```

| Input | Command | Output |
|---|---|---|
| one of the 26 point groups | `crystod-group --tensor phason-elastic --point-group 10/mmm` | terminal: `* Point group *`, `* Tensor *`, `* Independent components *` and `* Invariant forms *`, the quadratic forms Q1, Q2, ... of the phason strain |
| one of the 26 point groups | `crystod-group --tensor phonon-phason --point-group 10/mmm` | terminal: the same blocks with the bilinear forms B1, B2, ... of the phonon and the phason strain |

```bash
crystod-group --tensor phason-elastic --pg 10/mmm
```

```
* Point group *
  10/mmm (D10h), order 40, decagonal, Laue class 10/mmm, centrosymmetric
  source: point group 10/mmm
  axes: z along the tenfold axis (the setting of --table)
  10 || z
  2 || x, y, (cos 18, sin 18, 0), (cos 36, sin 36, 0), (cos 54, sin 54, 0), (cos 72, sin 72, 0),
       (cos 108, sin 108, 0), (cos 126, sin 126, 0), (cos 144, sin 144, 0), (cos 162, sin 162, 0)
  m perpendicular to x, y, z, (cos 18, sin 18, 0), (cos 36, sin 36, 0), (cos 54, sin 54, 0),
                     (cos 72, sin 72, 0), (cos 108, sin 108, 0), (cos 126, sin 126, 0),
                     (cos 144, sin 144, 0), (cos 162, sin 162, 0)
  -1 (inversion)

* Tensor *
  kind: phason elastic constants: the energy (1/2) K_ijkl w_ij w_kl of the phason strain w_ij =
    dw_i/dx_j of a decagonal quasicrystal (quasiperiodic plane xy, periodic axis z)
  w_ij: E3u x (A2u + E1u) = E2g + E3g + E4g (6 components)
  invariants: [(E3u x (A2u + E1u))^2] contains A1g 3 times
  axes: u_ij and the index j of w_ij in physical space (A2u + E1u, the axes above); the index i of
    w_ij in perpendicular space (E3u: a rotation by theta about z acts on (w1, w2) as the rotation
    by 3 theta, a vertical mirror R(theta) M0 (M0: y -> -y) as R(3 theta) M0, a twofold axis in the
    plane as the vertical mirror with the same in-plane part, the horizontal mirror as +1 and the
    inversion as -1)
  components: w11, w12, w13, w21, w22, w23 (w_ij = dw_i/dx_j, i = 1, 2 in perpendicular space,
    j = 1, 2, 3 in physical space)

* Independent components *
  3

* Invariant forms *
  invariant quadratic forms of w (reduced echelon basis):
  Q1 = w11^2 + w12^2 + w21^2 + w22^2
  Q2 = w11 w22 - w12 w21
  Q3 = w13^2 + w23^2
  energy density: k1 Q1 + k2 Q2 + k3 Q3 with one free constant per form; the phonon part (u u) is
    --tensor elastic (5 constants), the phason part (w w) --tensor phason-elastic (3), the coupling
    (u w) --tensor phonon-phason (1)
```

The coupling of the phonon and the phason strain:

```bash
crystod-group --tensor phonon-phason --pg 10/mmm | sed -n '/Tensor/,$p'
```

```
* Tensor *
  kind: phonon-phason coupling constants: the energy R_ijkl u_ij w_kl of the phonon strain u_ij and
    the phason strain w_kl of a decagonal quasicrystal (quasiperiodic plane xy, periodic axis z)
  u_ij: [(A2u + E1u) x (A2u + E1u)] = 2A1g + E1g + E2g (6 components)
  w_ij: E3u x (A2u + E1u) = E2g + E3g + E4g (6 components)
  invariants: [(A2u + E1u) x (A2u + E1u)] x (E3u x (A2u + E1u)) contains A1g once
  axes: u_ij and the index j of w_ij in physical space (A2u + E1u, the axes above); the index i of
    w_ij in perpendicular space (E3u: a rotation by theta about z acts on (w1, w2) as the rotation
    by 3 theta, a vertical mirror R(theta) M0 (M0: y -> -y) as R(3 theta) M0, a twofold axis in the
    plane as the vertical mirror with the same in-plane part, the horizontal mirror as +1 and the
    inversion as -1)
  components: u_ij = u_ji (u11, u22, u33, u23, u13, u12), w11, w12, w13, w21, w22, w23
    (w_ij = dw_i/dx_j, i = 1, 2 in perpendicular space, j = 1, 2, 3 in physical space)

* Independent components *
  1

* Invariant forms *
  invariant bilinear forms of u and w (reduced echelon basis):
  B1 = u11 w11 + u11 w22 - u22 w11 - u22 w22 - 2 u12 w12 + 2 u12 w21
  energy density: k1 B1 with one free constant per form; the phonon part (u u) is --tensor elastic
    (5 constants), the phason part (w w) --tensor phason-elastic (3), the coupling (u w) --tensor
    phonon-phason (1)
```

How to read the output:

- **`* Point group *`** is the block that `--tensor elastic` prints for the
  group: the n-fold axis along z and the in-plane twofold axes and mirrors of
  the setting of `--table`, by their azimuths in degrees.
- **`kind:`** names the family of the quasicrystal, the family word of
  `* Point group *` (pentagonal, decagonal, octagonal or dodecagonal).
- **`w_ij:`, `u_ij:`, `invariants:`** decompose the strains into the rows of
  `--table`: the vector representation $V$ (here `A2u + E1u`), the
  representation $V_\perp$ of perpendicular space (here `E3u`), the phason
  strain $V_\perp \otimes V$ and the phonon strain $[V^2]$, and give how
  often the identity row occurs in the quadratic (or bilinear) form, the
  number of forms.
- **`axes:`** states the rule of perpendicular space (02-36-A); the
  components are $w_{ij} = \partial w_i / \partial x_j$ with $i = 1, 2$ and
  $j = 1, 2, 3$, and the six $u_{ij}$, all treated as independent variables
  ($u_{12}$ is the tensor component, not the engineering shear).
- **`* Invariant forms *`** is a reduced echelon basis over the monomials, Q1,
  Q2, ... (quadratic forms of w) or B1, B2, ... (bilinear forms of u and w),
  with exact rational coefficients; the energy density is
  $k_1 Q_1 + k_2 Q_2 + \dots$ with one free constant per form, and the last
  sentence gives the numbers of the three terms (5, n_K, n_R).

When a term vanishes, the blocks say so; this happens for the coupling in the
seven dodecagonal point groups:

```bash
crystod-group --tensor phonon-phason --pg 12/mmm | sed -n '/Independent components/,$p'
```

```
* Independent components *
  0

* Invariant forms *
  invariant bilinear forms of u and w: none (every component R_ijkl is zero)
  energy density: no coupling term; the phonon part (u u) is --tensor elastic (5 constants), the
    phason part (w w) --tensor phason-elastic (4), the coupling (u w) --tensor phonon-phason (0)
```

A run takes about 0.5 s on an Apple M3 Ultra.

### 02-36-A. The energy and the perpendicular space

The elastic energy density of the quasicrystal is quadratic in the phonon
strain $u_{ij}$ (symmetric, six components) and the phason strain
$w_{ij} = \partial w_i / \partial x_j$, whose first index is in the
two-dimensional perpendicular space ($i = 1, 2$) and whose second index is in
physical space ($j = 1, 2, 3$, the derivative along the periodic axis
included; six components):

$$
f = \tfrac{1}{2} C_{ijkl}\, u_{ij} u_{kl} + \tfrac{1}{2} K_{ijkl}\, w_{ij} w_{kl}
  + R_{ijkl}\, u_{ij} w_{kl}.
$$

The phonon displacement follows the vector representation $V$ of the point
group, and $u_{ij}$ follows $[V^2]$. The phason displacement
$(w_1, w_2)$ follows the representation $V_\perp$ of perpendicular space.
Write an element $g$ as its in-plane block $B(g)$ (a 2 x 2 matrix, either a
rotation $R(\theta)$ or a reflection $R(\theta) M_0$ with
$M_0 = \mathrm{diag}(1, -1)$, i.e. $y \to -y$) and its action on z. Then

$$
V_\perp(g) = \phi_m\bigl(B(g)\bigr), \qquad
\phi_m\bigl(R(\theta)\bigr) = R(m\theta), \qquad
\phi_m\bigl(R(\theta) M_0\bigr) = R(m\theta) M_0,
$$

with $m = 3$ for the pentagonal, decagonal and octagonal point groups and
$m = 5$ for the dodecagonal ones. $\phi_m$ is a representation of the whole
group O(2) for every integer m (because $M_0 R(\theta) M_0 = R(-\theta)$),
so $V_\perp$ is a representation of every one of the 26 groups. This is the
rule printed on the `axes:` line: a rotation by $\theta$ about z acts as the
rotation by $m\theta$; a vertical mirror $R(\theta) M_0$ acts as
$R(m\theta) M_0$; an in-plane twofold axis has the in-plane block of a
vertical mirror and acts like it; the horizontal mirror ($B = 1$) acts as
$+1$, and the inversion ($B = R(\pi)$) as $R(m\pi) = -1$, m being odd.

Why m = 3 and m = 5: the quasiperiodic plane is the section of a
four-dimensional lattice on which the N-fold rotation acts by an integer
matrix, whose eigenvalues are the primitive N-th roots of unity
$e^{\pm 2\pi i k / N}$ with $\gcd(k, N) = 1$; physical space takes
$k = \pm 1$, and perpendicular space takes the Galois conjugate pair
$k = \pm m$. For N = 8 and 10 that is $m = 3$, for N = 12 ($k = 1, 5, 7,
11$) $m = 5$, and for N = 5 the odd choice $m = 3 \equiv -2 \pmod 5$, the one
for which the inversion of the hyperspace is $-1$ in perpendicular space as
well.

The number of independent constants of each term is the multiplicity of the
identity row in its representation: with $W = V_\perp \otimes V$, the
representation of $w_{ij}$,

$$
n_K = \frac{1}{|G|} \sum_{g \in G} \tfrac{1}{2}
      \bigl[\chi_W(g)^2 + \chi_W(g^2)\bigr], \qquad
n_R = \frac{1}{|G|} \sum_{g \in G} \chi_{[V^2]}(g)\, \chi_W(g),
$$

with $\chi_W = \chi_{V_\perp} \chi_V$ and
$\chi_{[V^2]}(g) = \tfrac{1}{2}[\chi_V(g)^2 + \chi_V(g^2)]$; $n_C = 5$ is
`--tensor elastic` for all 26 groups (a fivefold or higher axis makes a
tensor of rank 4 transversely isotropic).

**Worked example: 10/mmm.** For a rotation by $\theta = 36^\circ k$ about z,
$\chi_V = 1 + 2\cos\theta$ and $\chi_{V_\perp} = 2\cos 3\theta$: in the
language of angular momenta about z, $V$ carries $0$ (z) and $\pm 1$
($x \pm iy$), $V_\perp$ carries $\pm 3$, and $W$ carries
$\pm 3 \pm 1 = \pm 2, \pm 4$ and $\pm 3$. With the parities ($V$ and
$V_\perp$ are both u, so W is g) this gives

$$
W = E_{3u} \otimes (A_{2u} \oplus E_{1u}) = E_{2g} \oplus E_{3g} \oplus E_{4g},
\qquad [V^2] = 2A_{1g} \oplus E_{1g} \oplus E_{2g},
$$

the lines `w_ij:` and `u_ij:` of the output. The rows of $D_{10h}$ are real,
and $E_k \otimes E_k = A_1 \oplus A_2 \oplus E_{2k}$ ($E_{2k}$ read as
$E_{10-2k}$ when $2k > 5$) has $A_1$ in its symmetric part, while
$E_a \otimes E_b$ ($a \neq b$) has no $A_1$. So each of the three rows
$E_{2g}$, $E_{3g}$, $E_{4g}$ of W gives one quadratic invariant,
$n_K = 3$ (the three forms of the output), and the only row common to
$[V^2]$ and $W$ is $E_{2g}$, $n_R = 1$. The sums by characters over the 40
elements give the same numbers: $\sum_g \tfrac12[\chi_W(g)^2 + \chi_W(g^2)] =
120$, $n_K = 120/40 = 3$; $\sum_g \chi_{[V^2]}(g)\chi_W(g) = 40$,
$n_R = 40/40 = 1$ (the identity and the inversion contribute 21 each to the
first sum, the twenty in-plane twofold axes and vertical mirrors 3 each).

### 02-36-B. The numbers of constants

| Laue class | point groups | n_C | n_K | n_R |
|---|---|---|---|---|
| -5 | `5`, `-5` | 5 | 5 | 6 |
| -5m | `52`, `5m`, `-5m` | 5 | 4 | 3 |
| 10/m | `10`, `-10`, `10/m` | 5 | 3 | 2 |
| 10/mmm | `1022`, `10mm`, `-10m2`, `10/mmm` | 5 | 3 | 1 |
| 8/m | `8`, `-8`, `8/m` | 5 | 5 | 2 |
| 8/mmm | `822`, `8mm`, `-82m`, `8/mmm` | 5 | 4 | 1 |
| 12/m | `12`, `-12`, `12/m` | 5 | 5 | 0 |
| 12/mmm | `1222`, `12mm`, `-122m`, `12/mmm` | 5 | 4 | 0 |

All groups of a Laue class have the same numbers: the inversion acts as $+1$
on both strains ($u_{ij}$ and $w_{ij}$ are each a product of two odd
factors), so an element g and the element $-g$ act alike. They are the
numbers of Table 2 of C. Hu, R. Wang and D.-H. Ding, *Rep. Prog. Phys.*
**63**, 1-39 (2000), doi:10.1088/0034-4885/63/1/201, for these eight Laue
classes. The program computes the forms from the invariance equations,
exactly, and checks their number against the character sums of 02-36-A.

### 02-36-C. The forms with named constants (the highest Laue classes)

With the constants named as they are usually written ($K_1, K_2, \dots$,
$R_1, \dots$; the numbering differs between authors), the energies of the
highest Laue class of each system are the following combinations of the
printed forms (exact; checked by solving for the coefficients and by a rank
check, the forms of the literature and the printed forms spanning the same
space):

- **10/mmm** (and every group of its Laue class):

  $$
  \tfrac12 K_{ijkl} w_{ij} w_{kl} = \tfrac{K_1}{2}(w_{11}^2 + w_{12}^2 + w_{21}^2 + w_{22}^2)
    + K_2 (w_{11} w_{22} - w_{12} w_{21}) + \tfrac{K_4}{2}(w_{13}^2 + w_{23}^2)
    = \tfrac{K_1}{2} Q_1 + K_2 Q_2 + \tfrac{K_4}{2} Q_3,
  $$

  $$
  R_{ijkl} u_{ij} w_{kl} = R_1 \bigl[(u_{11} - u_{22})(w_{11} + w_{22})
    + 2 u_{12} (w_{21} - w_{12})\bigr] = R_1 B_1 .
  $$

- **8/mmm** and **12/mmm**:

  $$
  \tfrac12 K_{ijkl} w_{ij} w_{kl} = \tfrac{K_1}{2}(w_{11}^2 + w_{12}^2 + w_{21}^2 + w_{22}^2)
    + K_2 \bigl[w_{11} w_{22} + \tfrac12 (w_{12}^2 + w_{21}^2)\bigr]
    + \tfrac{K_3}{2} (w_{12} + w_{21})^2 + \tfrac{K_4}{2}(w_{13}^2 + w_{23}^2),
  $$

  that is $k_1 = K_1/2$, $k_2 = K_2$, $k_3 = (K_1 + K_2 + K_3)/2$ and
  $k_4 = K_4/2$ for the printed $Q_1 = w_{11}^2 - 2 w_{12} w_{21} + w_{22}^2$,
  $Q_2 = w_{11} w_{22} - w_{12} w_{21}$, $Q_3 = (w_{12} + w_{21})^2$ and
  $Q_4 = w_{13}^2 + w_{23}^2$. The coupling of 8/mmm is $R_1 B_1$ with the
  $B_1$ of 10/mmm; 12/mmm has none.

- **-5m**: in the setting of the program (a twofold axis along x, the mirror
  normal to x)

  $$
  \tfrac12 K_{ijkl} w_{ij} w_{kl} = \tfrac{K_1}{2} Q_1 + K_2 Q_2 - K_6 Q_3 + \tfrac{K_4}{2} Q_4,
  \qquad
  R_{ijkl} u_{ij} w_{kl} = R_1 B_1 - R_5 B_2 + 2 R_3 B_3,
  $$

  where $K_6$, $R_3$ and $R_5$ are the constants of the setting with the
  mirror normal to y, in which the three terms read
  $K_6 (w_{11} w_{13} + w_{12} w_{23} + w_{13} w_{22} - w_{21} w_{23})$,
  $R_3 [2 u_{23} (w_{12} + w_{21}) + 2 u_{13} (w_{22} - w_{11})]$ and
  $R_5 [(u_{11} - u_{22}) w_{13} - 2 u_{12} w_{23}]$. The two settings differ
  by a counterclockwise rotation of the axes by 90 deg about z (the new x
  axis is the old y axis), which turns the axes of perpendicular space by
  3 x 90 = 270 deg; with the opposite sense $K_6$, $R_3$ and $R_5$ change
  sign. $Q_1$, $Q_2$, $Q_4$ and $B_1$ are the same in both settings. The
  table of 5m (same Laue class) has its mirrors normal
  to y and to the azimuths 18, 54, 126 and 162 deg, the setting of these three
  terms: `--tensor phason-elastic --pg 5m` prints the $K_6$ term itself as its
  $Q_2$, so that there
  $\tfrac{K_1}{2} Q_1 + K_6 Q_2 + K_2 Q_3 + \tfrac{K_4}{2} Q_4$ and
  $R_1 B_1 + R_5 B_2 + 2 R_3 B_3$.

The printed forms and the energies above use the tensor components
$u_{12}$, $u_{13}$, $u_{23}$ (not the engineering shears $2u_{ij}$).

:::{dropdown} Errors
Every other point group and `--sg` get the refusal (exit status 1), whose
sentence names the served families:

```bash
crystod-group --tensor phason-elastic --pg 6/mmm
```

```
ERROR: --tensor phason-elastic is defined for the icosahedral point groups 235 and m-3-5 and the
pentagonal, decagonal, octagonal and dodecagonal point groups only.
```

The 69 axial point groups of section 02-27 (`7`, ..., `18/mmm`, `-16`, ...)
get these two lines and a third that names the dimension D = phi(N) - 2 of
the perpendicular space that their N-fold rotations in the plane would need
(`The point group 72 needs a perpendicular space of at least 4 dimensions,
not 2.`; [section 02-39](#02-39-property-tensors-and-multi-electron-terms-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---tensor---multiplet)). The point groups of linear molecules
keep the refusal of `--tensor` (`ERROR: --tensor is not yet supported for
the point group D*h.` and `Available for it now: --table.`).
:::

:::{dropdown} From Python (`crystod.group`)
`generalized_elasticity(pg, kind)` takes the 26 symbols and their aliases and
returns the `GeneralizedElasticity` of 02-24-B: `variables` (`w11`, `w12`,
`w13`, `w21`, `w22`, `w23`, for `phonon-phason` the six `u` first),
`monomials`, `forms` (one tuple of exact coefficients per form, rational
here), `texts` and `decomposition`; `format_generalized_elasticity` returns
the printed text. Another point group raises `ValueError` with the sentence
of the command line.

```python
>>> from crystod import group
>>> result = group.generalized_elasticity("D10h")
>>> result.point_group, result.n_independent, result.texts
('10/mmm', 3, ('w11^2 + w12^2 + w21^2 + w22^2', 'w11 w22 - w12 w21', 'w13^2 + w23^2'))
>>> group.generalized_elasticity("12/mmm", "phonon-phason").n_independent
0
```
:::

:::{dropdown} Validation
Testsuite section 02-36 checks:

- 23 whole outputs byte for byte (both KINDs for -5m, 10/mmm, 8/mmm and
  12/mmm; groups of the lower Laue classes; the S-type groups -82m, -122m,
  -8 and -12; the vanishing coupling; the refusals), all lines ASCII and
  within 100 columns;
- the 52 runs (2 KINDs x 26 groups): the numbers of 02-36-B in the output,
  the `* Point group *` block of `--tensor elastic` and its family word;
- through the API, for the 26 groups: the numbers; every form invariant
  under every element of its group, with the matrices of the table and the
  rule of 02-36-A built in the test (a wrong m is detected); the forms
  linearly independent; the forms of a group inside the span of those of
  each of its subgroups among the 26; the decomposition lines against the
  characters;
- the forms of 02-36-C (10/mmm, 8/mmm, 12/mmm, -5m in both settings) against
  the printed forms by a rank check;
- the outputs of 235 and m-3-5 unchanged, the alias `D10h`, the refusals and
  the API.

The relations of 02-36-C, the counts of 02-36-B by the character sums of
02-36-A, and the invariance of every printed form (with the group matrices
read from `* Point group *`) were also checked separately when this section
was written.
:::

## 02-37. Character modes of the axial point groups with a principal axis of order 7 to 18 (`--product`, `--jahn-teller`, `--decompose`, `--ligand-field`, `--table --spinor`)

*Example directory: `example/02-37_general_axial_character_modes` (testsuite section 02-37; not in the pip package)*

`--product`, `--jahn-teller`, `--decompose --characters`, `--ligand-field`
and `--table --spinor` take as `--pg` the 69 axial point groups of section
02-27: C_n, S_2n, C_nh, D_n, C_nv, D_nd and D_nh of n = 7, 9, 11, 13, 14, 15,
16, 17 and 18 (`7`, `-7`, `-14`, `72`, `7m`, `-7m`, `-14m2`, ..., `18/mmm`)
and `-16`, `-162m`, `-20`, `-202m`, `-24`, `-242m` (S16, D8d, S20, D10d, S24,
D12d), with their Schoenflies aliases (`--pg D7h`). The output has the blocks
and the layout of the octagonal and dodecagonal point groups (section 02-26)
in every mode: the products with `--symmetric` and `--antisymmetric` and with
double-valued factors (section 02-31), the pseudo-Jahn-Teller form with two
irreps, the shells s to i with and without `--spinor`, the J tokens
(`J=7/2`, `J=4u`) and the configurations l^n (`f3`). Every value is exact; a
value without a short closed form is printed with the symbols ck of the
Character Table and their legend
([02-37-A](#02-37-a-the-spelling-of-the-values)). There is no new option.
Uses:

- **Selection rules** of molecules of D7h (the tropylium cation C7H7+), D8d
  (a sandwich of two staggered eight-membered rings) and D9h (C9H9-): the
  product of two levels and the dipole vector
  ([02-37-C](#02-37-c-selection-rules-and-level-splitting-in-d7h-d8d-and-d9h)).
- **Level splitting**: the d and f shells, a J multiplet of a rare-earth ion
  and, with `--spinor`, the levels with spin-orbit coupling in the double
  group ([02-37-B](#02-37-b-double-groups---table---spinor)).
- **Hand checks of `crystod-mol`**, which classifies the orbitals of these
  molecules with the same tables and prints the same characters
  ([07-07](crystod-mol.md#07-07-molecules-and-clusters-with-a-7--to-18-fold-axis)).

`--correlate` and `--coset` serve them in
[section 02-38](#02-38-correlations-and-cosets-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---correlate---coset),
`--tensor` and `--multiplet` in [section 02-39](#02-39-property-tensors-and-multi-electron-terms-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---tensor---multiplet),
`--basis` and `--generate-basis` in [section 02-40](#02-40-basis-functions-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---basis---generate-basis).

```{seealso}
**Theory:** [Axial point groups with a principal axis of order 7 to 18](theory-representations.md#axial-point-groups-with-a-principal-axis-of-order-7-to-18):
the seven groups of an n-fold axis, the class names and the characters
2 cos(2 pi k m / n); the double groups and the characters 2 cos(j theta) are
derived in [02-37-B](#02-37-b-double-groups---table---spinor).
```

| Input | Command | Output |
|---|---|---|
| point group and irreps | `crystod-group --product E1 E1 --point-group 72 --symmetric --antisymmetric` | terminal: `* Result *`, `* Symmetric square *` and `* Antisymmetric square *` |
| point group and a degenerate level, or two levels | `crystod-group --jahn-teller E1 --point-group 72`, `crystod-group --jahn-teller "E1'" "E2''" --point-group -14m2` | terminal: the Jahn-Teller active modes, or the pseudo-Jahn-Teller coupling modes |
| point group and characters | `crystod-group --decompose --point-group 72 --characters 3 1+c1 1+c2 1+c3 -1` | terminal: the characters with the legend, then `* Result *` ([02-37-A](#02-37-a-the-spelling-of-the-values)) |
| point group and a shell, a J multiplet or a configuration | `crystod-group --ligand-field d --point-group -14m2 --spinor`, `crystod-group --ligand-field J=7/2 --point-group -162m` | terminal: the characters of the shell or multiplet, `* Result *`, with `--spinor` `* Double-group Result *`, for a J multiplet `* Crystal-field parameters *` |
| point group | `crystod-group --table --point-group 72 --spinor` | terminal: the Character Table of section 02-27 and `* Double-group Character Table *` ([02-37-B](#02-37-b-double-groups---table---spinor)) |

```bash
crystod-group --product E1 E1 --pg 72 --symmetric --antisymmetric
```

```
* Point group *
72

* Direct product *
E1*E1

* Result *
 1(A1) + 1(A2) + 1(E2)

* Symmetric square *
[E1 x E1] = A1 + E2
dimension: 3 = 1 + 2

* Antisymmetric square *
{E1 x E1} = A2
dimension: 1 = 1
```

```bash
crystod-group --jahn-teller E1 --pg 72
```

```
* Point group *
72

* Jahn-Teller active modes *
[E1 x E1] = A1 + E2
JT-active: E2
  (linear vibronic coupling allowed by symmetry; the Jahn-Teller theorem)
```

How to read the output:

- **Products.** E1 of D7 is the irrep of (x, y). The row Ek has the
  character $2\cos(2\pi k m / 7)$ on C7^m and 0 on C2', so
  $2\cos a \cdot 2\cos b = 2\cos(a + b) + 2\cos(a - b)$ gives
  $E_a \otimes E_b = E_{a+b} \oplus E_{|a-b|}$, an index k above 7/2 read as
  7 - k and $E_0$ as $A_1 \oplus A_2$ (the two rows that the character 2 on
  every rotation about z splits into on C2'): $E_1 \otimes E_1 = A_1 \oplus
  A_2 \oplus E_2$, $E_1 \otimes E_2 = E_1 \oplus E_3$,
  $E_3 \otimes E_3 = A_1 \oplus A_2 \oplus E_1$ ($E_6$ read as $E_1$).
- **Squares.** The symmetric square $[E_1 \otimes E_1]$, of dimension
  2 x 3 / 2 = 3, holds A1 and E2 (the quadratic forms $x^2 + y^2$ and
  $(x^2 - y^2, xy)$), the antisymmetric square $\{E_1 \otimes E_1\}$ holds A2
  (the rotation about z). The Jahn-Teller active modes of an E1 level are
  the non-totally-symmetric part of the symmetric square, E2.
- The output of every mode is that of the older axial groups: the blocks,
  their titles and the wording of the notes do not depend on the group.

A characters input with the symbols of the table, and an orbital shell with
`--spinor`:

```bash
crystod-group --decompose --pg 72 --characters 3 1+c1 1+c2 1+c3 -1
```

```
* Point group *
72

* Reducible representation *
1E: 3
2C7: 1+c1
2C7^2: 1+c2
2C7^3: 1+c3
7C2': -1
c1 = 2cos(2pi/7) = 1.24698, c2 = 2cos(4pi/7) = -0.44504, c3 = 2cos(6pi/7) = -1.80194

* Result *
1(A2) + 1(E1)
```

The characters $3$, $1 + 2\cos(2\pi m / 7)$ and $-1$ are the traces of the
3 x 3 matrices of the operations, so the vector (x, y, z) is A2 + E1: z is A2
and (x, y) is E1. They are the row `chi(p)` that `crystod-mol` prints for the
C atoms of C7H7+ (D7h), restricted to D7 (example of section 07-07).

```bash
crystod-group --ligand-field d --pg -14m2 --spinor
```

```
* Point group *
-14m2

* Orbital *
d

* Reducible representation of the d orbital in the -14m2 field *
1E: 5
2C7: 1+c1+c2
2C7^2: 1+c2+c3
2C7^3: 1+c1+c3
7C2': 1
1sgh: 1
2S7: 1+c2-c1
2S7^5: 1+c3-c2
2S7^3: 1+c1-c3
7sgv: 1
c1 = 2cos(2pi/7) = 1.24698, c2 = 2cos(4pi/7) = -0.44504, c3 = 2cos(6pi/7) = -1.80194

* Result *
1(A1') + 1(E2') + 1(E1'')

* Double-group Result *
irrep x D(1/2) -> double-valued irreps
  A1'  -> 1(E1/2)
  E2'  -> 1(E3/2) + 1(E5/2)
  E1'' -> 1(E1/2) + 1(E3/2)
total: 2(E1/2) + 2(E3/2) + 1(E5/2)
```

The d orbitals with m = 0, +-1, +-2 about the sevenfold axis are A1' ($z^2$),
E1'' ($xz$, $yz$, odd under sgh) and E2' ($x^2 - y^2$, $xy$). On a rotation
by $\theta$ the shell l has the character
$\chi_l(\theta) = 1 + 2\cos\theta + \dots + 2\cos l\theta$, here
$1 + c_1 + c_2$ on C7; on the rotoreflection $\sigma_h C(\varphi)$
(the column S7 for $\varphi = 2\pi/7$) it is
$(-1)^l\,[1 - 2\cos\varphi + 2\cos 2\varphi - \dots]$, here
$1 - c_1 + c_2$, printed `1+c2-c1`. The f shell gives
`1(E1') + 1(E3') + 1(A2'') + 1(E2'')`: $z^3$ is A2'', m = +-1, +-2, +-3 are
E1', E2'', E3'. With `--spinor` every level is multiplied by D(1/2): m and
the spin +-1/2 add, so E2' (m = +-2) gives j = 3/2 and 5/2, and the ten spin
orbitals give 2(E1/2) + 2(E3/2) + 1(E5/2). A run of any of these modes takes
about 0.3 to 0.5 s on an Apple M3 Ultra.

### 02-37-A. The spelling of the values

One rule writes every value of these modes. A character of one row (of the
Character Table, of the double-group table) is written as in `--table` of
section 02-27: an integer, `tau`, `tau-1`, `1-tau`, `-tau`, `sqrt(2)`,
`-sqrt(2)`, `sqrt(3)`, `-sqrt(3)`, and otherwise `ck` or `-ck` with

$$
c_k = 2\cos\frac{2\pi k}{M},
$$

M the smallest modulus for which every value of the block that needs a
symbol is $\pm c_k$. A sum of such values, the character of an orbital shell
or of a J multiplet,

$$
\chi_l(\theta) = \sum_{m=-l}^{l} e^{i m \theta}
= 1 + 2\cos\theta + \dots + 2\cos l\theta ,
$$

is written as `crystod-mol` writes its rows `chi(s|p|d|f)` (section 07-07):
the terms of the sum, the positive ones first, a coefficient as a prefix
(`1+c1`, `c1-1`, `3+3c1`, `1+c1+c2`), and an integer when the sum is one:
the f shell has `0` on C7, since $1 + c_1 + c_2 + c_3 = 0$ for M = 7. The
legend of the symbols follows directly under the block that uses them,
wrapped at 100 columns. A block of double-valued values needs the half
angles and has its own M, which the legend states through the definitions:
the Character Table of 72 and its double group use M = 7
($2\cos(\pi/7) = -c_3$), the double group of -14m2 uses M = 28
(`c1 = 2cos(pi/14) = 1.94986`, ..., `c5 = 2cos(5pi/14) = 0.86777`), and the
J = 7/2 multiplet in -162m M = 32 (`c7 = 2cos(7pi/16) = 0.39018`).

`--decompose --characters` reads every spelling that `--table`,
`--ligand-field` and `crystod-mol` print for the group: integers and
fractions, `ck` and `-ck`, the multiples and sums `2c1`, `1+c1`, `c1-1`,
`3+3c1`, `c1/2`, and `tau`, `sqrt(2)` / `sqrt2`, `sqrt(3)` / `sqrt3` where
the values of the group contain them. The symbols are those of the legend of
`--table --pg PG`. A decimal is read as the nearest $P + Q x$ with integers P
and $|Q| \le 10$ and x one symbol of the table, if it is closer than 0.001,
and a note under the legend says how each decimal was read:

```bash
crystod-group --decompose --pg 72 --characters 2 1.24698 -0.44504 -1.80194 0
```

```
...
* Reducible representation *
1E: 2
2C7: c1
2C7^2: c2
2C7^3: c3
7C2': 0
c1 = 2cos(2pi/7) = 1.24698, c2 = 2cos(4pi/7) = -0.44504, c3 = 2cos(6pi/7) = -1.80194
(decimals read as the nearest P + Q x (x one of c1, c2, c3), difference below 0.001): 1.24698 -> c1,
  -0.44504 -> c2, -1.80194 -> c3

* Result *
1(E1)
```

(`...` stands for the block `* Point group *`.) A value such as c1/2
(0.62349) is not of that form and must be typed exactly. A fraction directly
followed by a symbol, such as `1/2c1`, could be (1/2) c1 or 1/(2 c1) and is
refused as ambiguous, as `1/2tau` and `1/2sqrt(2)` are for the older groups
(dropdown "Errors"); write `c1/2` or `1/2*c1`. The table of 152
mixes `tau` and the symbols ck; the characters of E1 + E3 are typed with
both:

```bash
crystod-group --decompose --pg 152 --characters 4 c1+tau-1 c2-tau -1 tau-1+c4 1 -1 c7-tau 0
```

```
...
* Reducible representation *
1E: 4
2C15: tau+c1-1
2C15^2: c2-tau
2C5: -1
2C15^4: tau+c4-1
2C3: 1
2C5^2: -1
2C15^7: c7-tau
15C2': 0
c1 = 2cos(2pi/15) = 1.82709, c2 = 2cos(4pi/15) = 1.33826, c4 = 2cos(8pi/15) = -0.20906,
c7 = 2cos(14pi/15) = -1.95630

* Result *
1(E1) + 1(E3)
```

The echo writes each value in the rule above (`tau+c1-1` for the typed
`c1+tau-1`). The multiplicities are computed exactly over the field of the
table, so a value that is not a character, a symbol the group does not have
(`tau` in 72) and a list of the wrong length get the error messages of the
older groups (dropdown "Errors").

### 02-37-B. Double groups (`--table --spinor`)

`--table --pg PG --spinor` prints the Character Table of section 02-27 and
then `* Double-group Character Table *` in the layout of the octagonal and
dodecagonal point groups, split by the width rule of section 02-27
(`proper classes:` and `improper classes:`, then blocks of columns; the
S-type groups `-16`, ..., `-362m` in blocks only):

```bash
crystod-group --table --pg 72 --spinor
```

```
...
* Double-group Character Table *
irrep               E(1)  -E(1)  C7(2)  -C7(2)  C7^2(2)  -C7^2(2)  C7^3(2)  -C7^3(2)  C2'(14)
 E1/2 [-GM6]           2     -2    -c3      c3       c1       -c1      -c2        c2        0
 E3/2 [-GM7]           2     -2    -c2      c2       c3       -c3      -c1        c1        0
 E5/2 [-GM8]           2     -2    -c1      c1       c2       -c2      -c3        c3        0
 E7/2 [-GM9/-GM10]     2     -2     -2       2        2        -2       -2         2        0
c1 = 2cos(2pi/7) = 1.24698, c2 = 2cos(4pi/7) = -0.44504, c3 = 2cos(6pi/7) = -1.80194
```

(`...` stands for the blocks `* Point group *` and `* Character Table *` of
`--table`.) The spin feels only the proper part $p(g) = \det(g)\, g$ of an
operation: the inversion acts on the spin as the identity, the convention of
every double-group table of CrystOD. An element of the double group is a
lift of $p(g)$ to SU(2), and the two lifts of a rotation by $\theta$ about z
are the rotations by $\theta$ and by $\theta + 2\pi$. The column X is the
lift with $-\pi < \theta \le \pi$ (the quaternion
$\cos\frac{\theta}{2} + \dots$ with a non-negative real part), and the
column -X is X followed by the rotation by $2\pi$, the element written
$\bar X$ in many books. A double-valued row $E_j$ (j = 1/2, 3/2, ...) is the
pair of spin states $j_z = \pm j$, and

$$
\chi_{E_j}(X) = e^{ij\theta} + e^{-ij\theta} = 2\cos j\theta, \qquad
\chi_{E_j}(-X) = 2\cos j(\theta + 2\pi) = -2\cos j\theta ,
$$

since $e^{2\pi i j} = -1$ for a half-integer j. For C7 of 72,
$\theta = 2\pi/7$: E1/2 has $2\cos(\pi/7) = -c_3$ and E7/2 has
$2\cos\pi = -2$, as printed. Where the proper part is a rotation by $\pi$,
-X is the inverse of X, and the table prints X and -X as one column of twice
the size (`C2'(14)` above, `C2(2)`, `sgh(2)`, `sgv(14)`, `sgd(16)` in other
groups). X and -X are conjugate (the rule of Opechowski) when the proper part
of an element of the group is a rotation by $\pi$ about an axis perpendicular
to that of X, as in D_n, C_nv and D_nd of even n and in D_nh. Otherwise
they are two classes,
printed as one column just as a complex-conjugate pair of rows is printed as
one row: C2 of C_n, S_2n and C_nh, sgh of C_nh, and C2', sgv and sgd of D_n,
C_nv and D_nd of odd n (`C2'(14)` of 72 holds the two classes C2' and -C2'
of 7 elements each; the one-dimensional members of E7/2 have $+i$ and $-i$
there). Every printed double-valued row is 0 in such a column:
$2\cos(j\pi) = 0$ about z, and a twofold axis in the plane exchanges
$j_z = j$ and $-j$. The one-dimensional row
$A_{n/2}$ of a cyclic group of odd n is the single state $j_z = n/2$, with
$\chi = \cos(n\theta/2)$, $(-1)^m$ on C_n^m (`A7/2` of `7`: -1, 1, -1 on
C7, C7^2, C7^3). In a group with the inversion, a u row has the opposite
sign on the improper operations.

For an improper operation without the inversion the angle is that of the
proper part. The rotoreflection $\sigma_h C(\varphi) = i\,C(\varphi + \pi)$
has the proper part $C(\varphi + \pi)$, so its column carries
$\theta = \varphi + \pi - 2\pi = \varphi - \pi$: E1/2 of -14m2 has on S7
($\varphi = 2\pi/7$) the value $2\cos(5\pi/14)$, `c5` of M = 28, and E1/2 of
-162m on S16 ($\varphi = \pi/8$) the value $2\cos(7\pi/16)$, `c7` of M = 32.
A mirror plane has as proper part the twofold rotation about its normal; so
in a group without the inversion the map $g \mapsto p(g)$ is one to one, and
its double-valued rows are those of a rotation group of the same order. This
gives the rows of the 69 groups:

| groups | proper parts | double-valued rows |
|---|---|---|
| C_n (`7`, `14`, ...) | C_n | n odd: $A_{n/2}$ and the pairs $E_{1/2}, \dots, E_{(n-2)/2}$ (`7`: A7/2, E1/2, E3/2, E5/2); n even: the pairs $E_{1/2}, \dots, E_{(n-1)/2}$ |
| D_n, C_nv (`72`, `7m`, `1422`, `14mm`, ...) | D_n | n odd: $E_{1/2}, \dots, E_{(n-2)/2}$ and the pair $E_{n/2}$ (`72`: E1/2, E3/2, E5/2, E7/2); n even: $E_{1/2}, \dots, E_{(n-1)/2}$ |
| S_2n of odd n (`-7`), C_nh of even n (`14/m`) | C_n x {E, i} | the rows of C_n with g and u (`-7`: A7/2g, E1/2g, ..., E5/2u) |
| D_nd of odd n (`-7m`), D_nh of even n (`14/mmm`) | D_n x {E, i} | the rows of D_n with g and u |
| C_nh of odd n (`-14`), S_2n of even n (`-28`, `-16`, `-20`, `-24`) | C_2n | the pairs $E_{1/2}, \dots, E_{(2n-1)/2}$ (`-14`: E1/2, ..., E13/2) |
| D_nh of odd n (`-14m2`), D_nd of even n (`-282m`, `-162m`, `-202m`, `-242m`) | D_2n | $E_{1/2}, \dots, E_{(2n-1)/2}$ (`-162m`: E1/2, ..., E15/2) |

The rows follow from the subgroup of the rotations about z: its spin states
$j_z = \pm 1/2, \pm 3/2, \dots$ are taken modulo N (N the order of the axis of
the proper parts, n or 2n), and a twofold axis in the plane joins $j_z$ and
$-j_z$ into a two-dimensional row. A state with $j_z \equiv -j_z$, i.e.
$j_z = N/2$ for odd N, gives the real row $A_{N/2}$ of C_N and the pair
$E_{N/2}$ of D_N (two one-dimensional irreps with complex characters on the
twofold axes, printed as one row with the two labels in Bethe notation, as
in the pentagonal point groups: `E5/2 [-GM7/-GM8]` of 52). In the cyclic
groups the states $\pm j$ are a complex-conjugate pair, printed as one row
with the character $2\cos j\theta$ and a pair label (`E1/2 [-GM9/-GM10]` of
`7`). The Bethe notation continues the numbers of the single-valued rows
with a leading minus sign (`-GM6` after `GM5` in 72), with + and - for the
parity in the groups with the inversion. For 72 the squared dimensions add
up to twice the order: $(1 + 1 + 4 + 4 + 4) + (4 + 4 + 4 + 1 + 1) = 28 =
2 \cdot 14$.

The same rule gives the products with the spin. A level of $j_z = \pm m$
times D(1/2) (character $2\cos(\theta/2)$) has the states $m \pm 1/2$:
E1 x D(1/2) = E1/2 + E3/2 in 72
(`crystod-group --product E1 E1/2 --pg 72`), and
E1/2 x E1/2 = A1 + A2 + E1 (`--product E1/2 E1/2 --pg 72`, the last
paragraph of section 02-31). A J multiplet gives the states
$j_z = -J, \dots, J$ taken modulo N: `--ligand-field f3 --pg 72` (J = 9/2,
$\pm 9/2 \equiv \mp 5/2$ modulo 7) gives
`1(E1/2) + 1(E3/2) + 2(E5/2) + 1(E7/2)`.

### 02-37-C. Selection rules and level splitting in D7h, D8d and D9h

In D9h (`-18m2`, C9H9-) the dipole operator is (x, y) in E1' and z in A2''.
A transition between an E1' and an E2' level is allowed when the product of
the two levels holds a component of the dipole:

```bash
crystod-group --product "E1'" "E2'" --pg -18m2
```

```
* Point group *
-18m2

* Direct product *
E1'*E2'

* Result *
 1(E1') + 1(E3')
```

E1' occurs, so the transition is allowed with the light polarized in the
plane of the ring; A1' to E2' is forbidden (E2' is not a component of the
dipole). In D7h, the tropylium cation, the same rule $E_a \otimes E_b =
E_{a+b} \oplus E_{|a-b|}$ (indices modulo 7) holds with the primes
multiplied: $E_1' \otimes E_2'' = E_1'' \oplus E_3''$, the pseudo-Jahn-Teller
coupling modes of an E1' and an E2'' level
(`crystod-group --jahn-teller "E1'" "E2''" --pg -14m2`).

In the S-type groups the index of a row counts the powers of S = sgh C_2n
(section 02-27), so a function can be in a row of a high index. In D8d
(`-162m`), the point group of a sandwich of two staggered eight-membered
rings, the d shell splits into three levels:

```bash
crystod-group --ligand-field d --pg -162m
```

```
* Point group *
-162m

* Orbital *
d

* Reducible representation of the d orbital in the -162m field *
1E: 5
2S16: 1+sqrt(2)-c1
2C8: 1+sqrt(2)
2S16^3: 1-sqrt(2)-c3
2C4: -1
2S16^5: 1+c3-sqrt(2)
2C8^3: 1-sqrt(2)
2S16^7: 1+sqrt(2)+c1
1C2: 1
8C2': 1
8sgd: 1
c1 = 2cos(pi/8) = 1.84776, c3 = 2cos(3pi/8) = 0.76537

* Result *
1(A1) + 1(E2) + 1(E7)

```

$z^2$ is A1, ($x^2 - y^2$, $xy$) is E2 and ($xz$, $yz$) is E7: under S16,
the rotation by $\pi/8$ followed by $z \to -z$, the pair ($xz$, $yz$) has the
character $-2\cos(\pi/8) = 2\cos(7\pi/8)$, the value of E7 on S16 (the row
Ek has $2\cos(\pi k m / 8)$ on S16^m), while (x, y) is E1 and z is B2. A J
multiplet of a rare-earth ion in D8d, J = 7/2, splits into the four Kramers
doublets E1/2, E3/2, E5/2, E7/2 and has one crystal-field parameter of each
rank 2, 4 and 6 (q = 0; a q of $Y_{kq}$ that S16 leaves invariant is a
multiple of 16), as `crystod-group --ligand-field J=7/2 --pg -162m` prints
(example README).

:::{dropdown} Errors
Every point-group mode serves these groups: `--correlate` and `--coset`
(section 02-38), `--tensor` and `--multiplet` (section 02-39), `--basis` and
`--generate-basis` (section 02-40).
`--decompose` gives the messages of the older groups on stderr, with exit
status 1, for a list that is not a character (the multiplicities of the
reduction formula and the nearest integer combination), for a list of the
wrong length, for a symbol the group does not have, for an unreadable value
and for a decimal that is not close to $P + Q x$:

```bash
crystod-group --decompose --pg 72 --characters 2 c1 c2 c3 1 2>&1 >/dev/null
```

```
ERROR: the characters 2 c1 c2 c3 1 are not those of a representation of 72 (classes 1E, 2C7, 2C7^2,
  2C7^3, 7C2'):
the reduction formula gives non-integer multiplicities A1 1/2, A2 -1/2; the nearest integer
  combination 1(E1) has the characters 2 c1 c2 c3 0, not 2 c1 c2 c3 1.
Check the values and their class order (crystod-group --table --pg 72).
```

```bash
crystod-group --decompose --pg 72 --characters 2 tau c2 c3 0 2>&1 >/dev/null
```

```
ERROR: tau is not a value of the point group 72 (its characters are sums over c1, c2, c3)
```

```bash
crystod-group --decompose --pg 72 --characters 2 x1 c2 c3 0 2>&1 >/dev/null
```

```
ERROR: cannot read the character 'x1' (exact forms over the symbols of the Character Table of 72: 3,
  -1, 1/2, c1, c2, c3, 1+c1, c1-1, 2c1, c1/2; or a decimal such as 1.24698)
```

A fraction directly followed by a symbol is refused as ambiguous with the
spelling of (a/b) x; for tau, sqrt(2) and sqrt(3) the message also spells
a/(b x), in the words of the older groups. In a longer character the message
names the term and spells the term alone:

```bash
crystod-group --decompose --pg 72 --characters 2 1/2c1 c2 c3 0 2>&1 >/dev/null
```

```
ERROR: the character '1/2c1' is ambiguous: write c1/2 for (1/2) c1; the reciprocal 1/(2 c1) is not
  read
```

```bash
crystod-group --decompose --pg 152 --characters 4 1-1/2tau c2-tau -1 tau-1+c4 1 -1 c7-tau 0 2>&1 >/dev/null
```

```
ERROR: the term '-1/2tau' of the character '1-1/2tau' is ambiguous: write -tau/2 for -(1/2) tau, or
  -tau/2+1/2 for -1/(2 tau)
```

The blocks `* Point group *` and `* Reducible representation *` (the values
read so far, with the legend of the symbols ck when every value was read) go
to stdout, as for the older groups.
:::

:::{dropdown} From Python (`crystod.group`)
The functions of these modes take the 69 symbols and their aliases with the
return shapes of the octagonal and dodecagonal point groups:
`decompose` and `decompose_representation` (characters as texts such as
`"1+c1"`, as ints and Fractions, or as floats, which are read within
$10^{-6}$), `direct_product_character`, `symmetric_square`,
`antisymmetric_square`, `jahn_teller_modes`, `get_orbital_characters`,
`multiplet_levels`, `crystal_field_parameter_count`, `crystal_field_terms`,
`double_group_table`, `double_group_table_text`, `double_group_product` and
`spinor_direct_product`. The functions of `--correlate` and `--coset`
(section 02-38), of `--tensor` and `--multiplet` (section 02-39) and of
`--basis` and `--generate-basis` (section 02-40) serve them as well; every
other function of `crystod.group` raises `ValueError` naming itself. The
engine is the module `crystod.axial_modes` (standard library only).

```python
>>> from crystod import group
>>> ct = group.get_character_table("D7")
>>> group.decompose(["2", "c1", "c2", "c3", "0"], ct)
{'A1': 0, 'A2': 0, 'E1': 1, 'E2': 0, 'E3': 0}
>>> group.decompose([3, "1+c1", "1+c2", "1+c3", -1], ct)
{'A1': 0, 'A2': 1, 'E1': 1, 'E2': 0, 'E3': 0}
>>> group.symmetric_square(ct, "72", "E1")
{'A1': 1, 'A2': 0, 'E1': 0, 'E2': 1, 'E3': 0}
>>> group.jahn_teller_modes("72", "E1").active
{'E2': 1}
>>> group.double_group_product("-14m2", "E2'")
{'E3/2': 1, 'E5/2': 1}
>>> group.multiplet_levels("-162m", "7/2")
{'E1/2': 1, 'E3/2': 1, 'E5/2': 1, 'E7/2': 1}
>>> group.double_group_table("72")["classes"]
[('E', 1), ('-E', 1), ('C7', 2), ('-C7', 2), ('C7^2', 2), ('-C7^2', 2), ('C7^3', 2), ('-C7^3', 2), ("C2'", 14)]
>>> group.double_group_table("72")["characters"]["E1/2"]
('2', '-2', '-c3', 'c3', 'c1', '-c1', '-c2', 'c2', '0')
>>> try:
...     group.decompose(["2", "tau", "c2", "c3", "0"], ct)
... except ValueError as error:
...     print(f"ValueError: {error}")
...
ValueError: tau is not a value of the point group 72 (its characters are sums over c1, c2, c3)
>>> try:
...     group.icosahedral_table_text("72")
... except ValueError as error:
...     print(f"ValueError: {error}")
...
ValueError: icosahedral_table_text is not yet supported for the point group 72.
```
:::

:::{dropdown} Validation
Testsuite section 02-37 checks:

- 16 whole outputs byte for byte (72: the product with both squares,
  E1 x E2, E3 x E3, `--jahn-teller`, `--decompose` with c1 and with 1+c1,
  `--table --spinor`, E1 x E1/2; -14m2: d, f `--spinor`; -14 and -162m
  `--table --spinor`; 9m J=5/2, -9m J=4u, 152 `--decompose` with tau and ck,
  1822 pseudo-Jahn-Teller), all lines ASCII and within 100 columns;
- the values of this section for 72 and -14m2 through the API and the
  command line;
- the 69 groups through the API: every product of two rows with its
  dimension, the symmetric plus the antisymmetric square equal to the
  product, the shells D^l for l = 0 to 6 with non-negative multiplicities and
  the dimension 2l + 1 and every character equal to a formula of its own on
  every matrix of the class, the characters of l = 0 to 3 written as
  `crystod-mol` writes them, and the 69 double groups with orthonormal rows
  and the squared dimensions adding up to twice the order with the
  single-valued rows;
- the spellings of `--decompose` (each of `c1`, `2c1`, `1+c1`, `c1-1`,
  `3+3c1`, `-c1`, `c1/2` in its equivalent forms, `sqrt2` in -16, tau with ck
  in 152, tau refused in 72) and the messages of the older groups;
- `--generate-basis` and `--basis`, refused here until section 02-40: 10
  runs that now print the blocks of the mode, and the API.

The statements of 02-37-B were also checked separately when this section
was written: the printed double-valued rows of all 69 groups against the
table above, and their 19688 values against $2\cos j\theta$ with $\theta$ read
from the column names (no difference above $10^{-4}$, the precision of the
legend); the products, shells and decompositions of this section with
group elements built from 3 x 3 matrices and their SU(2) lifts. No printed
table of these double groups was consulted.
:::

## 02-38. Correlations and cosets of the axial point groups with a principal axis of order 7 to 18 (`--correlate`, `--coset`)

*Example directory: `example/02-38_general_axial_correlations` (testsuite section 02-38; not in the pip package)*

`--correlate --pg G --subgroup H [--spinor]` and `--coset --pg G --subgroup H`
take as G the 69 axial point groups of section 02-27: C_n, S_2n, C_nh, D_n,
C_nv, D_nd and D_nh of n = 7, 9, 11, 13, 14, 15, 16, 17 and 18 (`7`, `-7`,
`-14`, `72`, `7m`, `-7m`, `-14m2`, ..., `18/mmm`) and `-16`, `-162m`, `-20`,
`-202m`, `-24`, `-242m` (S16, D8d, S20, D10d, S24, D12d), with their
Schoenflies aliases (`--pg D7h`). H is any subgroup type of G: one of the 69
groups (`-14m2` > `7m`, `14/mmm` > `-14m2`, `18/mmm` > `9m`), a pentagonal,
decagonal, octagonal or dodecagonal point group (`15` > `5`, `16/mmm` >
`8/mmm`, `-242m` > `-82m`) or a crystallographic point group (`14/mmm` >
`mmm`, `18/mmm` > `6/mmm`, `-9m` > `3m`), 614 pairs (G, H) with 695
orientations in all. Whether H is a subgroup of G is decided by the elements
of G with exact arithmetic, not by the symbols, and the subgroups are found
from these elements, not read from a stored list. The output has the blocks
and the layout of the octagonal and dodecagonal point groups (section 02-35):
one column for every inequivalent orientation of H, with `--spinor` also the
double-valued rows, and with `--coset` the cosets of the first orientation.
There is no new option. Uses:

- **Molecules and rings in a lowered symmetry.** The levels of a molecule of
  D7h (the tropylium cation C7H7+), D8d (a sandwich of two staggered
  eight-membered rings) or D9h (C9H9-) split when a distortion, a substituent
  or a site lowers the symmetry: `--subgroup 7m`, `mm2` or `m` gives the
  irreps of the lower group
  ([02-38-B](#02-38-b-why-the-rows-split-the-restriction-of-2cos2-pi-k-m--n)).
- **Hand checks of `crystod-mol`**, which classifies the orbitals of these
  molecules with the same tables
  ([07-07](crystod-mol.md#07-07-molecules-and-clusters-with-a-7--to-18-fold-axis)).
- **Approximants.** For a structure with such an axis, `--subgroup 6/mmm` of
  `18/mmm` or `--subgroup 4/mmm` of `16/mmm` tells which irrep becomes which
  irrep of a hexagonal or tetragonal approximant.

```{seealso}
**Theory:** [Axial point groups with a principal axis of order 7 to 18](theory-representations.md#axial-point-groups-with-a-principal-axis-of-order-7-to-18):
the seven groups of an n-fold axis, the setting, the class names and the
characters 2 cos(2 pi k m / n), whose restriction is derived in
[02-38-B](#02-38-b-why-the-rows-split-the-restriction-of-2cos2-pi-k-m--n).
```

| Input | Command | Output |
|---|---|---|
| an axial point group G with a principal axis of order 7 to 18 and a subgroup type H | `crystod-group --correlate --point-group -14m2 --subgroup 7m` | terminal: `* Point group *`, `* Subgroup *` (one line per orientation), `* Correlation table *` (one column per orientation) and the note |
| the same with the double groups | `crystod-group --correlate --point-group 18/mmm --subgroup 6/mmm --spinor` | terminal: also `* Double-group correlation table *` before the note ([02-38-C](#02-38-c-double-valued-rows---spinor)) |
| G and a subgroup type H | `crystod-group --coset --point-group 18/mmm --subgroup 6/mmm` | terminal: `* Groups *` and the cosets g H of the first orientation ([02-38-D](#02-38-d-cosets---coset)) |

```bash
crystod-group --correlate --pg -14m2 --subgroup 7m
```

```
* Point group *
-14m2 (order 28)

* Subgroup *
7m (order 14, index 2): 1 inequivalent orientation
  7m (7 || z): 1 conjugate subgroup

* Correlation table *
irrep  7m (7 || z)
A1'    A1
A2'    A2
E1'    E1
E2'    E2
E3'    E3
A1''   A2
A2''   A1
E1''   E1
E2''   E2
E3''   E3

note: x, y, z are the Cartesian axes of the table of -14m2 (the sevenfold axis
      along z); 2_d is the twofold rotation about d, m_d the mirror normal to
      d; the symbols of H are those of the table of 7m (crystod-group --table
      --pg 7m).
```

How to read the output:

- **`* Subgroup *`** gives the order and the index of H, the number of its
  inequivalent orientations in G and one line per orientation: its label
  ([02-38-A](#02-38-a-orientation-labels)), the number of conjugate
  subgroups and, after `;`, which elements of G are in the classes of H
  that hold its twofold axes off its principal axis (else its mirrors that
  contain that axis); the rows B1, B2 (and B3) of H follow these classes.
  The list is printed for every crystallographic H that has such classes
  (222, mm2, mmm, 32, 3m, -3m, 422, 4mm, -42m, 4/mmm, 622, 6mm, -6m2,
  6/mmm: `mm2 (2 || x): 7 conjugate subgroups; sgvxz = m_z; sgvyz = m_y`),
  and for an axial H (one of the 95 groups) only when its two classes of
  in-plane axes (or mirrors) are not the classes of G with the same names
  (`--pg -282m --subgroup 1422`: `C2' = 2_x, 2_(180/7), ...; C2'' = 2_y,
  ...`). It is not printed when the table of an axial H, in the axes of G,
  names these classes as the table of G does (`--pg 14/mmm --subgroup
  1422`: the C2' axes of 1422 are the C2' axes of 14/mmm), nor for an H
  without such classes (1, -1, 2, m, 2/m, the cyclic groups). A line longer
  than 100 columns continues with four blanks.
- **Columns.** One per orientation: first the orientations made only of
  elements about z, then those with the C2' axes or the planes sgv of G,
  then those with the C2'' axes or the planes sgd.
- **Rows.** The rows of `--table --pg G`, each restricted to H and
  decomposed into the rows of H: for one of the 95 axial groups of sections
  02-23, 02-25, 02-26 and 02-27 the rows of `--table --pg H` (the note names
  that table), for a crystallographic H those
  of phonopy's table of H. A complex-conjugate pair of C_n, S_2n and C_nh is
  one row, as in their tables (`--pg 15 --subgroup 5`: `E5 -> 2 A`).
- **Note.** The axes are those of the table of G; the sentence on `(a)`
  appears exactly when an azimuth is printed, in the label of an orientation
  or in a list of classes under `* Subgroup *`, with the clause on fractions
  when one of these azimuths is not a finite decimal.

Here 7m holds the rotations about z of -14m2 and its seven planes sgv: the E
rows keep their index, and A1'' and A2'' exchange the indices 1 and 2
(02-38-B). A run takes about 0.2 to 0.7 s on an Apple M3 Ultra.

### 02-38-A. Orientation labels

The setting is that of the tables (section 02-27): the n-fold axis along z,
the twofold axes C2' in the xy plane, one of them along x, for even n the
axes C2'' halfway between them, and sgh the xy plane. The planes sgv contain
a C2' axis and the planes sgd a C2'' axis (even n) or bisect two C2' axes
(D_nd of odd n). A direction in the plane is written `x`, `y`, `[110]` or
`[1-10]` at the azimuths 0, 90, 45 and 135 deg and at any other azimuth a as
`(a)`, in degrees from x towards y: a finite decimal as such (`(10)`,
`(11.25)`) and any other angle as the reduced fraction p/q (`(90/7)` =
12.857... deg); `2_d` is the twofold rotation about d and `m_d` the mirror
normal to d. The in-plane elements of the groups (k = 0, 1, 2, ...;
azimuths of the axes and of the normals of the mirrors, in degrees; a group
holds only the classes of its type):

| G | C2' | C2'' | sgv | sgd |
|---|---|---|---|---|
| D_n, C_nv, D_nh of odd n (`72`, `7m`, `-14m2`) | $180k/n$ (`2_x`) | | $180(k + \frac12)/n$ (`m_y`, `m_(30)` in 9m > 3m) | |
| D_nd of odd n (`-7m`) | $180k/n$ (`2_x`) | | | $180k/n$ (`m_x`) |
| n22, nmm, n/mmm of n = 14, 18 | $360k/n$ (`2_x`) | $180(2k + 1)/n$ (`2_y`, `2_(30)` in 18/mmm > 6/mmm) | as C2'' (`m_y`) | as C2' (`m_x`) |
| n22, nmm, n/mmm of n = 16 | $360k/n$ (`2_x`, `2_y`, `2_[110]`) | $180(2k + 1)/n$ (`2_(11.25)`) | as C2' (`m_x`, `m_y`) | as C2'' (`m_(11.25)`) |
| D_nd of even n (`-162m`, ..., `-362m`) | $180k/n$ (one class of n axes) | | | $180(k + \frac12)/n$ (`m_(11.25)` in -162m) |

For odd n the twofold axes and the mirrors of D_nh are all of one class each,
n axes 180/n deg apart; for even n the C2' and C2'' axes alternate at 180/n
deg. The plane normal to a C2' axis contains the direction at 90 deg from it,
which is a C2' axis again when n is a multiple of 4 and a C2'' axis
otherwise: so sgv = i C2' and sgd = i C2'' in 16/mmm, as in 8/mmm and
12/mmm, but sgv = i C2'' and sgd = i C2' in 14/mmm and 18/mmm, as in 10/mmm.
Labels as in section 02-35: an orientation is named by the axis of H when
that tells the orientations apart (`7m (7 || z)`, `2/m (2 || y)`,
`mm2 (2 || x)`, `m (m_z)`), and otherwise by the axis and one element of H in
the plane (`8/mmm (8 || z, 2_(11.25))`, `-14m2 (-14 || z, 2_y)`); the axis of
a group with a rotoinversion axis is written `-14 || z`, `-8 || z`. Of the
conjugate subgroups of an orientation the label and the class lists show the
one with an element along x when there is one, else the one with an element
along y, else the one whose element has the smallest azimuth, as for the
older groups: the class C2'' of 14/mmm and 18/mmm holds y (90 deg is an odd
multiple of 180/n deg), hence `2/m (2 || y)` in 14/mmm as in 10/mmm, and
the single class of mirrors of 7m holds m_y, hence `m (m_y)` as in 5m. An H
typed by its Schoenflies symbol keeps that name in the labels (`--pg 18/mmm
--subgroup D9h`: `D9h (-18 || z, 2_x)`). `--isotropy` (section 02-29) names
a subgroup by its type only, so its output and these labels cannot
disagree. Three orientations of 2/m in 14/mmm, the third along y:

```bash
crystod-group --correlate --pg 14/mmm --subgroup 2/m
```

```
* Point group *
14/mmm (order 56)

* Subgroup *
2/m (order 4, index 14): 3 inequivalent orientations
  2/m (2 || z): 1 conjugate subgroup
  2/m (2 || x): 7 conjugate subgroups
  2/m (2 || y): 7 conjugate subgroups

* Correlation table *
irrep  2/m (2 || z)  2/m (2 || x)  2/m (2 || y)
A1g    Ag            Ag            Ag
A2g    Ag            Bg            Bg
B1g    Bg            Ag            Bg
B2g    Bg            Bg            Ag
E1g    2 Bg          Ag + Bg       Ag + Bg
E2g    2 Ag          Ag + Bg       Ag + Bg
E3g    2 Bg          Ag + Bg       Ag + Bg
E4g    2 Ag          Ag + Bg       Ag + Bg
E5g    2 Bg          Ag + Bg       Ag + Bg
E6g    2 Ag          Ag + Bg       Ag + Bg
A1u    Au            Au            Au
A2u    Au            Bu            Bu
B1u    Bu            Au            Bu
B2u    Bu            Bu            Au
E1u    2 Bu          Au + Bu       Au + Bu
E2u    2 Au          Au + Bu       Au + Bu
E3u    2 Bu          Au + Bu       Au + Bu
E4u    2 Au          Au + Bu       Au + Bu
E5u    2 Bu          Au + Bu       Au + Bu
E6u    2 Au          Au + Bu       Au + Bu

note: x, y, z are the Cartesian axes of the table of 14/mmm (the fourteenfold
      axis along z); 2_d is the twofold rotation about d, m_d the mirror
      normal to d; the symbols of H are those of phonopy's table of H.
```

`2/m (2 || x)` holds one of the seven C2' axes and `2/m (2 || y)` one of
the seven C2'' axes; B1g is +1 on C2' and -1 on C2'', hence Ag in the first
column and Bg in the second. The only fractional azimuth in the labels of the
695 orientations is 45/7 deg (`m (m_(45/7))` of -282m); the other azimuths of
the labels are 5, 5.625, 7.5, 9, 11.25 and 101.25 deg. The lists of classes
hold more fractions (`2_(90/7)` in `--pg -282m --subgroup 1422`).

As in section 02-35, the output of a crystallographic G in a chain may name
the other plane sgvxz of mm2, so that B1 and B2 come out exchanged between
an output of these groups and the output of the crystallographic K:
`--pg 16/mmm --subgroup mm2` gives A2g -> B1 in the column `mm2 (2 || x)`
(`sgvxz = m_z; sgvyz = m_y`), while the chain 16/mmm > 4/mmm (4 || z, 2_x)
(A2g -> A2g) > mm2 (2 || [110]) gives B2, since `--pg 4/mmm --subgroup mm2`
names `sgvxz = m_[1-10]; sgvyz = m_z` for that conjugate column; in the same
way `--pg 18/mmm --subgroup mm2` gives B1g -> B2 in `mm2 (2 || z)`
(`sgvxz = m_y; sgvyz = m_x`), and the chain 18/mmm > 6/mmm (6 || z) (B1g ->
B1g) > mm2 (2 || [001]) gives B1 (`sgvxz = m_[010]; sgvyz = m_[210]`). Each
output names its classes under `* Subgroup *`; read B1 and B2 by those
statements.

**How many orientations.** Let an orientation of H have n' rotations about z
(the group C_n', the identity counted, n' >= 1) and either n' twofold axes in
the plane or, without such axes, n' mirrors that contain z, 180/n' deg apart,
and let G be n22, nmm or n/mmm (n = 14, 16, 18) or n2, nm or -(2n)m2 (n odd),
whose n axes (or mirrors) in the plane are 180/n deg apart. The elements of H
in the plane are those of G at the azimuths $180(j + d\,l)/n$, $l = 0, \dots, n' - 1$, for one j modulo
$d = n/n'$. A rotation C_n of G turns them by 360/n deg and so changes j by
2, and a twofold axis or a mirror of G in the plane changes j into -j. For
odd d every j is reached: one orientation with d conjugate subgroups. For
even d the parity of j stays: two orientations with d/2 conjugates each,
which differ by the class of G (C2' or C2'', sgv or sgd) that holds the
in-plane elements of H. So 18/mmm > 6/mmm (d = 3) has one
orientation with three conjugates, 16/mmm > 8/mmm (d = 2) and 14/mmm >
-14m2 (d = 2) have two with one conjugate each, 16/mmm > 4/mmm (d = 4) and
18/mmm > -3m (n' = 3, d = 6) two with two and three conjugates each, and a G
of odd n (odd d) has one orientation of such an H. The program finds the
conjugacy classes from the elements; over the 27 groups G named here and every
H other than G, the orientations of this kind are 186 columns of 129 pairs
(with n' = 1 also the orientations of 2, 2/m and mm2 whose twofold axis lies
in the plane and of m whose mirror contains z), and for every one of them the number of such columns of the pair
and the number of conjugate subgroups are those of this rule.

### 02-38-B. Why the rows split: the restriction of 2cos(2 pi k m / n)

The two-dimensional rows E_k of an n-fold group have on the rotation C_n^m
about z the characters (section 02-27)

$$
\chi_{E_k}(C_n^m) = 2\cos\frac{2\pi k m}{n} .
$$

A subgroup H whose principal axis has the order n' = n / d contains
C_{n'} = C_n^d, so

$$
\chi_{E_k}(C_{n'}^m) = 2\cos\frac{2\pi k d m}{n} = 2\cos\frac{2\pi k m}{n'}
= 2\cos\frac{2\pi k' m}{n'}, \qquad k' \equiv \pm k \pmod{n'}, \quad
0 \le k' \le \frac{n'}{2} .
$$

For 0 < k' < n'/2 this is the row E_{k'} of H. For k' = n'/2 it is
$2(-1)^m$ and for k' = 0 it is 2, the characters of two one-dimensional rows;
since every E_k is 0 on the twofold axes and the mirrors in the plane, these
are B1 + B2 and A1 + A2 when H has such elements, and 2 B and 2 A when it has
none (`--pg 15 --subgroup 5`: `E5 -> 2 A`). The parity g / u is kept when
both groups hold i; the primes ' / '' of D_nh of odd n are kept when both
hold sgh.

**D7h to C7v** (d = 1). 7m holds every rotation about z of -14m2, so
$E_k'$ and $E_k''$ both give $E_k$. Its mirrors are the seven planes sgv
$= \sigma_h C_2'$ of -14m2, so a row R of -14m2 has on them
$\chi_R(\sigma_v) = \chi_R(\sigma_h C_2')$, which is $\chi(C_2')$ for a
primed and $-\chi(C_2')$ for a double-primed one-dimensional row:

$$
\chi_{A_1''}(\sigma_v) = -\chi_{A_1''}(C_2') = -1 \;\Rightarrow\; A_1'' \to A_2 ,
\qquad
\chi_{A_2''}(\sigma_v) = -\chi_{A_2''}(C_2') = +1 \;\Rightarrow\; A_2'' \to A_1 ,
$$

while A1' and A2' keep their index (the binding values of the stage:
A1' -> A1, A2' -> A2, E_k' -> E_k, A1'' -> A2, A2'' -> A1, E_k'' -> E_k).

**18/mmm to 6/mmm** (d = 3, n' = 6). C6 = C18^3, and

$$
\chi_{E_k}(C_6^m) = 2\cos\frac{2\pi \cdot 3 k m}{18} = 2\cos\frac{2\pi k m}{6} :
$$

| k | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| k' | 1 | 2 | 3 = n'/2 | 2 | 1 | 0 | 1 | 2 |
| E_k g of 18/mmm | E1g | E2g | B1g + B2g | E2g | E1g | A1g + A2g | E1g | E2g |

and the same for u. As a check of E3g: on C6^m it has $2\cos(\pi m) =
2(-1)^m$, on the in-plane axes 0; B1g + B2g of 6/mmm has $(-1)^m + (-1)^m$ on
C6^m, $1 + (-1) = 0$ on C2' and $-1 + 1 = 0$ on C2''. The two characters agree
on every rotation, and both rows are g, so $E_{3g} \to B_{1g} \oplus
B_{2g}$. The one-dimensional rows follow from $\chi_{B_1}(C_n^m) = (-1)^m$,
+1 on C2' and -1 on C2'': on C6 = C18^3 B1g is -1, so it goes to a B row,
and the C2' axes of 6/mmm (0, 60 and 120 deg) are C2' axes of 18/mmm
(multiples of 20 deg) and its C2'' axes (30, 90 and 150 deg) C2'' axes
(10 + 20 k deg), so B1g -> B1g and B2g -> B2g:

```bash
crystod-group --correlate --pg 18/mmm --subgroup 6/mmm
```

```
* Point group *
18/mmm (order 72)

* Subgroup *
6/mmm (order 24, index 3): 1 inequivalent orientation
  6/mmm (6 || z): 3 conjugate subgroups; C2' = 2_x, 2_(60), 2_(120); C2'' = 2_y, 2_(30), 2_(150)

* Correlation table *
irrep  6/mmm (6 || z)
A1g    A1g
A2g    A2g
B1g    B1g
B2g    B2g
E1g    E1g
E2g    E2g
E3g    B1g + B2g
E4g    E2g
E5g    E1g
E6g    A1g + A2g
E7g    E1g
E8g    E2g
A1u    A1u
A2u    A2u
B1u    B1u
B2u    B2u
E1u    E1u
E2u    E2u
E3u    B1u + B2u
E4u    E2u
E5u    E1u
E6u    A1u + A2u
E7u    E1u
E8u    E2u

note: x, y, z are the Cartesian axes of the table of 18/mmm (the eighteenfold
      axis along z); (a) is the direction in the xy plane at the azimuth a deg
      from x towards y; 2_d is the twofold rotation about d, m_d the mirror
      normal to d; the symbols of H are those of phonopy's table of H with its
      classes as listed under * Subgroup * (B1/B2/B3 follow them).
```

**Two orientations: 16/mmm to 8/mmm** (d = 2). With C8 = C16^2 the rows E1
to E7 fold modulo 8 (E4 -> B1 + B2, E5 -> E3, E6 -> E2, E7 -> E1), and B1g,
$(-1)^{2m} = +1$ on C8^m, goes to an A row. The eight twofold axes of 8/mmm
are 22.5 deg apart, so they are all C2' axes of 16/mmm (at 22.5 k deg; the
column `2_x`) or all C2'' axes (at 11.25 + 22.5 k deg; the column
`2_(11.25)`): B1g, +1 on C2' and -1 on C2'', gives A1g in the first column
and A2g in the second, and B2g the reverse. `* Subgroup *` lists which axes
of 16/mmm the classes C2' and C2'' of 8/mmm are:

```bash
crystod-group --correlate --pg 16/mmm --subgroup 8/mmm
```

```
* Point group *
16/mmm (order 64)

* Subgroup *
8/mmm (order 32, index 2): 2 inequivalent orientations
  8/mmm (8 || z, 2_x): 1 conjugate subgroup; C2' = 2_x, 2_y, 2_[110], 2_[1-10];
    C2'' = 2_(22.5), 2_(67.5), 2_(112.5), 2_(157.5)
  8/mmm (8 || z, 2_(11.25)): 1 conjugate subgroup;
    C2' = 2_(11.25), 2_(56.25), 2_(101.25), 2_(146.25);
    C2'' = 2_(33.75), 2_(78.75), 2_(123.75), 2_(168.75)

* Correlation table *
irrep  8/mmm (8 || z, 2_x)  8/mmm (8 || z, 2_(11.25))
A1g    A1g                  A1g
A2g    A2g                  A2g
B1g    A1g                  A2g
B2g    A2g                  A1g
E1g    E1g                  E1g
E2g    E2g                  E2g
E3g    E3g                  E3g
E4g    B1g + B2g            B1g + B2g
E5g    E3g                  E3g
E6g    E2g                  E2g
E7g    E1g                  E1g
A1u    A1u                  A1u
A2u    A2u                  A2u
B1u    A1u                  A2u
B2u    A2u                  A1u
E1u    E1u                  E1u
E2u    E2u                  E2u
E3u    E3u                  E3u
E4u    B1u + B2u            B1u + B2u
E5u    E3u                  E3u
E6u    E2u                  E2u
E7u    E1u                  E1u

note: x, y, z are the Cartesian axes of the table of 16/mmm (the sixteenfold
      axis along z); (a) is the direction in the xy plane at the azimuth a deg
      from x towards y; 2_d is the twofold rotation about d, m_d the mirror
      normal to d; the symbols of H are those of the table of 8/mmm
      (crystod-group --table --pg 8/mmm) with its classes as listed under
      * Subgroup * (B1/B2/B3 follow them).
```

The same holds for the S-type groups, whose rows are named by the powers of
S = sgh C_2n with $\chi_{E_k}(S^m) = 2\cos(\pi k m / n)$ (section 02-27):
in -242m (n = 12) to -82m, S8 = S24^3 gives
$2\cos(\pi k \cdot 3 m / 12) = 2\cos(\pi k m / 4)$, so k folds modulo 8:
E4 -> B1 + B2, E8 -> A1 + A2, E9 -> E1 (example README).

### 02-38-C. Double-valued rows (`--spinor`)

With `--spinor` the block `* Double-group correlation table *` comes before
the note (sections 02-33 and 02-35); the other blocks are those without
`--spinor`:

```bash
crystod-group --correlate --pg 18/mmm --subgroup 6/mmm --spinor
```

```
* Double-group correlation table *
irrep   6/mmm (6 || z)
E1/2g   E1/2g
E3/2g   E3/2g
E5/2g   E5/2g
E7/2g   E5/2g
E9/2g   E3/2g
E11/2g  E1/2g
E13/2g  E1/2g
E15/2g  E3/2g
E17/2g  E5/2g
E1/2u   E1/2u
E3/2u   E3/2u
E5/2u   E5/2u
E7/2u   E5/2u
E9/2u   E3/2u
E11/2u  E1/2u
E13/2u  E1/2u
E15/2u  E3/2u
E17/2u  E5/2u
```

The double-valued rows E_j (j = 1/2, 3/2, ..., (n-1)/2) have on the lift of
the rotation by $2\pi m / n$ the character $2\cos(2\pi j m / n)$ (section
02-37), so

$$
\chi_{E_j}(C_{n'}^m) = 2\cos\frac{2\pi j d m}{n} = 2\cos\frac{2\pi j m}{n'}
= 2\cos\frac{2\pi j' m}{n'}, \qquad j' \equiv \pm j \pmod{n'} ,
$$

and for 18/mmm to 6/mmm (n' = 6) j = 1/2, ..., 17/2 give j' = 1/2, 3/2,
5/2, 5/2, 3/2, 1/2, 1/2, 3/2, 5/2: E7/2g -> E5/2g, E11/2g -> E1/2g,
E13/2g -> E1/2g. No E_j has a nonzero character on the twofold axes or the
mirrors in the plane, so the double-valued columns of two orientations are
the same; a subgroup without a rotation about z, such as m (m_z) or mm2
(2 || x) of -14m2, gets E1/2 from every row (example README).

### 02-38-D. Cosets (`--coset`)

`--coset --pg G --subgroup H` takes every subgroup type of `--correlate`;
with several orientations H is the first column of `--correlate`, and
`* Groups *` says so (`--coset --pg 16/mmm --subgroup 8/mmm`: `H is 8/mmm
(8 || z, 2_x), the first of the 2 inequivalent orientations of
--correlate`). With one orientation:

```bash
crystod-group --coset --pg 18/mmm --subgroup 6/mmm
```

```
* Groups *
 G = 18/mmm (order 72)
 H = 6/mmm (order 24)

* Coset decomposition G = sum_i g_i H *
 index [G:H] = 3
 coset 1 (representative: E):
   { E, C6#1, C6#2, C3#1, C3#2, C2, C2'#1, C2'#4, C2'#7, C2''#2, C2''#5, C2''#8, i, S6#1, S6#2,
     S3#1, S3#2, sgh, sgv#1, sgv#4, sgv#7, sgd#2, sgd#5, sgd#8 }
 coset 2 (representative: C18#1):
   { C18#1, C9^2#1, C9#2, C18^7#1, C18^5#2, C9^4#2, C2''#1, C2''#4, C2''#7, C2'#3, C2'#6, C2'#9,
     S9^5#2, S9^7#1, S9#2, S18^7#1, S18^5#2, S18#1, sgd#1, sgd#4, sgd#7, sgv#3, sgv#6, sgv#9 }
 coset 3 (representative: C18#2):
   { C18#2, C9#1, C9^2#2, C18^5#1, C18^7#2, C9^4#1, C2''#9, C2''#3, C2''#6, C2'#2, C2'#5, C2'#8,
     S9^5#1, S9#1, S9^7#2, S18^5#1, S18^7#2, S18#2, sgd#9, sgd#3, sgd#6, sgv#2, sgv#5, sgv#8 }
```

The operations are named by their classes in the table of G and numbered
inside a class (`C2'#4`); the first coset is H itself, here the rotations
about z by multiples of 60 deg, the C2' axes 1, 4, 7 and the C2'' axes 2, 5,
8 of 18/mmm and their products with i, and every other coset is g H with g
its first operation. C18#1, the rotation by 20 deg about z, times the
twofold axis at the azimuth phi is the twofold axis at phi + 10 deg, so the
second coset holds C2'' axes where H holds C2' axes, and the reverse. The
index is |G| / |H| = 72 / 24 = 3.

:::{dropdown} Errors
A type that G does not contain gets the list of the subgroup types of G
(exit status 1); the same with `--spinor` and with `--coset`:

```bash
crystod-group --correlate --pg 72 --subgroup 3
```

```
ERROR: 3 is not a subgroup of 72 (its subgroup types: 1, 2, 7, 72).
```

One of the 69 groups as `--subgroup` of a point group outside them gets the
sentence that this point group prints for any other type it does not
contain, with its own list of subgroup types (exit status 1; for a
crystallographic point group in one line, `ERROR: 72 is not a subgroup of
m-3m (its subgroup types: 1, -1, 2, ..., m-3m).`):

```bash
crystod-group --correlate --pg 8/mmm --subgroup 72
```

```
ERROR: 72 is not a subgroup of 8/mmm (its subgroup types: 1, -1, 2, m, 2/m, 222, mm2, mmm, 4, -4,
  4/m, 422, 4mm, -42m, 4/mmm, 8, -8, 8/m, 822, 8mm, -82m, 8/mmm).
```

`--coset` with `--spinor` stops with the sentence of section 02-14 (exit
status 2), and an unknown symbol as `--subgroup` gets the message of an
unknown point group of `--table`. `--basis` and `--generate-basis`, which
refused the 69 groups when this section was written, serve them since
section 02-40 (`crystod-group --basis x --pg 72` gives `E1: [x, y]`).
:::

:::{dropdown} From Python (`crystod.group`)
The functions of `--correlate` and `--coset` take the 69 symbols and their
aliases with the return shapes of the octagonal and dodecagonal point groups
(section 02-35, dropdown "From Python"): `correlation_table` and
`format_correlation_table`, `double_correlation_table` and
`format_spinor_correlation_table` (the double-valued rows), and
`point_group_cosets` and `format_point_group_cosets`. A type that G does not
contain raises `ValueError` with the sentence of the command line, in one
line. `python -m crystod.correlation` and `python -m crystod.coset` print the
output of `crystod-group`. The engine is the module
`crystod.axial_correlations`, which `crystod.group` imports at the first call
of these functions with one of the 69 groups.

```python
>>> from crystod import group
>>> table = group.correlation_table("16/mmm", "8/mmm")
>>> [label for label, rotations in table.orientations], table.conjugates
(['8/mmm (8 || z, 2_x)', '8/mmm (8 || z, 2_(11.25))'], [1, 1])
>>> table.rows["E4g"]
[[('B1g', 1), ('B2g', 1)], [('B1g', 1), ('B2g', 1)]]
>>> group.correlation_table("-14m2", "7m").rows["A1''"]
[[('A2', 1)]]
>>> group.double_correlation_table("18/mmm", "6/mmm").rows["E7/2g"]
[[('E5/2g', 1)]]
>>> group.point_group_cosets("D18h", "6/mmm").index
3
>>> try:
...     group.correlation_table("72", "3")
... except ValueError as error:
...     print(f"ValueError: {error}")
...
ValueError: 3 is not a subgroup of 72 (its subgroup types: 1, 2, 7, 72).
>>> try:
...     group.correlation_table("8/mmm", "72")
... except ValueError as error:
...     print(f"ValueError: {error}")
...
ValueError: 72 is not a subgroup of 8/mmm (its subgroup types: 1, -1, 2, m, 2/m, 222, mm2, mmm, 4, -4, 4/m, 422, 4mm, -42m, 4/mmm, 8, -8, 8/m, 822, 8mm, -82m, 8/mmm).
>>> try:
...     group.icosahedral_table_text("72")
... except ValueError as error:
...     print(f"ValueError: {error}")
...
ValueError: icosahedral_table_text is not yet supported for the point group 72.
```
:::

:::{dropdown} Validation
Testsuite section 02-38 checks:

- 27 whole outputs byte for byte, exit status, stdout and stderr (-14m2 >
  7m; D7h > mm2 and 18/mmm > 6/mmm with `--spinor`; 16/mmm > 8/mmm and
  16mm > 8mm, two orientations with the classes of H listed; 14/mmm > 2/m
  (`2/m (2 || y)`, a C2'' axis) and -14m2 > m with `--spinor` (`m (m_y)`);
  -282m > 14mm, whose lists of classes hold the fractional azimuths
  `m_(135/7)`, ... and one of `m_[110]` / `m_[1-10]` in each list; -322m >
  1622, a long line of `* Subgroup *` continued after a comma; the S-type
  groups -162m > mm2 and -242m > -82m with `--spinor`; 18/mmm > D9h; -9m >
  3m; `--coset` 18/mmm / 6/mmm, 16/mmm / 8/mmm and -16 / 8; the errors of a
  type that is not a subgroup (72 > 3, `--coset` D7 > 9), of one of the 69
  groups as H of 8/mmm (`--correlate` and `--coset`), of m-3-5, 10/mmm and
  -122m (`--correlate`) and of Ih, -10m2 and 12/mmm (`--coset`), and
  `--basis x --pg 72`, a refusal until section 02-40 and now its blocks),
  all their lines ASCII and within 100 columns, and
  the 20 transcripts of the example README;
- the values of 02-38-B: -14m2 > 7m, -14m2 > mm2 (every E row two
  one-dimensional rows) and the E rows of 18/mmm > 6/mmm;
- every pair (G, H) of the 69 groups through the command line (614 pairs,
  695 orientations, 1842 runs of `--correlate`, `--correlate --spinor` and
  `--coset`): exit status 0, no stderr, ASCII, lines within 100 columns, the
  texts equal to those of the functions of `crystod.group`, one distinct
  header per conjugacy class, and the subgroup that a column shows holds an
  element along x when one of its conjugates does, else one along y when one
  does;
- every pair through the API: the restriction of the regular
  representation of G to every orientation (695 columns; 300 double-valued
  columns of an axial H), the restriction recomputed in floating point for
  an axial H (300 columns), 674 chains G > K > H with K > H from the engines
  of the crystallographic and the older axial groups (K and H with one
  orientation each), the types of the isotropy subgroups of `--isotropy`
  (1403 rows), and the cosets of the 614 pairs (a partition of G, every coset
  g H by the matrices);
- the API and its errors, the rule that cuts a correlation table wider than
  100 columns into blocks (on a synthetic grid; no pair of the 69 groups
  needs it), the 127 subgroup types told apart by their numbers of
  operations of each kind, the module entry points (9 runs), the parser
  errors, the message of an unknown H, and that `crystod.group` does not
  import the engine before a run of the two modes.

The statements of 02-38-A were also checked outside the test suite: the
azimuths of the table above for its 39 groups from the matrices of
`crystod.axial_tables`, the rule for the number of orientations on all 186
columns of the 129 pairs it covers, the numbers of pairs and orientations,
and the azimuths in the labels and the clause of the note on fractions on
the `--correlate` outputs (with and without `--spinor`) of all 614 pairs.
:::

## 02-39. Property tensors and multi-electron terms of the axial point groups with a principal axis of order 7 to 18 (`--tensor`, `--multiplet`)

*Example directory: `example/02-39_general_axial_tensors_multiplets` (testsuite section 02-39; not in the pip package)*

`--tensor KIND --pg PG` and `--multiplet CONFIG --pg PG [--orbital s|p|d|f]
[--visualize [-o FILE]]` take as `--pg` the 69 axial point groups of section
02-27: C_n, S_2n, C_nh, D_n, C_nv, D_nd and D_nh of n = 7, 9, 11, 13, 14, 15,
16, 17 and 18 (`7`, `-7`, `-14`, `72`, `7m`, `-7m`, `-14m2`, ..., `18/mmm`)
and `-16`, `-162m`, `-20`, `-202m`, `-24`, `-242m` (S16, D8d, S20, D10d, S24,
D12d), with their Schoenflies aliases (`--pg D7h`). `--tensor` takes every
KIND (dielectric, pyroelectric, piezoelectric, piezoelectric-e, elastic,
compliance, gyration, raman) and every Jahn symbol of rank at most 6, as for
the older axial groups (section 02-24); `--multiplet` takes one or several
shells, `--orbital` and `--visualize`. The output has the blocks and the
layout of the octagonal and dodecagonal point groups (section 02-26) in both
modes. There is no new option. Uses:

- **Property tensors of structures with such an axis**: the elastic,
  piezoelectric, optical and higher-rank tensors of a molecule, a cluster or
  a column structure of D7h, D8d or D9h, and of the approximants that keep
  the axis. Every form is that of a cylindrical limit group
  ([02-39-A](#02-39-a-why-every-form-is-that-of-a-cylindrical-limit-group)).
- **Terms of open-shell molecules** of these groups (planar rings of D7h
  and D9h, staggered sandwich complexes of D8d):
  the terms of a configuration of degenerate orbitals and, with `--orbital`,
  their Coulomb energies
  ([02-39-C](#02-39-c-terms-from-the-exterior-powers)).

The other modes serve them in sections 02-27, 02-29, 02-37, 02-38 and
02-40 (`--basis` and `--generate-basis`, the last two, which refused these
groups when this section was written).

```{seealso}
**Theory:** [Axial point groups with a principal axis of order 7 to 18](theory-representations.md#axial-point-groups-with-a-principal-axis-of-order-7-to-18):
the seven groups of an n-fold axis, the setting and the characters
2 cos(2 pi k m / n); the selection rule of the tensors and the terms of a
configuration are derived in
[02-39-A](#02-39-a-why-every-form-is-that-of-a-cylindrical-limit-group) and
[02-39-C](#02-39-c-terms-from-the-exterior-powers).
```

| Input | Command | Output |
|---|---|---|
| point group and a tensor KIND or Jahn symbol | `crystod-group --tensor elastic --point-group 72` | terminal: `* Point group *`, `* Tensor *`, `* Independent components *`, `* Matrix form *` and `* Relations *` ([02-39-B](#02-39-b-the-block--point-group-)) |
| point group and `raman` | `crystod-group --tensor raman --point-group -14m2` | terminal: `* Point group *`, `* Tensor *` and `* Raman tensors *`, one line per Raman-active irrep |
| point group and a configuration | `crystod-group --multiplet "E1^2" --point-group 72 --orbital d` | terminal: `* Ligand-field splitting of the d orbital *`, `* Configuration *`, `* Term Symbols *`, `* Multiplet Energies (...) *` and the ground term ([02-39-C](#02-39-c-terms-from-the-exterior-powers)) |
| the same with `--visualize` | `crystod-group --multiplet "E1''2" --point-group 7/m --orbital d --visualize` | also the term-state viewer (HTML) and `* Output files *` |

```bash
crystod-group --tensor elastic --pg 72
```

```
* Point group *
  72 (D7), order 14, axial, Laue class -7m, non-centrosymmetric, chiral
  source: point group 72
  axes: z along the principal axis (the setting of --table)
  7 || z
  2 || x, (cos 180/7, sin 180/7, 0), (cos 360/7, sin 360/7, 0), (cos 540/7, sin 540/7, 0),
       (cos 720/7, sin 720/7, 0), (cos 900/7, sin 900/7, 0), (cos 1080/7, sin 1080/7, 0)

* Tensor *
  kind: elastic stiffness c_ijkl, sigma_ij = c_ijkl e_kl
  Jahn symbol: [[V2]2] (polar, time-reversal even)
  rank: 4
  intrinsic symmetry: symmetric in (ij); symmetric in (kl); symmetric under the exchange of the index groups (ij), (kl)
  matrix notation: L = 1..6 for the index pairs 11, 22, 33, 23, 13, 12 (tensor components, no factors)

* Independent components *
  5: c11, c12, c13, c33, c44

* Matrix form *
c  1    2    3    4    5    6
1  c11  c12  c13  0    0    0
2  c12  c11  c13  0    0    0
3  c13  c13  c33  0    0    0
4  0    0    0    c44  0    0
5  0    0    0    0    c44  0
6  0    0    0    0    0    (c11-c12)/2

* Relations *
  c22 = c11
  c23 = c13
  c55 = c44
  c66 = (c11-c12)/2
  every other component is zero
```

How to read the output:

- **`* Point group *`** gives the symbol, the Schoenflies symbol, the order,
  the word `axial`, the Laue class and whether the group is
  centrosymmetric, polar or chiral, then the elements: the principal axis
  (`7 || z`), the twofold axes and the normals of the mirror planes, with
  every direction in the xy plane written by its azimuth
  ([02-39-B](#02-39-b-the-block--point-group-)).
- **`* Tensor *` to `* Relations *`** give five elastic constants, c11,
  c12, c13, c33, c44, with c66 = (c11 - c12)/2, the form of a transversely
  isotropic medium. They are byte for byte the blocks of
  `--tensor elastic --pg 1222`, the older group of the same limit type
  (02-39-A).

A group without the inversion can still have no piezoelectric tensor:

```bash
crystod-group --tensor piezoelectric --pg -16
```

```
* Point group *
  -16 (S16), order 16, axial, Laue class 16/m, non-centrosymmetric
  source: point group -16
  axes: z along the principal axis (the setting of --table)
  -16 || z

* Tensor *
  kind: piezoelectric strain coefficients d_ijk, P_i = d_ijk sigma_jk
  Jahn symbol: V[V2] (polar, time-reversal even)
  rank: 3
  intrinsic symmetry: symmetric in (jk)
  matrix notation (Nye): d_iL, L = 1..6 for jk = 11, 22, 33, 23, 13, 12; d_iL = d_ijk for L = 1-3 and 2 d_ijk for L = 4-6

* Independent components *
  0

* Matrix form *
d  1  2  3  4  5  6
1  0  0  0  0  0  0
2  0  0  0  0  0  0
3  0  0  0  0  0  0

* Relations *
  every component is zero
```

S16 acts on the components that survive its rotations as the mirror sgh
alone, as C_infinity h does (02-39-A); `-16` is non-centrosymmetric (order 16,
Laue class 16/m) and yet has no pyroelectric, piezoelectric or gyration
tensor, as -8, -82m, -12 and -122m (section 02-26). The piezoelectric
tensor of the other limit types: d14, d15, d31, d33 in `7`, d14 in `72`,
d15, d31, d33 in `9m`, none in `-162m` (example README).

`raman` gives one entry per Raman-active irrep, named as in `--table`; the
active irreps are those of the symmetric square of the vector, $[V^2]$:

```bash
crystod-group --tensor raman --pg -14m2
```

```
* Point group *
  -14m2 (D7h), order 28, axial, Laue class 14/mmm, non-centrosymmetric
  source: point group -14m2
  axes: z along the principal axis (the setting of --table)
  -14 || z
  2 || x, (cos 180/7, sin 180/7, 0), (cos 360/7, sin 360/7, 0), (cos 540/7, sin 540/7, 0),
       (cos 720/7, sin 720/7, 0), (cos 900/7, sin 900/7, 0), (cos 1080/7, sin 1080/7, 0)
  m perpendicular to y, z, (cos 90/7, sin 90/7, 0), (cos 270/7, sin 270/7, 0),
                     (cos 450/7, sin 450/7, 0), (cos 810/7, sin 810/7, 0),
                     (cos 990/7, sin 990/7, 0), (cos 1170/7, sin 1170/7, 0)

* Tensor *
  kind: Raman tensors: symmetric second-rank polarizability derivatives, one set per Raman-active irrep
  Jahn symbol: [V2] (polar, time-reversal even)
  rank: 2
  intrinsic symmetry: symmetric in (ij)

* Raman tensors *
  Cartesian axes of the point group above; every Raman-active irrep, Mulliken labels of crystod-group --table
  A1' (2 tensors):  [[a, 0, 0], [0, a, 0], [0, 0, 0]]   [[0, 0, 0], [0, 0, 0], [0, 0, a]]
  E2' (2 tensors):  [[a, 0, 0], [0, -a, 0], [0, 0, 0]]   [[0, a, 0], [a, 0, 0], [0, 0, 0]]
  E1'' (2 tensors):  [[0, 0, 0], [0, 0, a], [0, a, 0]]   [[0, 0, a], [0, 0, 0], [a, 0, 0]]
```

In D7h $[V^2]$ is $2A_1' + E_2' + E_1''$: $x^2 + y^2$ and $z^2$ (A1'),
$(x^2 - y^2, xy)$ (E2') and $(xz, yz)$ (E1''). In a cyclic group the pair
rows are printed as in `--table` (`--tensor raman --pg -16`: A, E2 and E7,
where (xz, yz) is E7 since S16 multiplies it by $e^{\pm 7 i\pi/8}$, section
02-37-C).

`--multiplet` prints the blocks of the older axial groups. In 72 the d shell
is A1 + E1 + E2, with E1 = d(xz, yz) and E2 = d(x2-y2, xy):

```bash
crystod-group --multiplet "E1^2" --pg 72 --orbital d
```

```
* Point group *
72

* Ligand-field splitting of the d orbital *
1(A1) + 1(E1) + 1(E2)

* Configuration *
(E1)^2

* Term Symbols *
(E1)^2 = ^3A2 + ^1A1 + ^1E2
check: 6 states = C(4,2) = 6

* Multiplet Energies (Racah parameters A, B, C; Coulomb part only) *
^3A2: A - 5B
^1A1: A + 7B + 4C
^1E2: A + B + 2C
(the one-electron / crystal-field part is an additive constant within the configuration)

* Ground-state Term Symbol (within this configuration) *
^3A2   (lowest for any B > 0, C > 0)
```

The terms are worked out by hand in
[02-39-C](#02-39-c-terms-from-the-exterior-powers); the energies are those of
`(E1)^2` in 10mm and 8mm (section 02-26), since E1 is the subspace $|m| = 1$
of the d shell in each of these groups. Several shells are typed as several
tokens, and their terms couple by the direct product and the addition of the
spins:

```bash
crystod-group --multiplet "E1'1" "E2''1" --pg -14m2
```

```
* Point group *
-14m2

* Configuration *
(E1')^1 (E2'')^1

* Term Symbols *
(E1')^1 (E2'')^1 = ^3E1'' + ^3E3'' + ^1E1'' + ^1E3''
check: 16 states = C(4,1) x C(4,1) = 16

* Ground-state Term Symbol (Hund's rules) *
candidates: ^3E1'', ^3E3''  (2S+1 and orbital-dimension tie)
(exact Coulomb multiplet energies in Racah/Slater parameters: add --orbital s|p|d|f of the parent shell)
```

Here $E_1' \otimes E_2'' = E_1'' \oplus E_3''$ (the rule
$E_a \otimes E_b = E_{a+b} \oplus E_{|a-b|}$ of section 02-37 with the
primes multiplied), each with S = 0 and S = 1: 4 x 4 = 16 states. With
`--orbital f` the f shell of -14m2, E1' + E3' + A2'' + E2'', takes the
Slater-Condon parameters (`--multiplet "E3'^2" --pg -14m2 --orbital f`,
example README), and `--visualize` writes the term-state viewer of section
02-18 under the canonical symbol without the slash
(`--multiplet "E1''2" --pg 7/m --orbital d --visualize` writes
`Multiplet_-14_E1pp2.html`, since 7/m is -14, and a prime is written `p`). A run of these modes takes
0.1 to 1.2 s of CPU time on an Apple M3 Ultra; the general tensor of rank 6,
`--tensor V6`, takes about 57 s for the groups of order 72 (`-362m`), 31 s for
`18/mmm` and 13 s for `12`, the time of the float engine that finds the
invariants from all elements of the group.

### 02-39-A. Why every form is that of a cylindrical limit group

In the circular basis $e_\pm = x \pm i y$, $e_0 = z$ a component
$T(e_{a_1}, \dots, e_{a_r})$ of a tensor of rank r has the azimuthal number
$m = n_+ - n_-$, the number of indices $+$ minus the number of indices $-$,
so $|m| \le r$. The rotation by $\theta$ about z multiplies it by
$e^{i m \theta}$, and the rotations of $C_n$ leave it invariant only if

$$
e^{2\pi i m/n} = 1 \iff m \equiv 0 \pmod n .
$$

The rotations about z of the 69 groups form $C_n$ with $n \ge 7$: C_n,
C_nv, D_n, C_nh and D_nh hold the rotations of the n-fold axis, and S_2n and
D_nd those of $S_{2n}^2 = C_n$ (C7 in -7 = S14, C8 in -16 = S16). The
program takes ranks up to 6, so $|m| \le 6 < n$ and only the components with
$m = 0$ can be nonzero. On these components every rotation about z acts as
the identity, so an element of the group acts on them as the element of a
cylindrical limit group: a twofold axis in the plane at any azimuth as the
twofold axis along x, a mirror that contains z as the mirror xz,
$S_{2n} = \sigma_h C_{2n}$ as $\sigma_h$. The form of every tensor is
therefore that of

| groups | limit group | older group with the same blocks |
|---|---|---|
| C_n (`7`, `14`, ...) | $C_\infty$ | `12` |
| C_nh, S_2n (`-14`, `14/m`, `-7`, `-28`, `-16`, ...) | $C_{\infty h}$ | `12/m` |
| D_n (`72`, `1422`, ...) | $D_\infty$ | `1222` |
| C_nv (`7m`, `14mm`, ...) | $C_{\infty v}$ | `12mm` |
| D_nh, D_nd (`-14m2`, `14/mmm`, `-7m`, `-162m`, ...) | $D_{\infty h}$ | `12/mmm` |

and it does not depend on the azimuths of the axes in the plane. The same
holds for 8, 8/m, 822, 8mm, 8/mmm, the decagonal point groups 10, 10/m,
1022, 10mm, 10/mmm and 12, 12/m, 1222, 12mm, 12/mmm (section 02-26), so for
every KIND and every Jahn symbol the blocks from `* Tensor *` on are byte
for byte those of `12`, `12/m`, `1222`, `12mm` or `12/mmm`; a time-odd
symbol (`aV`, ...) differs only in the name of the grey group in
`* Relations *` (`721'` for `72`). The groups -8 and -82m ($S_8^2 = C_4$)
differ from the limit form already at rank 4 (`eV4`, $m = \pm 4$) and -12
and -122m ($S_{12}^2 = C_6$) at rank 6 (`eV6`, $m = \pm 6$); the pentagonal
point groups (n = 5) differ at rank 5 and 6, where $m = \pm 5$ is invariant
(section 02-24), the hexagonal groups 6, 6/m, 622, 6mm, 6/mmm at rank 6
($m = \pm 6$) and -6, -6m2 already at rank 3 ($m = \pm 3$).

The number of independent components is the multiplicity of the identity
representation,

$$
N_T = \frac{1}{|G|} \sum_{g \in G} \chi_T(g), \qquad
\frac{1}{n} \sum_{k=0}^{n-1} e^{2\pi i k m / n} =
\begin{cases} 1 & m \equiv 0 \pmod n \\ 0 & \text{otherwise,} \end{cases}
$$

so in C_n it is the number of components with $m = 0$. Three counts by hand,
with $V = \{e_+, e_0, e_-\}$ of $m = 1, 0, -1$:

- **dielectric** $[V^2]$ (6 components, the symmetric products): $e_0e_0$ and
  $e_+e_-$ have $m = 0$, $e_\pm e_0$ have $\pm 1$ and $e_\pm e_\pm$ have
  $\pm 2$; so $N = 2$, $\varepsilon_{11} = \varepsilon_{22}$ and
  $\varepsilon_{33}$.
- **piezoelectric** $V[V^2]$ (18 components): $m = 0$ needs $e_0$ times an
  $m = 0$ product (2 ways) or $e_\pm$ times an $m = \mp 1$ product (2 ways);
  so $N = 4$ in C_n, d14, d15, d31 and d33 as `--tensor piezoelectric --pg 7`
  prints.
- **elastic** $[[V^2]^2]$ (21 components, the symmetric products of two
  members of $[V^2]$, whose m values are $0, 0, \pm 1, \pm 2$): $m = 0$ from
  the three products of the two $m = 0$ members, from $(+1)(-1)$ and from
  $(+2)(-2)$, so $N = 5$.

The twofold axes and the mirrors then select among these components: D_n
keeps of the four piezoelectric ones only d14, C_nv d15, d31 and d33, and
the centrosymmetric limit groups none. The symmetric cube of the strain,
$[[V^2]^3]$ (56 components), reaches $|m| = 6$: 10 components in C_n, 9 in
D_nh (`--tensor "[[V2]3]" --pg 18/mmm`), but 10 in 6/mmm, where
$m = \pm 6$ is invariant as well:

```bash
crystod-group --tensor "[[V2]3]" --pg 18/mmm | sed -n '/Independent components/,/^$/p'
```

```
* Independent components *
  9: T111111, T111122, T111133, T111313, T112233, T112323, T113333, T131333, T333333
```

(`--pg 6/mmm` lists T222222 as well.) The numbers of independent components:

| KIND | C_n | C_nh, S_2n | D_n | C_nv | D_nh, D_nd |
|---|---|---|---|---|---|
| dielectric `[V2]` | 2 | 2 | 2 | 2 | 2 |
| pyroelectric `V` | 1 | 0 | 0 | 1 | 0 |
| piezoelectric `V[V2]` | 4 | 0 | 1 | 3 | 0 |
| elastic, compliance `[[V2]2]` | 5 | 5 | 5 | 5 | 5 |
| gyration `e[V2]` | 2 | 0 | 2 | 0 | 0 |
| `eV` | 1 | 1 | 0 | 0 | 0 |
| `[V3]` | 2 | 0 | 0 | 2 | 0 |
| `V3` | 7 | 0 | 3 | 4 | 0 |
| `[V4]` | 3 | 3 | 3 | 3 | 3 |
| `eV4` | 19 | 0 | 10 | 9 | 0 |
| `[V5]` | 3 | 0 | 0 | 3 | 0 |
| `V5` | 51 | 0 | 25 | 26 | 0 |
| `V[[V2]2]` | 11 | 0 | 3 | 8 | 0 |
| `[V6]` | 4 | 4 | 4 | 4 | 4 |
| `[[V2]3]` | 10 | 10 | 9 | 9 | 9 |

These are the numbers of `12`, `12/m`, `1222`, `12mm` and `12/mmm` (section
02-26 lists them for the eightfold and twelvefold groups).

**How the form is computed.** The form is not copied from the limit group:
the float engine of `--tensor` finds the invariant tensors from the 3 x 3
matrices of all elements of the group, the entries of the reduced basis are
made rational, and the result is checked at run time in exact arithmetic
before it is printed: (a) the number of independent components equals
$N_T$, the sum above evaluated exactly as a sum of roots of unity; (b) every
tensor of the printed basis is invariant under the generators of the group,
tested in the circular basis, where its components are Gaussian rationals:
the rotation by $2\pi a / 2n$ multiplies a component by $\zeta^{a m}$
($\zeta = e^{i\pi/n}$), which is 1 exactly when $a m \equiv 0 \pmod{2n}$,
an integer test (an improper element adds a sign for every index 0, an axial
tensor the determinant), and a twofold axis in the plane or a mirror that
contains z exchanges $e_+$ and $e_-$, a test of equalities of rational
numbers.
No float decides. A failed check is an internal error with exit status 1,
never a printed form.

**Why phason-elastic and phonon-phason are refused.** A quasiperiodic plane
whose point group induces the group of N rotations in the plane ($N = n$ for
C_n, C_nv, D_n, C_nh and D_nh, $N = 2n$ for S_2n and D_nd) needs a module of
rank at least $\varphi(N)$, Euler's function, and so a perpendicular space of

$$
D = \varphi(N) - 2
$$

dimensions. The generalized elasticity of section 02-36 assumes D = 2, and
$\varphi(N) = 4$ holds exactly for N = 5, 8, 10 and 12, the pentagonal,
octagonal, decagonal and dodecagonal point groups. In the 69 groups D is 4
(N = 7, 9, 14, 18), 6 (N = 15, 16, 20, 24, 30), 8 (N = 11, 22), 10 (N = 13,
26, 28, 36) or 14 (N = 17, 32, 34), and the refusal names it (dropdown
"Errors").

### 02-39-B. The block `* Point group *`

The first line is `PG (Schoenflies), order |G|, axial, Laue class L,
NATURE`. The word `axial` stands in the place of the crystal system for all
69 groups. NATURE is `centrosymmetric`, or `non-centrosymmetric` followed by
`, polar` (C_n, C_nv) and `, chiral` (C_n, D_n). The Laue class L is the
Hermann-Mauguin symbol of $G \times \{1, \bar 1\}$, computed from the
elements times the inversion, by the rule of the older families:

| n | C_n, S_2n | D_n, C_nv, D_nd | C_nh | D_nh |
|---|---|---|---|---|
| odd (7, ..., 17) | `-n` (`-7`) | `-nm` (`-7m`) | `2n/m` (`14/m`) | `2n/mmm` (`14/mmm`) |
| even (14, 16, 18) | C_n: `n/m`; S_2n: `2n/m` (`-28`: `28/m`) | D_n, C_nv: `n/mmm`; D_nd: `2n/mmm` (`-282m`: `28/mmm`) | `n/m` | `n/mmm` |
| 8, 10, 12 (`-16`, `-162m`, ...) | S_2n: `2n/m` (`16/m`) | D_nd: `2n/mmm` (`16/mmm`) | | |

L is a name only: it may be a group that the program does not serve
(`-362m` has the Laue class `36/mmm`, `-36` has `36/m`). The second and third
lines are `source: point group PG` and `axes: z along the principal axis
(the setting of --table)`. The element lines follow, as for the older
groups: the principal axis as the symbol names it (`7 || z`, `-7 || z`,
`-14 || z`, `-16 || z`), the twofold axes (`2 || ...`), the normals of the
mirror planes (`m perpendicular to ...`) and `-1 (inversion)`, a list
wrapped at 100 columns. A direction in the xy plane at the azimuth $\phi$,
a multiple of 90/n degrees, is written `x` for 0, `y` for 90, and otherwise
`(cos A, sin A, 0)` with A the exact number of degrees: an integer or a
finite decimal when it is one (`(cos 22.5, sin 22.5, 0)` in -162m), else the
reduced fraction (`(cos 180/7, sin 180/7, 0)` in 72), the spelling of the
azimuths of section 02-38; 45 and 135 degrees are written
`(cos 45, sin 45, 0)` and `(cos 135, sin 135, 0)`, as for the octagonal
groups, not `[110]`. In a list x, y and z come first and the other
directions follow in increasing azimuth. C9v, for example:

```bash
crystod-group --tensor elastic --pg 9m | sed -n 1,9p
```

```
* Point group *
  9m (C9v), order 18, axial, Laue class -9m, non-centrosymmetric, polar
  source: point group 9m
  axes: z along the principal axis (the setting of --table)
  9 || z
  m perpendicular to y, (cos 10, sin 10, 0), (cos 30, sin 30, 0), (cos 50, sin 50, 0),
                     (cos 70, sin 70, 0), (cos 110, sin 110, 0), (cos 130, sin 130, 0),
                     (cos 150, sin 150, 0), (cos 170, sin 170, 0)
```

The nine mirrors of 9m contain z and the directions at $180k/9$ degrees
(one of them x, the setting of the table), so their normals are at
$10 + 20k$ degrees, among them y.

### 02-39-C. Terms from the exterior powers

N electrons in a shell R of dimension d (capacity 2d) fill $N_\uparrow$
spin-up and $N_\downarrow$ spin-down orbitals, $N_\uparrow + N_\downarrow =
N$. The states of the sector $M_S = (N_\uparrow - N_\downarrow)/2$ carry the
representation $\Lambda^{N_\uparrow} R \otimes \Lambda^{N_\downarrow} R$
(Pauli: the orbitals of one spin are antisymmetrized), and a term of spin S
contributes one copy of its irrep to every sector $M_S = -S, \dots, S$. So
the multiplicity of the term ${}^{2S+1}\Gamma$ is

$$
n_S(\Gamma) = m_\Gamma\!\left(\Lambda^{N_\uparrow} R \otimes \Lambda^{N_\downarrow} R\right)\Big|_{M_S = S}
- m_\Gamma\!\left(\Lambda^{N_\uparrow} R \otimes \Lambda^{N_\downarrow} R\right)\Big|_{M_S = S + 1} .
$$

Every row of the 69 groups has dimension 1 or 2, so the exterior powers are
$\Lambda^0 R = A_1$ (the identity row), $\Lambda^1 R = R$, $\Lambda^k R = 0$
for $k > d$, and for $d = 2$

$$
\chi_{\Lambda^2 R}(g) = \tfrac12\left(\chi_R(g)^2 - \chi_R(g^2)\right) .
$$

The characters are the exact values of the Character Table (sums of roots
of unity), the class of $g^2$ comes from the group, and the reductions are
done in exact arithmetic, as in section 02-37; a multiplicity that is not a
non-negative integer, or a number of states other than $\binom{2d}{N}$, is an
internal error. Several shells couple by the direct product of their terms
and $S = |S_1 - S_2|, \dots, S_1 + S_2$.

**$(E_1)^2$ in D7 by hand.** E1 has on $C_7^m$ the character
$2\cos(2\pi m/7)$ and on C2' the character 0; the square of $C_7^m$ is
$C_7^{2m}$ and that of a C2' rotation is E. So

$$
\chi_{\Lambda^2 E_1}(C_7^m) = \tfrac12\left(4\cos^2\tfrac{2\pi m}{7} - 2\cos\tfrac{4\pi m}{7}\right) = 1,
\qquad
\chi_{\Lambda^2 E_1}(C_2') = \tfrac12\,(0 - 2) = -1 ,
$$

the characters of A2. The sector $M_S = 1$ ($N_\uparrow = 2$) is
$\Lambda^2 E_1 = A_2$, the sector $M_S = 0$ is $E_1 \otimes E_1 = A_1 \oplus
A_2 \oplus E_2$ (section 02-37). Hence ${}^3A_2$ from $M_S = 1$ and, from
$M_S = 0$ without A2, ${}^1A_1$ and ${}^1E_2$: $3 \cdot 1 + 1 + 2 = 6 =
\binom{4}{2}$ states, as printed. Three electrons give the sector
$\Lambda^2 E_1 \otimes E_1 = A_2 \otimes E_1 = E_1$ at $M_S = 1/2$ and
nothing at $M_S = 3/2$ ($\Lambda^3 E_1 = 0$): $(E_1)^3 = {}^2E_1$, the hole of
the shell.

**`--orbital`.** The splitting of the shell is exact (the shells of section
02-37), and every irrep occurs at most once in a shell with $l \le 3$ in each
of the 69 groups, which the energy code needs. The Coulomb energies are those
of the cylindrical limit: each irrep of the shell is a subspace of fixed
$|m|$ about z ($E_k$ of 72 in the d shell is $|m| = k$), and the energies
depend only on these subspaces. So `(E1)^2` of 72 and of 10mm give
A - 5B, A + 7B + 4C and A + B + 2C; `(E3')^2` of -14m2 with
`--orbital f` and `(E3)^2` of 10mm (the f pair $m = \pm 3$) give
F0 + 25F2 + 9F4 - 923F6, F0 + 25F2 + 9F4 + 925F6 and F0 + 25F2 + 9F4 + F6;
the two-shell configuration of the d shell of -14m2 (A1' + E2' + E1''),
`--multiplet "E1''1" "E2'1" --pg -14m2 --orbital d`, gives the four energies
of `--multiplet E1^1 E2^1 --pg 10mm --orbital d` (A - 2B, A - 8B,
A - 2B + 2C, A + 4B + 2C); the configuration `"E1'1" "E2''1"` shown above,
whose rows E1' and E2'' are not in the d shell, is refused with `--orbital d`
(`ERROR: E1' does not occur in the d-orbital splitting (A1' + E2' + E1'').`).
As for every group, there
are no J multiplets, no spin-orbit coupling and no double group in this
mode.

### 02-39-D. The configuration and the two readings of a token

The tokens are those of the older axial groups (section 02-26): `E1^2`,
`(E1)^2`, `E12` (the form without `^`, which needs no quoting), a bare name
for one electron (`E1`), several shells, the names of `--table` with their
primes (`"E1''^2"`, also `E1''2`) and Bethe notation (`GM3^2`). New in these
groups: a token without `^` can have two readings. `-28`, `-282m`, `-32`,
`-322m`, `-36` and `-362m` have the rows E10 to E13 or more next to E1, and
`-24` and `-242m` the rows E10 and E11, so `E12` in -36 is the row E12 with
one electron or E1 with two. The rule:

- every reading is collected: the bare name with one electron, and a name
  followed by digits read as the occupation;
- when there is more than one, the readings whose occupation is 0 or larger
  than the capacity of the shell (twice its dimension) are dropped;
- one reading left is taken; several are refused (exit status 1) with every
  reading written NAME^N, the shorter name first; none left gives the
  capacity error of the reading with the longest name;
- a token with `^`, and a token with a single reading, behave as in the
  older groups.

So in -36 `E12` is refused,

```bash
crystod-group --multiplet E12 --pg -36
```

```
ERROR: shell token 'E12' is ambiguous (E1^2 / E12^1); use the explicit IRREP^N form.
```

`E122` is E12 with two electrons (E1 with 22 electrons exceeds the capacity
4; `(E12)^2 = ^3A + ^1A + ^1E12`), `"E12^1"` is E12 with one electron
(`^2E12`), `E15` is E15 with one electron (E1 with 5 is dropped), and `E10`
is E10 (E1 with 0 is dropped). In -24, which has no row E12, `E12` is E1 with
two electrons and `E11` is refused; `E115` gives
`ERROR: shell E11 (dimension 2) holds 1 to 4 electrons; got 5.` The same rule
holds for Bethe notation (`GM12` in -18m2 is GM1 with two electrons or GM12
with one and is refused). The program never chooses silently between two
valid readings; no older group has two such names, and their parser is
unchanged.

:::{dropdown} Errors
`phason-elastic` and `phonon-phason` are refused with the two lines of the
crystallographic point groups and a third that names the dimension of the
perpendicular space (02-39-A; exit status 1):

```bash
crystod-group --tensor phason-elastic --pg -162m
```

```
ERROR: --tensor phason-elastic is defined for the icosahedral point groups 235 and m-3-5 and the
pentagonal, decagonal, octagonal and dodecagonal point groups only.
The point group -162m needs a perpendicular space of at least 6 dimensions, not 2.
```

An unknown irrep name gets the list of the names of the group (in Mulliken
and in Bethe notation), and an occupation outside 1 to the capacity the
message of the older groups, with the blocks `* Point group *` and
`* Configuration *` on stdout (exit status 1;
`--multiplet "E1^5" --pg 72`: `ERROR: shell E1 (dimension 2) holds 1 to 4
electrons; got 5.`). With `--orbital`, an irrep that is not in the shell is
refused as for the older groups (`--multiplet "E1g^2" --pg 18/mmm --orbital f`:
`ERROR: E1g does not occur in the f-orbital splitting (A2u + E1u + E2u +
E3u).`). `--tensor` takes `--pg` only: a structure file or a space group has
no such point group.
:::

:::{dropdown} From Python (`crystod.group`)
`tensor_form`, `raman_forms`, `shell_terms`, `couple_shells`,
`parse_config`, `hund_candidates` and `compute_term_energies` take the 69
symbols and their aliases with the return shapes they have for an older
axial group (section 02-23, dropdown "From Python"): a `TensorForm`, the list
of Raman forms, the terms as `(S, irrep, count)` tuples with `classes` a
`crystod.multiplet._GroupClasses` built from the table of
`get_character_table`, and the Coulomb energies. `parse_config` raises
`ValueError` for a token with two readings. The functions of `--basis` and
`--generate-basis`, `icosahedral_generate_basis_text` and
`icosahedral_degree_decomposition`, serve the 69 groups since section 02-40
(they raised `ValueError` when this section was written), and
`generalized_elasticity` keeps its message (defined for 235, m-3-5 and the
pentagonal, decagonal, octagonal and dodecagonal point groups only). The
engines are the modules `crystod.axial_forms` and `crystod.axial_multiplet`,
which `crystod.group` imports at the first call with one of the 69 groups.

```python
>>> from crystod import group
>>> group.tensor_form("72", "elastic").independent
('c11', 'c12', 'c13', 'c33', 'c44')
>>> group.tensor_form("-16", "piezoelectric").independent
()
>>> group.tensor_form("C9v", "piezoelectric").independent
('d15', 'd31', 'd33')
>>> group.tensor_form("18/mmm", "[[V2]3]").independent == group.tensor_form("12/mmm", "[[V2]3]").independent
True
>>> [(r.label, len(r.tensors)) for r in group.raman_forms("D7h")]
[("A1'", 2), ("E2'", 2), ("E1''", 2)]
>>> [r.label for r in group.raman_forms("-16")]
['A', 'E2', 'E7']
>>> from crystod.multiplet import _GroupClasses
>>> ct = group.get_character_table("72")
>>> classes = _GroupClasses(ct)
>>> terms = group.shell_terms(classes, "E1", 2)
>>> terms
[(Fraction(1, 1), 'A2', 1), (Fraction(0, 1), 'A1', 1), (Fraction(0, 1), 'E2', 1)]
>>> group.hund_candidates(classes, terms)
[(Fraction(1, 1), 'A2', 1)]
>>> group.couple_shells(classes, group.shell_terms(classes, "E1", 1), group.shell_terms(classes, "E2", 1))
[(Fraction(0, 1), 'E1', 1), (Fraction(0, 1), 'E3', 1), (Fraction(1, 1), 'E1', 1), (Fraction(1, 1), 'E3', 1)]
>>> group.parse_config(["GM3^2"], classes)
[('E1', 2)]
>>> params, energies = group.compute_term_energies(ct, 2, [("E1", 2)], terms)[:2]
>>> [(e.irrep, [str(c) for c in e.linear]) for e in energies]
[('A2', ['1', '-5', '0']), ('A1', ['1', '7', '4']), ('E2', ['1', '1', '2'])]
>>> classes36 = _GroupClasses(group.get_character_table("-36"))
>>> group.parse_config(["E122"], classes36)
[('E12', 2)]
>>> try:
...     group.parse_config(["E12"], classes36)
... except ValueError as error:
...     print(f"ValueError: {error}")
...
ValueError: shell token 'E12' is ambiguous (E1^2 / E12^1); use the explicit IRREP^N form.
>>> group.icosahedral_degree_decomposition("72", 2)
[(2, 'A1', 1), (2, 'E1', 1), (2, 'E2', 1), (0, 'A1', 1)]
```
:::

:::{dropdown} Validation
Testsuite section 02-39 checks:

- for all 69 groups and every named KIND but raman, the blocks from
  `* Tensor *` on byte for byte against those of the older group of the same
  limit type (`12`, `12/m`, `1222`, `12mm`, `12/mmm`), and the same for three
  Jahn symbols of rank 5 and 6 in one group of each of the seven families;
- the first line of `* Point group *` of the 69 groups against a table of
  the order, the Laue class and the nature written in the test, and the
  element lines: the numbers of twofold axes and mirror planes and their
  azimuths against values the test computes itself;
- `raman`: the active irreps against the exact decomposition of the
  symmetric square of the vector;
- the terms of every two-dimensional shell with 2 and 3 electrons and of ten
  two-shell configurations against the test's own reduction from the
  characters, for all 69 groups, and the number of states against the
  binomial coefficient; the energies of `--orbital` against an older group
  whose shell splits into the same $|m|$ subspaces;
- the two readings of a token, the API, the refusals of `phason-elastic` and
  `phonon-phason`, `--basis` and `--generate-basis` (refused here until
  section 02-40, which serves them: their blocks), and the transcripts of
  the example README.

The statements of this section were also checked outside the test suite
when it was written: the numbers of the table of 02-39-A for all 69 groups
with group matrices built independently of CrystOD (1173 counts), and
against the program for 12 groups and 15 kinds (180 runs); the first lines,
the numbers of twofold axes and mirrors and the values of D for all 69
groups against the rules of 02-39-A and 02-39-B; the terms of $(E_1)^2$ and
$(E_1)^3$ in D7 with exact characters; and the energies of the three
configurations of 02-39-C against 10mm.
:::

## 02-40. Basis functions of the axial point groups with a principal axis of order 7 to 18 (`--basis`, `--generate-basis`)

*Example directory: `example/02-40_general_axial_basis_functions` (testsuite section 02-40; not in the pip package)*

`--generate-basis [--order N ...] --pg PG` and `--basis FUNC [FUNC ...] --pg PG`
take as `--pg` the 69 axial point groups of section 02-27: C_n, S_2n, C_nh,
D_n, C_nv, D_nd and D_nh of n = 7, 9, 11, 13, 14, 15, 16, 17 and 18 (`7`,
`-7`, `-14`, `72`, `7m`, `-7m`, `-14m2`, ..., `18/mmm`) and `-16`, `-162m`,
`-20`, `-202m`, `-24`, `-242m` (S16, D8d, S20, D10d, S24, D12d), with their
Schoenflies aliases (`--pg D7h`). They were the last point-group modes that
refused these groups: every point-group mode of this page now serves them.
The output has the blocks, titles, indentation and wrapping of the
octagonal and dodecagonal point groups (section 02-26, dropdown "Basis
functions"), with one line more: the legend of the symbols `c1`, `c2`, ...
under `* Reducible characters *`, as under the table of `--table`. `--order`
takes the orders 1 to 19 (the older groups 1 to 15), and `--basis`
polynomials in x, y, z with rational coefficients up to degree 19. There is no
new option. Uses:

- **The functions of every row**, order by order: the angular functions of
  the orbitals and of the ligand combinations of molecules and clusters with
  such an axis (D7h, D8d, D9h, ...), and hand checks of the rows that
  `crystod-mol` prints for them (section 07-07).
- **The rows of given functions** (`--basis`): which rows a polynomial and
  its images under the group span, for example a term of a crystal-field or
  Landau expansion written in x, y, z.

```{seealso}
**Theory:** [Axial point groups with a principal axis of order 7 to 18](theory-representations.md#axial-point-groups-with-a-principal-axis-of-order-7-to-18):
the seven groups of an n-fold axis, the setting and the characters
2 cos(2 pi k m / n). The functions, the rule that gives their rows, the
first occurrences, the reducible characters and the closed spaces of
`--basis` are derived in
[02-40-A](#02-40-a-the-functions-and-the-row-of-a-function) to
[02-40-D](#02-40-d-closed-spaces---basis-and-rational-coefficients).
```

| Input | Command | Output |
|---|---|---|
| point group and orders | `crystod-group --generate-basis --point-group 7m [--order N ...]` | terminal: `* Point group *`, then per order `* Input basis functions *`, `* Closed basis-function space *`, `* Reducible characters *` with the legend of the symbols ck, `* Decomposition *` and `* Irreducible representations for basis functions *` |
| point group and functions | `crystod-group --basis x^3 --point-group 9m` | terminal: the same blocks, without the order in the titles, for the space that the group makes of the functions ([02-40-D](#02-40-d-closed-spaces---basis-and-rational-coefficients)) |
| the same with the Character Table | `crystod-group --generate-basis --point-group 72 --show-irrep-table` | also `* Character Table *` and its legend after `* Point group *`, as for the older groups |

```bash
crystod-group --generate-basis --order 1 2 --pg 7m
```

```
* Point group *
7m

* Input basis functions: 1st order (linear) *
 x, y, z

* Closed basis-function space: 1st order (linear) *
 dimension: 3
 basis: [x, y, z]

* Reducible characters: 1st order (linear) *
  E: 3
  C7: 1+c1
  C7^2: 1+c2
  C7^3: 1+c3
  sgv: 1
c1 = 2cos(2pi/7) = 1.24698, c2 = 2cos(4pi/7) = -0.44504, c3 = 2cos(6pi/7) = -1.80194

* Decomposition: 1st order (linear) *
 1.0 [A1] + 1.0 [E1]

* Irreducible representations for basis functions: 1st order (linear) *
  A1: [z]
  E1: [x, y]

* Input basis functions: 2nd order (quadratic) *
 x^2, y^2, z^2, xy, yz, xz

* Closed basis-function space: 2nd order (quadratic) *
 dimension: 6
 basis: [x^2, y^2, z^2, xy, yz, xz]

* Reducible characters: 2nd order (quadratic) *
  E: 6
  C7: 2+c1+c2
  C7^2: 2+c2+c3
  C7^3: 2+c1+c3
  sgv: 2
c1 = 2cos(2pi/7) = 1.24698, c2 = 2cos(4pi/7) = -0.44504, c3 = 2cos(6pi/7) = -1.80194

* Decomposition: 2nd order (quadratic) *
 2.0 [A1] + 1.0 [E1] + 1.0 [E2]

* Irreducible representations for basis functions: 2nd order (quadratic) *
  A1: [x^2 + y^2, z^2]
  E1: [xz, yz]
  E2: [x^2 - y^2, xy]
```

How to read the output:

- **`* Point group *`** shows the symbol as it was typed (`--pg C17v` prints
  `C17v`), as the older axial groups do in these two modes and as
  `--product`, `--ligand-field`, `--multiplet` and `--correlate` do for these
  groups; `--table`, `--tensor`, `--isotropy` and `--coset` print the
  canonical symbol. The error messages name the canonical symbol.
- **`* Input basis functions *` and `* Closed basis-function space *`** list
  the monomials of the order and their number, $\binom{d+2}{2}$ (210 at the
  19th order). They do not depend on the group: for the orders 1 to 15 they
  are those of `--pg 12mm`.
- **`* Reducible characters *`** has one line per class of the table of
  `--table`, in its order, with the class label without the number of
  elements. The values are exact, in the spelling of section 02-37
  (`1+c1`, `2+c1+c2`): the character of the polynomials of degree d
  ([02-40-C](#02-40-c-the-reducible-characters)). The legend of the symbols
  that occur follows directly under the block.
- **`* Decomposition *`** gives the multiplicity of every row that occurs,
  in the order of the table. A line longer than 100 columns continues before
  a ` + ` on a line indented by three columns, as for -10m2 at the orders 13
  to 15 (18/mmm at the 19th order below).
- **`* Irreducible representations for basis functions *`** lists the
  functions of every row: the polynomials
  $(x^2+y^2)^b z^c\,\mathrm{Re}\,(x+iy)^k$ and
  $(x^2+y^2)^b z^c\,\mathrm{Im}\,(x+iy)^k$, expanded, with coprime integer
  coefficients and a positive first term
  ([02-40-A](#02-40-a-the-functions-and-the-row-of-a-function)). A
  one-dimensional row lists its functions one by one; a two-dimensional row
  lists its copies as pairs (Re, Im) of the same k, b and c. The copies come
  with k ascending, then the power of z ascending. For an order d with
  $2d < n$ and $2d < 12$ the last two blocks of C_n, C_nv and D_n, and of
  C_nh and D_nh of even n, are those of `12`, `12mm`, `1222`, `12/m` and
  `12/mmm`: the rows E_k with $k \le d$ and the A rows have the same names
  and the same functions.

The same functions in a cyclic group: every E row is a complex-conjugate
pair of `--table` (E1 = `GM2GM3` in 9), and the two functions of a copy are
the real and imaginary parts of the plane of the pair:

```bash
crystod-group --generate-basis --order 3 --pg 9 | sed -n '/Decomposition/,$p'
```

```
* Decomposition: 3rd order (cubic) *
 2.0 [A] + 2.0 [E1] + 1.0 [E2] + 1.0 [E3]

* Irreducible representations for basis functions: 3rd order (cubic) *
  A: [x^2 z + y^2 z, z^3]
  E1: [x^3 + xy^2, x^2 y + y^3, xz^2, yz^2]
  E2: [x^2 z - y^2 z, xyz]
  E3: [x^3 - 3 xy^2, 3 x^2 y - y^3]
```

In S16 the generator is the rotoreflection S16 = sgh C16, and the index of a
function is $k + 8c \bmod 16$ (02-40-A): z (index 8) is B, (x, y) is E1, and
(xz, yz), of index 9, is E7:

```bash
crystod-group --generate-basis --order 2 --pg -16 | sed -n '/Reducible/,$p'
```

```
* Reducible characters: 2nd order (quadratic) *
  E: 6
  S16: 2+sqrt(2)-c1
  C8: 2+sqrt(2)
  S16^3: 2-sqrt(2)-c3
  C4: 0
  S16^5: 2+c3-sqrt(2)
  C8^3: 2-sqrt(2)
  S16^7: 2+sqrt(2)+c1
  C2: 2
c1 = 2cos(pi/8) = 1.84776, c3 = 2cos(3pi/8) = 0.76537

* Decomposition: 2nd order (quadratic) *
 2.0 [A] + 1.0 [E2] + 1.0 [E7]

* Irreducible representations for basis functions: 2nd order (quadratic) *
  A: [x^2 + y^2, z^2]
  E2: [x^2 - y^2, xy]
  E7: [xz, yz]
```

The highest order shows the last row to appear in any of the 69 groups, A1u
of D18h, whose only function at the 19th order is $z\,\mathrm{Im}\,(x+iy)^{18}/2$
(02-40-B); the decomposition line is continued:

```bash
crystod-group --generate-basis --order 19 --pg 18/mmm | sed -n '/Decomposition/,/^  A2u/p'
```

```
* Decomposition: 19th order (degree 19) *
 1.0 [A1u] + 11.0 [A2u] + 6.0 [B1u] + 6.0 [B2u] + 13.0 [E1u] + 11.0 [E2u] + 12.0 [E3u] + 11.0 [E4u]
   + 12.0 [E5u] + 11.0 [E6u] + 12.0 [E7u] + 11.0 [E8u]

* Irreducible representations for basis functions: 19th order (degree 19) *
  A1u: [9 x^17 yz - 408 x^15 y^3 z + 4284 x^13 y^5 z - 15912 x^11 y^7 z + 24310 x^9 y^9 z
          - 15912 x^7 y^11 z + 4284 x^5 y^13 z - 408 x^3 y^15 z + 9 xy^17 z]
  A2u: [x^18 z + 9 x^16 y^2 z + 36 x^14 y^4 z + 84 x^12 y^6 z + 126 x^10 y^8 z + 126 x^8 y^10 z
```

The whole output of `--order 19 --pg 18/mmm` (433 lines) is in the example
README. A run of these modes takes 0.2 to 0.9 s of CPU time on an Apple M3
Ultra, all 19 orders of one group included (`--generate-basis --order 1 2
... 19`: 0.73 s for 18/mmm, 0.90 s for -362m); `--order 19 --pg 18/mmm` alone
takes 0.4 s, `--order 15 --pg 12/mmm` of the older engine 0.24 s.

### 02-40-A. The functions and the row of a function

The setting is that of `--table`: z along the principal axis, one twofold
axis C2' along x, one mirror plane sgv containing x and z, in the groups that
have them (section 02-27).
With $w = x + iy$ the functions

$$
\phi^{C}_{k,b,c} = (x^2+y^2)^b\, z^c\, \mathrm{Re}\, w^k, \qquad
\phi^{S}_{k,b,c} = (x^2+y^2)^b\, z^c\, \mathrm{Im}\, w^k \quad (k \ge 1),
$$

of degree $d = k + 2b + c$, have integer coefficients, and for a fixed d
they are a basis of the $\binom{d+2}{2}$ homogeneous polynomials of degree d
(for $k = 0$ only $\phi^C$). $x^2 + y^2 = w\bar w$ and z are invariant under
every rotation about z, and every operation of the 69 groups acts on the
$\phi$ by a phase or a sign:

- the rotation by $\theta$ about z multiplies $w^k$ by $e^{ik\theta}$ (or
  $e^{-ik\theta}$, as the function or the point is turned; no row depends
  on the choice), and so turns the pair $(\phi^C, \phi^S)$ by the angle
  $k\theta$ in its plane;
- sgh ($z \to -z$) multiplies $\phi$ by $(-1)^c$, the inversion by
  $(-1)^{k+c}$;
- the twofold axis along x ($y \to -y$, $z \to -z$) maps $w$ to $\bar w$:
  $\phi^C \to (-1)^c \phi^C$ and $\phi^S \to -(-1)^c \phi^S$;
- the mirror plane xz ($y \to -y$): $\phi^C \to \phi^C$, $\phi^S \to -\phi^S$;
- the rotoreflection $S_{2n} = \sigma_h C_{2n}$, the generator of S_2n and
  D_nd of even n (`-16`, `-162m`, ..., `-36`, `-362m`):
  $w^k z^c \to e^{i\pi k/n}(-1)^c\, w^k z^c = e^{i\pi(k + nc)/n}\, w^k z^c$.

The rotations of the n-fold axis by $2\pi m/n$ multiply $w^k$ by
$e^{2\pi i k m/n}$, so the pair $(\phi^C, \phi^S)$ has the character
$2\cos(2\pi k m/n)$ on $C_n^m$, the character of $E_j$ with
$j = \min(k \bmod n,\ n - k \bmod n)$: unless $k \equiv 0$ (or
$k \equiv n/2$ for even n) the pair spans one copy of the two-dimensional
row $E_j$, and in a cyclic group the row of the complex-conjugate pair
($w^k$ and $\bar w^k$ are its two one-dimensional parts). For $k \equiv 0$
and $k \equiv n/2$ each function is one-dimensional by itself, A or B, with
the index 1 or 2 from its sign under C2' (D_n, D_nd, D_nh) or under the
mirror xz (C_nv). In S_2n and D_nd of even n the index is
$j = (k + nc) \bmod 2n$, folded in the same way with 2n in place of n. The
suffix comes from sgh or the inversion. So every row follows from k, c and
the type C or S:

| family (examples) | index | A, B (one-dimensional) | suffix |
|---|---|---|---|
| C_n (`7`, `14`) | $k \bmod n$ | A ($j = 0$), B ($j = n/2$) | none |
| C_nv (`7m`, `14mm`) | $k \bmod n$ | $\phi^C$: A1, B1; $\phi^S$: A2, B2 | none |
| D_n (`72`, `1422`) | $k \bmod n$ | 1 for $\phi^C$ with c even and $\phi^S$ with c odd, else 2 | none |
| C_nh, n odd (`-14`) | $k \bmod n$ | A | `'` for c even, `''` for c odd |
| D_nh, n odd (`-14m2`) | $k \bmod n$ | 1 / 2 as D_n | `'` / `''` as C_nh |
| S_2n, n odd (`-7`) | $k \bmod n$ | A | `g` for $k + c$ even, `u` for odd |
| D_nd, n odd (`-7m`) | $k \bmod n$ | 1 / 2 as D_n | `g` / `u` |
| C_nh, n even (`14/m`) | $k \bmod n$ | A, B | `g` / `u` |
| D_nh, n even (`14/mmm`) | $k \bmod n$ | 1 / 2 as D_n | `g` / `u` |
| S_2n, n even (`-16`, `-28`) | $(k + nc) \bmod 2n$ | A ($j = 0$), B ($j = n$) | none |
| D_nd, n even (`-162m`, `-282m`) | $(k + nc) \bmod 2n$ | 1 / 2 as D_n | none |

A two-dimensional row $E_j$ takes the suffix of its pair in the same way
($E_j'$, $E_jg$, ...). All of this holds with rational coefficients for
every n: the $\phi$ have integer coefficients, and irrational numbers occur
only in the characters. The program finds the row of every function exactly,
from its own Character Table: the projector of a row,
$P = \frac{\chi(E)}{|G|}\sum_g \chi(g)\, O(g)$ (with an extra factor 1/2 for
a complex-conjugate pair row), maps each $\phi$ (or pair) to itself or to 0,
and the coefficients are sums of exact characters times roots of unity,
summed exactly; no float decides. A function reproduced by no row or by two,
or a number of functions under a row other than multiplicity times
dimension, is an internal error (one line, exit status 1), never a printed
table. The rule of the table above was checked outside the program for all
69 groups: the multiplicities it predicts equal the printed decompositions
of every order from 1 to 19, and each of the 11316 printed functions of the
orders 1 to 8, rewritten in $w$ and $\bar w$, is one $\phi$ of the row under
which it is printed.

### 02-40-B. First occurrences and the limit 19

A row appears for the first time at the smallest degree of its functions.
From the rule of 02-40-A, the rows that appear last, at the largest degree
of each group:

| family | last rows (first degree) | their functions |
|---|---|---|
| C_n, D_n, n odd | $E_{(n-1)/2}$ ($(n-1)/2$) | $\mathrm{Re}, \mathrm{Im}\, w^{(n-1)/2}$ |
| C_n, n even | B ($n/2$) | $\mathrm{Re}\, w^{n/2}$, $\mathrm{Im}\, w^{n/2}$ |
| D_n, n even | B1, B2 ($n/2$) | $\mathrm{Re}\, w^{n/2}$ (B1), $\mathrm{Im}\, w^{n/2}$ (B2) |
| C_nv | A2 ($n$) | $\mathrm{Im}\, w^{n}$ |
| C_nh, n odd | $E_{(n-1)/2}''$ ($(n+1)/2$) | $z\,\mathrm{Re}, z\,\mathrm{Im}\, w^{(n-1)/2}$ |
| S_2n, n odd | $E_{(n-1)/2}$ with the parity of $(n+1)/2$ ($(n+1)/2$) | $z\,\mathrm{Re}, z\,\mathrm{Im}\, w^{(n-1)/2}$; $\mathrm{Re}, \mathrm{Im}\, w^{(n+1)/2}$ |
| C_nh, n even | B with the parity of $n/2 + 1$ ($n/2 + 1$) | $z\,\mathrm{Re}\, w^{n/2}$, $z\,\mathrm{Im}\, w^{n/2}$ |
| S_2n, n even | $E_{n/2}$, $E_{n/2+1}$ ($n/2$) | $\mathrm{Re}, \mathrm{Im}\, w^{n/2}$ ($E_{n/2}$); $z\,\mathrm{Re}, z\,\mathrm{Im}\, w^{n/2-1}$ ($E_{n/2+1}$) |
| D_nd, n odd | A1u ($n$), A2g ($n + 1$) | $\mathrm{Re}\, w^{n}$; $z\,\mathrm{Re}\, w^{n}$ |
| D_nd, n even | B1 ($n$), A2 ($n + 1$) | $\mathrm{Re}\, w^{n}$; $z\,\mathrm{Re}\, w^{n}$ |
| D_nh, n odd | A2' ($n$), A1'' ($n + 1$) | $\mathrm{Im}\, w^{n}$; $z\,\mathrm{Im}\, w^{n}$ |
| D_nh, n even | A2g ($n$), A1u ($n + 1$) | $\mathrm{Im}\, w^{n}$; $z\,\mathrm{Im}\, w^{n}$ |

The largest first degree of the 69 groups is therefore $n + 1 = 19$, for
A1u of 18/mmm ($z\,\mathrm{Im}\, w^{18}$) and A2 of -362m
($z\,\mathrm{Re}\, w^{18}$). The rows that first appear at degree 16 or
higher:

| group | rows (first degree) |
|---|---|
| `-15m` | A2g (16) |
| `-30m2` | A1'' (16) |
| `16mm` | A2 (16) |
| `-322m` | B1 (16), A2 (17) |
| `16/mmm` | A2g (16), A1u (17) |
| `17m` | A2 (17) |
| `-17m` | A1u (17), A2g (18) |
| `-34m2` | A2' (17), A1'' (18) |
| `18mm` | A2 (18) |
| `-362m` | B1 (18), A2 (19) |
| `18/mmm` | A2g (18), A1u (19) |

With the limit 15 of the older groups these 17 rows of 11 groups would have
no function; 19 is the smallest limit with which every row of every one of
the 69 groups has one, and `--isotropy` (section 02-29) already prints
polynomials of degree 19. The table and the list were counted outside the
program from the rule of 02-40-A and agree with the decompositions printed
for the orders 1 to 19 of all 69 groups. Below the first degree a row is
simply missing from `* Decomposition *` and from the list of functions.

### 02-40-C. The reducible characters

The polynomials of degree d form the symmetric power $S^d V$ of the vector
representation V, and the character of $S^d V$ on g is the complete
homogeneous symmetric polynomial of degree d in the three eigenvalues of the
matrix of g:

$$
\chi_d(g) = h_d(\lambda_1, \lambda_2, \lambda_3) =
\sum_{a + b + c = d} \lambda_1^a \lambda_2^b \lambda_3^c .
$$

Every operation of these groups has the eigenvalues of a rotation by
$\theta$ about its axis or of a rotoreflection $\sigma_h C(\theta)$:
$e^{i\theta}$, $e^{-i\theta}$ and $s = +1$ or $-1$ (a twofold axis in the
plane: $\theta = \pi$, $s = +1$; a vertical mirror: $\theta = 0$, $s = -1$).
Collecting the terms with $a + b = j$,
$\sum_a e^{i(2a - j)\theta} = T_j + T_{j-2} + \cdots$, gives

$$
\chi_d(g) = \sum_{m=0}^{d} s^{\,d-m}\left(\left\lfloor\frac{d-m}{2}\right\rfloor + 1\right) T_m,
\qquad T_0 = 1,\quad T_m = 2\cos m\theta .
$$

Each $T_m$ is a value of the Character Table (an integer, `sqrt(2)`,
`sqrt(3)`, `tau`, ... or $\pm$`ck`), spelled as the table spells it, and
the terms are added by the rule of section 02-37: an integer when the sum
is rational, otherwise the positive terms first. For (x, y, z) on C7 this is
$1 + T_1$ = `1+c1`; for degree 2 on C7 it is $2 + T_1 + T_2$ = `2+c1+c2`, and
on sgv ($\theta = 0$, $s = -1$) $2 - 2 + 2 = 2$, as printed above.

**The first A2 function of 7m by hand.** A function of A2 is invariant
under C7 and changes its sign under the mirror xz. The mirror maps $w$ to
$\bar w$ and leaves $x^2 + y^2$ and z alone, so it keeps every $\phi^C$ and
changes the sign of every $\phi^S$: the A2 functions are combinations of
$\phi^S_{k,b,c}$, and C7 keeps $\phi^S$ only for $k \equiv 0 \pmod 7$,
$k \ge 1$. The first is $\mathrm{Im}\, w^7 = 7x^6y - 35x^4y^3 + 21x^2y^5 -
y^7$, at degree 7, the A2 row of C_nv in the table of 02-40-B. At degree 7
the formula gives $\binom{9}{2} = 36$ on E; on $C_7^m$ the coefficients
4, 4, 3, 3, 2, 2, 1, 1 of $T_0, \dots, T_7$ with $T_7 = 2$, $T_6 = c_1$,
$T_5 = c_2$, $T_4 = c_3$ give $6 + 5(c_1 + c_2 + c_3) = 1$, since
$c_1 + c_2 + c_3 = -1$ (the same for $m = 2, 3$); on sgv
$-4 + 8 - 6 + 6 - 4 + 4 - 2 + 2 = 4$. The reduction formula with the class
sizes 1, 2, 2, 2, 7 and the order 14,

$$
n_{A_2} = \tfrac{1}{14}\left(36 + 2\cdot 1 + 2\cdot 1 + 2\cdot 1 - 7\cdot 4\right) = 1,
\qquad
n_{A_1} = \tfrac{1}{14}\left(36 + 6 + 28\right) = 5,
$$

and $n_{E_k} = \tfrac{1}{14}(72 + 2\sum_{m=1}^{3} 2\cos(2\pi k m/7)) =
\tfrac{1}{14}(72 - 2) = 5$, gives 5 A1 + A2 + 5 E1 + 5 E2 + 5 E3 =
5 + 1 + 30 = 36 functions, as printed:

```bash
crystod-group --generate-basis --order 7 --pg 7m | sed -n '/Reducible/,/A2:/p'
```

```
* Reducible characters: 7th order (septic) *
  E: 36
  C7: 1
  C7^2: 1
  C7^3: 1
  sgv: 4

* Decomposition: 7th order (septic) *
 5.0 [A1] + 1.0 [A2] + 5.0 [E1] + 5.0 [E2] + 5.0 [E3]

* Irreducible representations for basis functions: 7th order (septic) *
  A1: [x^6 z + 3 x^4 y^2 z + 3 x^2 y^4 z + y^6 z,
       x^4 z^3 + 2 x^2 y^2 z^3 + y^4 z^3,
       x^2 z^5 + y^2 z^5,
       z^7,
       x^7 - 21 x^5 y^2 + 35 x^3 y^4 - 7 xy^6]
  A2: [7 x^6 y - 35 x^4 y^3 + 21 x^2 y^5 - y^7]
```

$\mathrm{Re}\, w^7$ is the fifth function of A1; the other four are
$(x^2 + y^2)^b z^c$ with $2b + c = 7$.

### 02-40-D. Closed spaces (`--basis`) and rational coefficients

`--basis` reads polynomials in x, y, z with rational coefficients (`x^3`,
`"x^2+z"`, `"(x+y+z)^4"`, `"1/2*x*y"`), up to degree 19; a sum of terms of
different degrees stays one function, as for the older groups
(`--basis "x^2+y^2+z" --pg 7m` gives `A1: [x^2 + y^2 + z]`). The closed space is
the span of the images of the inputs under the group. It has a rational
basis, and it is computed without an irrational number:

- written in the $\phi$, a rational polynomial has rational coordinates;
  the projector of a row maps every $\phi$ to itself or to 0 (02-40-A), so
  the part of the input in each row is rational;
- a one-dimensional row keeps that part as it is; in a two-dimensional row
  every operation acts on each copy $(\phi^C, \phi^S)$ of the same k as a
  rotation of its plane by the same angle (up to a sign of the angle fixed by
  the copy), possibly followed by the reflection $\phi^S \to -\phi^S$ of a
  twofold axis or a mirror (times $(-1)^c$). The images of a vector of such
  copies span the vector, the vector with every copy turned by 90 degrees
  ($\phi^C \to \mp\phi^S$, $\phi^S \to \pm\phi^C$) and, in a group with such
  a reflection, the reflected vectors: all with rational coordinates.

The space is printed as `basis:` (the reduced row echelon form over the
monomials, or the functions of the rows when an integer of that form exceeds
1000, the rule of the older groups) and resolved into the rows:

```bash
crystod-group --basis x^3 --pg 9m
```

```
* Point group *
9m

* Input basis functions *
 x^3

* Closed basis-function space *
 dimension: 4
 basis: [x^3, x^2 y, xy^2, y^3]

* Reducible characters *
  E: 4
  C9: c1-1
  C9^2: c2-1
  C3: 1
  C9^4: c4-1
  sgv: 0
c1 = 2cos(2pi/9) = 1.53209, c2 = 2cos(4pi/9) = 0.34730, c4 = 2cos(8pi/9) = -1.87939

* Decomposition *
 1.0 [E1] + 1.0 [E3]

* Irreducible representations for basis functions *
  E1: [x^3 + xy^2, x^2 y + y^3]
  E3: [x^3 - 3 xy^2, 3 x^2 y - y^3]
```

$x^3 = \tfrac14\left(3(x^2 + y^2)\,x + \mathrm{Re}\, w^3\right)$: the group turns
x^3 into the four cubics in x and y, E1 + E3. With two degrees,
`--basis "x^2+z" xy --pg 72` closes to $x^2 + y^2$ (A1), z (A2) and E2.
The characters of `--basis` are the sums of the characters of the rows of
the closed space, spelled by the same rule; for the whole space of a degree
they are those of `--generate-basis`. A long input is echoed on lines of at
most 100 columns, continued after a comma, or before a ` + ` or ` - ` term of
a long function (the older groups print the echo on one line):

```bash
crystod-group --basis "(x+y+z)^4" --pg 7m | sed -n 1,7p
```

```
* Point group *
7m

* Input basis functions *
 x^4 + 4 x^3 y + 4 x^3 z + 6 x^2 y^2 + 12 x^2 yz + 6 x^2 z^2 + 4 xy^3 + 12 xy^2 z + 12 xyz^2
   + 4 xz^3 + y^4 + 4 y^3 z + 6 y^2 z^2 + 4 yz^3 + z^4
```

Not in these modes: the axial-vector components Rx, Ry, Rz (the older axial
groups refuse them too), irrational coefficients (the functions of these
groups are rational, and the older families take only the irrational numbers
of their own field, `tau` or `sqrt(2)`), and degrees above 19.

:::{dropdown} Errors
The axial-vector components, a coefficient outside Q, an unknown symbol and
a degree above 19 are refused on stderr with exit status 1; the sentences
name the canonical symbol and break at 100 columns as those of the older
groups:

```bash
crystod-group --basis Rz --pg 72
```

```
ERROR: basis function "Rz" contains an axial component (Rx, Ry, Rz); the point group 72 takes
  polynomials in x, y, z only.
```

```bash
crystod-group --basis "sqrt(2)*x" --pg 72
```

```
ERROR: basis function "sqrt(2)*x" has a coefficient outside Q.
  Coefficients: rational numbers.
```

```bash
crystod-group --basis "tau*x" --pg 72
```

```
ERROR: basis function "tau*x" uses unsupported symbols: tau
```

```bash
crystod-group --basis x^20 --pg 72
```

```
ERROR: basis function "x^20" has degree 20; the point group 72 accepts polynomials up to degree 19.
```

With a longer symbol the last word goes to a second line
(`--basis x^20 --pg D18h`):

```
ERROR: basis function "x^20" has degree 20; the point group 18/mmm accepts polynomials up to degree
  19.
```

An order outside 1 to 19 ends as for the older groups, with the usage and
the line of argparse (exit status 2):

```bash
crystod-group --generate-basis --order 20 --pg 72 2>&1 | tail -1
```

```
crystod-group: error: argument --order: 20 is out of range for the point group 72 (1-19).
```
:::

:::{dropdown} From Python (`crystod.group`)
`icosahedral_generate_basis_text(pg, orders, show_irrep_table=False)` (the
text of `--generate-basis`, each order once and in ascending order) and
`icosahedral_degree_decomposition(pg, n)` (the rows of the polynomials of
degree n resolved by the degree l of the harmonics, as
`[(l, row, multiplicity), ...]` with l descending, a pair row counted once)
take the 69 symbols and their aliases with the return types they have for
the older axial groups (section 02-23, dropdown "From Python"); the orders
run from 1 to 19. These are the two functions of these modes; every other
function of `crystod.group` that the 69 groups do not serve
(`icosahedral_table_text`, `icosahedral_classes`,
`icosahedral_partner_sets`, ...) keeps raising `ValueError` naming itself.
`python -m crystod.generate_basis_function` and
`python -m crystod.basis_function` print the output of `crystod-group`. The
engine is the module `crystod.axial_basis`, which `crystod.group` imports at
the first call of these functions with one of the 69 groups.

```python
>>> from crystod import group
>>> group.icosahedral_degree_decomposition("72", 2)
[(2, 'A1', 1), (2, 'E1', 1), (2, 'E2', 1), (0, 'A1', 1)]
>>> group.icosahedral_degree_decomposition("7m", 7)[:2]
[(7, 'A1', 2), (7, 'A2', 1)]
>>> [entry for entry in group.icosahedral_degree_decomposition("D18h", 19) if entry[1] == "A1u"]
[(19, 'A1u', 1)]
>>> text = group.icosahedral_generate_basis_text("C7v", [7])
>>> [line for line in text.splitlines() if line.startswith("  A2:")]
['  A2: [7 x^6 y - 35 x^4 y^3 + 21 x^2 y^5 - y^7]']
>>> once = group.icosahedral_generate_basis_text("D7", [1, 3])
>>> group.icosahedral_generate_basis_text("D7", [3, 1, 3]) == once
True
>>> try:
...     group.icosahedral_generate_basis_text("72", [20])
... except ValueError as error:
...     print(f"ValueError: {error}")
...
ValueError: --order 20 is out of range for the point group 72 (1-19).
>>> try:
...     group.icosahedral_table_text("72")
... except ValueError as error:
...     print(f"ValueError: {error}")
...
ValueError: icosahedral_table_text is not yet supported for the point group 72.
```
:::

:::{dropdown} Validation
Testsuite section 02-40 checks:

- for all 69 groups the default run: every printed function lies in its row
  (the test's own projectors, built from its own matrices and the characters of
  the table), the numbers
  of functions equal multiplicity times dimension, and the input and closed
  blocks equal those of `12mm`;
- the first occurrences of 02-40-B for the 11 groups of the list (no
  function one degree lower, one at the stated degree);
- the equality with `12`, `12mm`, `1222`, `12/m` and `12/mmm` at low orders
  for one group of each of the five families;
- the reducible characters against a numerical evaluation of $h_d$ and the
  place of the legend;
- `--basis` on 72, -16 and 18/mmm: the closed space against the test's own
  orbit, its characters, the rows and the functions, with an input that is
  not closed (x^2) and one of two degrees (x + z^2);
- the error sentences word for word with their exit status, the Python API,
  every output line ASCII and within 100 columns, and the transcripts of the
  example README.

The statements of this section were also checked outside the test suite
when it was written: the row rule of 02-40-A against the decompositions of
the orders 1 to 19 of all 69 groups (1311 decompositions) and against the
11316 functions of the orders 1 to 8; the tables of 02-40-B; the equality
with the twelvefold groups of the orders below n/2 and 6 (312 blocks); the
formula of 02-40-C against $h_d$ of the eigenvalues for d up to 19; and the
numbers of the worked example.
:::

## 02-41. Basis functions centred on the Wyckoff positions of a structure (`--basis -c POSCAR`)

*Example directory: `example/02-41_site_basis_function` (testsuite section 02-41; not in the pip package)*

`--basis FUNC [FUNC ...] -c POSCAR` places the functions on the atomic sites
of a structure instead of the origin. For every special k point of the space
group (or the one of `--kpoint`) and every Wyckoff orbit of the elements, it
prints the irreps of the little group of k carried by the Bloch sums of the
functions centred on the sites of that orbit, with the symmetry-adapted
functions of each irrep. With `--displacement` it also prints the atomic
displacements that share an irrep with those functions.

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

The report file name is
`basis_<formula>_<functions>[_<elements>][_at_<points>][_disp[_<elements>]][_<k>]`:
each function with `+` written `p`, `-` written `m`, `/` written `d` and the
other signs dropped (`2z^2-x^2-y^2` gives `2z2mx2my2`), the elements of
`--element` and of `--displacement` once each, in the order of the structure,
the points of `--center` (`0.5-0.5-0`), and the k point by its name, or by
its coordinates when it has none. `--no-files` prints the same report and
saves nothing.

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

Here Sr is at the origin (Sr 1a, Ti 1b, O 3c). The axial vector centred on Ti
is R5- at R, and the O displacements contain R5- once: the O displacement
pattern R5- transforms as the axial vector centred on Ti. It is the irrep of
the antiphase octahedral tilts (a0a0c- in Glazer notation, the order
parameter of the I4/mcm phase), which in the cell with Ti at the origin
(`POSCAR_SrTiO3_Pm-3m`, Ti 1a, Sr 1b, O 3d) is labelled R4+; the README of
the example directory has the full survey of that cell and of
`POSCAR_CaTiF6_Fm-3m`.

### 02-41-A. Atomic sites and the rows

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

### 02-41-B. The functions of each irrep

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

### 02-41-C. The displacements and the shared irreps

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

### 02-41-D. The two origins of SrTiO3

The two cells of the example describe the same SrTiO3: the first has Ti at
the origin, the second Sr. The irreps of the axial vector centred on each
atom and of the O displacements are:

| k | Rx Ry Rz on Ti, Ti at the origin | Rx Ry Rz on Ti, Sr at the origin | Rx Ry Rz on Sr, Ti at the origin | O displacements, Ti at the origin | O displacements, Sr at the origin |
|---|---|---|---|---|---|
| GM | GM4+ | GM4+ | GM4+ | 2 GM4- + GM5- | 2 GM4- + GM5- |
| R | R4+ | R5- | R5- | R1+ + R3+ + R4+ + R5+ | R2- + R3- + R4- + R5- |
| X | X3+ + X5+ | X1- + X5- | X1- + X5- | X1+ + X3- + X4- + X5+ + 2 X5- | X1+ + X2+ + X3- + 2 X5+ + X5- |
| M | M3+ + M5+ | M2+ + M5+ | M2+ + M5+ | M1+ + M2+ + M3+ + M3- + M4+ + M5+ + M5- | M1+ + M2+ + M2- + M3+ + M4+ + M5+ + M5- |

The functions on Ti in one cell and on Sr in the other carry the same labels:
a shift of the origin by (1/2, 1/2, 1/2) exchanges R4+ and R5-, X3+ and
X1-, X5+ and X5-, M3+ and M2+. In both cells the O displacements share the
irreps of the axial vector on Ti at R (R4+, R5-) and at M (M3+ and M5+, M2+
and M5+), among them those of the antiphase and the in-phase octahedral tilts
(R4+ and M3+ with Ti at the origin, R5- and M2+ with Sr at the origin).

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

| Input | Command | Output |
|---|---|---|
| a structure | `crystod-group --generate-basis -c POSCAR` | terminal: `* Space group *`, `* Input basis functions *` (one line per order), `* Atomic sites (primitive) *` and, per special k point and order, `* Irreducible representations for basis functions at K: TITLE *`; saved as `basis_<formula>_order1-2-3` |
| one order | `crystod-group --generate-basis -c POSCAR --order 2` | the 2nd order only; saved as `basis_<formula>_order2` |
| some elements, one k point | `crystod-group --generate-basis -c POSCAR --element Ti --kpoint R` | the three orders on the Ti sites at R; saved as `basis_<formula>_order1-2-3_Ti_R` |
| with the displacements | `crystod-group --generate-basis -c POSCAR --order 2 --element Ti --displacement O` | after each block where an irrep is shared, `* Atomic displacements that transform as the basis functions at K: TITLE *`; saved as `basis_<formula>_order2_Ti_disp_O` |

The report file name is `basis_<formula>_order<N>[-<N>...]` followed by the
suffixes of section 02-41 (`_<elements>`, `_at_<points>`,
`_disp[_<elements>]`, `_<k>`). `--no-files` prints the same report and saves
nothing.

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

Ti is at the origin of this cell, so its rows are those of
`crystod-group --generate-basis --sg 221 --kpoint 1/2 1/2 1/2`. On Sr (1b)
the same monomials carry the labels times the character of A2u at R
(R5+ for x, y, z; R2-, R3-, R4- for the quadratic ones), the shift of the
origin of section 02-41-D.

### 02-42-A. Layout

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
