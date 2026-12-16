# crystod-group: non-crystallographic point groups

The modes of [crystod-group](crystod-group.md) for the point groups that are
not crystallographic (quasicrystals, molecules such as C60, linear molecules).
Find the task in the table and follow the link to its section. The options are
those of [crystod-group](crystod-group.md); `--pg` takes the symbols of
[Point groups](#point-groups).

% Task table: the rows of the point groups that are not crystallographic, one
% group of rows per mode flag (the bold rows), in the order of the mode flags
% of the task table of crystod-group.md. Inside a group: the icosahedral /
% pentagonal / decagonal point groups, then the octagonal and dodecagonal point
% groups, then the axial point groups of order 7 to 18, then the point groups
% of linear molecules (`--table` only); one command per row.
% A new variant of a mode goes into the group of that mode. Do not add rows by
% feature or by date. Keep the text above the table to a few lines.
% The sections keep their numbers 02-NN of the command group 02 (the numbers
% of example/ and testsuite.py) and stand in the order of the numbers.

| I want to ... | command | section |
|---|---|---|
| **`--product`: direct products of irreps** | | |
| multiply irreps of an icosahedral, pentagonal or decagonal point group | `crystod-group --product E1 E1 --pg 5m` | [02-23](#02-23-pentagonal-point-groups---point-group-5-5m-52--5m--10m2) |
| the same for an octagonal or dodecagonal point group | `crystod-group --product E1 E1 --pg 822 --symmetric --antisymmetric` | [02-26](#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm) |
| the same for an axial point group with a principal axis of order 7 to 18, here the selection rule of a transition of a D9h molecule (C9H9-) | `crystod-group --product "E1'" "E2'" --pg -18m2` | [02-37](#02-37-character-modes-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---product---jahn-teller---decompose---ligand-field---table---spinor) |
| **`--correlate`: correlation of the irreps of a group and a subgroup** | | |
| get the correlation table of an icosahedral, pentagonal or decagonal point group and a subgroup | `crystod-group --correlate --pg 10/mmm --subgroup -10m2` | [02-25](#02-25-decagonal-point-groups---point-group-10-10m-1022-10mm-10mmm) |
| the same for an octagonal or dodecagonal point group, one column per orientation (with `--spinor` also the double-valued rows) | `crystod-group --correlate --pg 8/mmm --subgroup 4/mmm` | [02-35](#02-35-correlations-and-cosets-of-the-octagonal-and-dodecagonal-point-groups---correlate---coset) |
| the same for an axial point group with a principal axis of order 7 to 18, here the levels of a D7h molecule (C7H7+) in C7v | `crystod-group --correlate --pg -14m2 --subgroup 7m` | [02-38](#02-38-correlations-and-cosets-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---correlate---coset) |
| **`--isotropy`: isotropy subgroups of a point group (icosahedral or axial)** | | |
| know which symmetry an order parameter leaves in a point group with a fivefold or tenfold axis (the H x h Jahn-Teller problem of C60, the phason strain of a quasicrystal) | `crystod-group --isotropy --pg m-3-5 --irrep Hg` | [02-12](#02-12-isotropy-subgroups-of-the-point-groups-with-a-fivefold-axis---isotropy) |
| list the Landau free-energy terms of an irrep of such a point group | `crystod-group --isotropy --pg m-3-5 --irrep T1u --invariants --degree 6` | [02-12](#02-12-isotropy-subgroups-of-the-point-groups-with-a-fivefold-axis---isotropy) |
| know which symmetry an order parameter leaves in an octagonal or dodecagonal point group (with `--invariants` the Landau free-energy terms) | `crystod-group --isotropy --pg 8mm --irrep E1` | [02-29](#02-29-isotropy-subgroups-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---isotropy) |
| the same in an axial point group with a principal axis of order 7, 9, 11 or 13 to 18, or `-16`, `-162m`, `-20`, `-202m`, `-24`, `-242m` | `crystod-group --isotropy --pg 72 --irrep E1` | [02-29](#02-29-isotropy-subgroups-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---isotropy) |
| **`--table`: character tables** | | |
| see the exact character table of an icosahedral point group, I (`235` = `532`) or I_h (`m-3-5`) | `crystod-group --table --pg m-3-5` | [02-22](#02-22-icosahedral-point-groups---point-group-235-m-3-5) |
| see the exact character table of a pentagonal point group (`5`, `-5`, `52`, `5m`, `-5m`, `-10`, `-10m2`) | `crystod-group --table --pg -5m` | [02-23](#02-23-pentagonal-point-groups---point-group-5-5m-52--5m--10m2) |
| see the exact character table of a decagonal point group (`10`, `10/m`, `1022`, `10mm`, `10/mmm`) | `crystod-group --table --pg 10/mmm` | [02-25](#02-25-decagonal-point-groups---point-group-10-10m-1022-10mm-10mmm) |
| see the exact character table of an octagonal or dodecagonal point group (`8`, `-8`, `8/m`, `822`, `8mm`, `-82m`, `8/mmm`, `12`, `-12`, `12/m`, `1222`, `12mm`, `-122m`, `12/mmm`) | `crystod-group --table --pg 8/mmm` | [02-26](#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm) |
| see the exact character table of an axial point group with a principal axis of order 7, 9, 11 or 13 to 18 (`7`, `-7`, `-14`, `72`, ..., `18/mmm`), or of `-16`, `-162m`, `-20`, `-202m`, `-24`, `-242m` | `crystod-group --table --pg 72` | [02-27](#02-27-axial-point-groups-with-a-principal-axis-of-order-7-to-18---table---point-group-7--18mmm) |
| see the double-group (spinor) character table of an axial point group with a principal axis of order 7 to 18 | `crystod-group --table --pg 72 --spinor` | [02-37](#02-37-character-modes-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---product---jahn-teller---decompose---ligand-field---table---spinor) |
| see the Character Table of a point group of linear molecules, D\*h (`D_infh`, `Dinfh`, `"D*h"`) or C\*v (`C_infv`, `Cinfv`, `"C*v"`), to check by hand the decompositions of `crystod-mol` | `crystod-group --table --pg D_infh` | [02-34](#02-34-point-groups-of-linear-molecules-cv-dh) |
| **`--basis`: irreps of given functions** | | |
| classify basis functions in an icosahedral, pentagonal or decagonal point group | `crystod-group --basis x y z --pg 5` | [02-23](#02-23-pentagonal-point-groups---point-group-5-5m-52--5m--10m2) |
| classify basis functions in an octagonal or dodecagonal point group | `crystod-group --basis x y z --pg -82m` | [02-26](#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm) |
| classify basis functions in an axial point group with a principal axis of order 7 to 18 (rational coefficients, degrees up to 19) | `crystod-group --basis x^3 --pg 9m` | [02-40](#02-40-basis-functions-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---basis---generate-basis) |
| **`--generate-basis`: basis functions of every irrep** | | |
| list the basis functions of every irrep of an icosahedral, pentagonal or decagonal point group, order by order (orders 1 to 15 with `--order`) | `crystod-group --generate-basis --point-group 532` | [02-22](#02-22-icosahedral-point-groups---point-group-235-m-3-5) |
| the same for an octagonal or dodecagonal point group (orders 1 to 15 with `--order`) | `crystod-group --generate-basis --point-group 8/mmm --order 4` | [02-26](#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm) |
| the same for an axial point group with a principal axis of order 7 to 18 (orders 1 to 19 with `--order`), here the first A1u function of D18h | `crystod-group --generate-basis --point-group 18/mmm --order 19` | [02-40](#02-40-basis-functions-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---basis---generate-basis) |
| **`--ligand-field`: crystal-field splitting** | | |
| split an orbital in an icosahedral, pentagonal or decagonal point group, here in the double group | `crystod-group --ligand-field d --pg -10m2 --spinor` | [02-23](#02-23-pentagonal-point-groups---point-group-5-5m-52--5m--10m2) |
| split an orbital in an octagonal or dodecagonal point group, here in the double group | `crystod-group --ligand-field p --pg -82m --spinor` | [02-26](#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm) |
| split an orbital in an axial point group with a principal axis of order 7 to 18 (molecules of D7h, D8d, D9h), here in the double group | `crystod-group --ligand-field d --pg -14m2 --spinor` | [02-37](#02-37-character-modes-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---product---jahn-teller---decompose---ligand-field---table---spinor) |
| **`--multiplet`: multi-electron terms** | | |
| get the terms of a configuration in an icosahedral, pentagonal or decagonal point group | `crystod-group --multiplet "E1''^2" --pg -10m2` | [02-23](#02-23-pentagonal-point-groups---point-group-5-5m-52--5m--10m2) |
| get the terms of a configuration in an octagonal or dodecagonal point group | `crystod-group --multiplet "E2^2" --pg 8mm --orbital d` | [02-26](#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm) |
| the same in an axial point group with a principal axis of order 7 to 18, here two electrons in the d(xz, yz) pair E1 of D7 with their Coulomb energies | `crystod-group --multiplet "E1^2" --pg 72 --orbital d` | [02-39](#02-39-property-tensors-and-multi-electron-terms-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---tensor---multiplet) |
| **`--coset`: coset decomposition** | | |
| get the cosets of a subgroup in an icosahedral, pentagonal or decagonal point group | `crystod-group --coset --pg -10m2 --subgroup m` | [02-24](#02-24-tensors-and-cosets-of-the-point-groups-with-a-fivefold-axis---tensor---coset) |
| the same in an octagonal or dodecagonal point group | `crystod-group --coset --pg 8/mmm --subgroup 4/mmm` | [02-35](#02-35-correlations-and-cosets-of-the-octagonal-and-dodecagonal-point-groups---correlate---coset) |
| the same in an axial point group with a principal axis of order 7 to 18 | `crystod-group --coset --pg 18/mmm --subgroup 6/mmm` | [02-38](#02-38-correlations-and-cosets-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---correlate---coset) |
| **`--jahn-teller`: Jahn-Teller active modes** | | |
| find the Jahn-Teller active modes in an icosahedral, pentagonal or decagonal point group | `crystod-group --jahn-teller E1 --pg 5m` | [02-23](#02-23-pentagonal-point-groups---point-group-5-5m-52--5m--10m2) |
| the same in an octagonal or dodecagonal point group | `crystod-group --jahn-teller E2 --pg 8mm` | [02-26](#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm) |
| the same in an axial point group with a principal axis of order 7 to 18 | `crystod-group --jahn-teller E1 --pg 72` | [02-37](#02-37-character-modes-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---product---jahn-teller---decompose---ligand-field---table---spinor) |
| **`--decompose`: reduction of a representation** | | |
| decompose a representation into irreps from its characters in an icosahedral, pentagonal or decagonal point group (the characters may contain the golden ratio `tau`) | `crystod-group --decompose --pg -10m2 --characters 3 tau 1-tau -1 1 tau-2 -1-tau 1` | [02-23](#02-23-pentagonal-point-groups---point-group-5-5m-52--5m--10m2) |
| the same in an octagonal or dodecagonal point group (the characters may contain `sqrt(2)` or `sqrt(3)`) | `crystod-group --decompose --pg 822 --characters 3 sqrt2-1 1 -1-sqrt2 -1 1 -1` | [02-26](#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm) |
| the same in an axial point group with a principal axis of order 7 to 18 (the characters may contain the symbols ck = 2cos(2 pi k / M) of its table) | `crystod-group --decompose --pg 72 --characters 3 1+c1 1+c2 1+c3 -1` | [02-37](#02-37-character-modes-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---product---jahn-teller---decompose---ligand-field---table---spinor) |
| **`--tensor`: allowed form of property tensors** | | |
| get a property tensor of an icosahedral, pentagonal or decagonal point group | `crystod-group --tensor elastic --pg m-3-5` | [02-24](#02-24-tensors-and-cosets-of-the-point-groups-with-a-fivefold-axis---tensor---coset) |
| get the phason and phonon-phason elastic constants of an icosahedral quasicrystal | `crystod-group --tensor phason-elastic --pg m-3-5` | [02-24](#02-24-tensors-and-cosets-of-the-point-groups-with-a-fivefold-axis---tensor---coset) |
| get the phason elastic constants of a pentagonal, decagonal, octagonal or dodecagonal quasicrystal (a quasiperiodic plane and a periodic axis) | `crystod-group --tensor phason-elastic --pg 10/mmm` | [02-36](#02-36-generalized-elasticity-of-the-quasicrystals-with-a-quasiperiodic-plane---tensor-phason-elastic-phonon-phason) |
| get its phonon-phason coupling constants | `crystod-group --tensor phonon-phason --pg 10/mmm` | [02-36](#02-36-generalized-elasticity-of-the-quasicrystals-with-a-quasiperiodic-plane---tensor-phason-elastic-phonon-phason) |
| get a property tensor of an octagonal or dodecagonal point group | `crystod-group --tensor piezoelectric --pg -82m` | [02-26](#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm) |
| the same for an axial point group with a principal axis of order 7 to 18 (the form of its cylindrical limit group, here D_infinity) | `crystod-group --tensor elastic --pg 72` | [02-39](#02-39-property-tensors-and-multi-electron-terms-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---tensor---multiplet) |

## Point groups

% The one list of the point-group families of crystod-group. The sections of
% this page and of crystod-group.md do not repeat it: they link here.

Every `--pg` mode takes the 129 point groups of the first six rows; the two
point groups of linear molecules take `--table` only. The Schoenflies symbol is also read for
the groups that are not crystallographic (`D5d`, `D7h`).

| Point groups | `--pg` | Sections |
|---|---|---|
| 32 crystallographic | `1`, `-1`, `2`, `m`, ..., `m-3m` | [crystod-group](crystod-group.md) |
| icosahedral (2) | `235` (= `532`), `m-3-5` | [02-22](#02-22-icosahedral-point-groups---point-group-235-m-3-5), [02-12](#02-12-isotropy-subgroups-of-the-point-groups-with-a-fivefold-axis---isotropy), [02-24](#02-24-tensors-and-cosets-of-the-point-groups-with-a-fivefold-axis---tensor---coset) |
| pentagonal (7) | `5`, `-5`, `52`, `5m`, `-5m`, `-10`, `-10m2` | [02-23](#02-23-pentagonal-point-groups---point-group-5-5m-52--5m--10m2), [02-12](#02-12-isotropy-subgroups-of-the-point-groups-with-a-fivefold-axis---isotropy), [02-24](#02-24-tensors-and-cosets-of-the-point-groups-with-a-fivefold-axis---tensor---coset), [02-36](#02-36-generalized-elasticity-of-the-quasicrystals-with-a-quasiperiodic-plane---tensor-phason-elastic-phonon-phason) |
| decagonal (5) | `10`, `10/m`, `1022`, `10mm`, `10/mmm` | [02-25](#02-25-decagonal-point-groups---point-group-10-10m-1022-10mm-10mmm), [02-12](#02-12-isotropy-subgroups-of-the-point-groups-with-a-fivefold-axis---isotropy), [02-24](#02-24-tensors-and-cosets-of-the-point-groups-with-a-fivefold-axis---tensor---coset), [02-36](#02-36-generalized-elasticity-of-the-quasicrystals-with-a-quasiperiodic-plane---tensor-phason-elastic-phonon-phason) |
| octagonal (7) and dodecagonal (7) | `8`, `-8`, `8/m`, `822`, `8mm`, `-82m`, `8/mmm`, `12`, `-12`, `12/m`, `1222`, `12mm`, `-122m`, `12/mmm` | [02-26](#02-26-octagonal-and-dodecagonal-point-groups---point-group-8--12mmm), [02-29](#02-29-isotropy-subgroups-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---isotropy), [02-35](#02-35-correlations-and-cosets-of-the-octagonal-and-dodecagonal-point-groups---correlate---coset), [02-36](#02-36-generalized-elasticity-of-the-quasicrystals-with-a-quasiperiodic-plane---tensor-phason-elastic-phonon-phason) |
| axial with a principal axis of order 7 to 18 (69) | `7`, `-7`, `-14`, `72`, `7m`, `-7m`, `-14m2`, ..., `18/mmm` (orders 7, 9, 11, 13 to 18) and `-16`, `-162m`, `-20`, `-202m`, `-24`, `-242m` | [02-27](#02-27-axial-point-groups-with-a-principal-axis-of-order-7-to-18---table---point-group-7--18mmm), [02-29](#02-29-isotropy-subgroups-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---isotropy), [02-37](#02-37-character-modes-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---product---jahn-teller---decompose---ligand-field---table---spinor), [02-38](#02-38-correlations-and-cosets-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---correlate---coset), [02-39](#02-39-property-tensors-and-multi-electron-terms-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---tensor---multiplet), [02-40](#02-40-basis-functions-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18---basis---generate-basis) |
| linear molecules (2), `--table` only | `C_infv`, `D_infh` | [02-34](#02-34-point-groups-of-linear-molecules-cv-dh) |

## 02-12. Isotropy subgroups of the point groups with a fivefold axis (`--isotropy`)

*Example directory: `example/02-12_point_group_isotropy` (testsuite section 02-12)*

`--isotropy --point-group PG --irrep IR` answers which symmetry an order
parameter of one irrep leaves in a point group with a fivefold or tenfold axis
([Point groups](#point-groups)): one row per conjugacy class of isotropy
subgroups, with the direction, the order and the index (the number of
domains). `--invariants` adds the Landau expansion.

:::{dropdown} Typical questions and what the command prints
These groups have no lattice, so the space-group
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
--irrep IR --invariants` (section 02-04).
:::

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

- `* Basis of the order parameter *`: the partner functions f1 ... fd; the
  order parameter is eta = a1 f1 + ... + ad fd.
- `Hg(a,a,0,a,0)` is the direction in the coefficients of f1 ... f5; here
  a (xy + yz + xz), a quadrupole along [111], with the symmetry -3m (D3d).
- `subgroup` is the type of the isotropy subgroup, `order` its order and
  `index` = |G|/|H| the number of domains.
- One row per conjugacy class, sorted by the index; the last row is always
  the kernel of the irrep. Every number is exact.

:::{dropdown} Details of the output
* `* Point group *` is the canonical symbol (`--pg Ih` prints `m-3-5`), and
  `* Irrep *` the Mulliken name of the irrep, typed as a Mulliken name, in
  Bethe notation (`GM5+`) or in the bracket form (`"GM5+ [Hg]"`), with the
  dimension of the order parameter.
* **Basis of the order parameter.** The partner functions f1 ... fd that
  define the components: the order parameter is eta = a1 f1 + ... + ad fd.
  For 235 and m-3-5 they are the harmonic partner set of the lowest degree
  that contains the irrep, each divided by its common factor, as
  `--generate-basis` prints them (section 02-22-C); for T1g of m-3-5 they are
  the axial vector [Rx, Ry, Rz]. For the pentagonal and decagonal point groups
  they are the functions of `--generate-basis` of the lowest order that contains
  the irrep.
  The identity irrep has the constant `1`. A long list is wrapped as
  `--generate-basis` wraps it.
* **Rows.** `Hg(a,a,0,a,0)` is the direction: the general vector of the fixed
  space of one representative subgroup, in the coefficients of f1 ... f5, with
  the parameters a, b, c, ...; `subgroup` is its type, `order` its order and
  `index` = |G|/|H| the number of domains (equivalent directions). Here
  (a,a,0,a,0) = a (xy + yz + xz), a quadrupole along [111], has the
  symmetry -3m (D3d).
* **One row per conjugacy class**, sorted by the index and then by the order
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
* **The chain of Hg.** -5m (one parameter), -3m (one), mmm (two), 2/m (three)
  and -1 (five, the general direction). The last row is always the kernel of
  the irrep (here -1 = {E, i}: the inversion acts trivially on Hg).
* Every number is exact. The command checks that the action of the generators
  on the printed functions gives the matrices of the irrep, that their traces
  are the characters, that dim Fix(H) equals (1/|H|) sum chi(h), and that the
  stabiliser of the printed direction is exactly the printed subgroup.
:::

:::{dropdown} Limits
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
:::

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

## 02-22. Icosahedral point groups (`--point-group 235`, `m-3-5`)

*Example directory: `example/02-22_icosahedral_point_groups` (testsuite section 02-22)*

`235` (= `532`) is the icosahedral rotation group I and `m-3-5` the full
group I_h with the g/u labels ([Point groups](#point-groups)). CrystOD
computes everything for them exactly, with the golden ratio
tau = (1 + sqrt(5))/2, and every mode prints its output in the format of the
32 point groups.

:::{dropdown} The two groups and the modes that take them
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
:::

```{seealso}
**Theory:** [Icosahedral point groups I and I_h](theory-representations.md#icosahedral-point-groups-i-and-i_h) —
the setting, the irreps, the partner sets and the l shells up to l = 15.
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

- The blocks are those of `--generate-basis` for the 32 groups (section 02-16).
- The characters are exact: `tau` = 1.618..., `1-tau` = -1/tau = -0.618...
- Every function has coprime integer coefficients P + Q tau (a common factor
  is dropped); `(-3 + 3tau)` is 3/tau.
- Fixed partner order under the cubic subgroup 23: T1, T2 like x, y, z; G an
  invariant, then x, y, z; H like dxy, dyz, dz2, dxz, dx2-y2.

:::{dropdown} Details of the output
* The blocks are those of `--generate-basis` for the 32 groups
  (section 02-16): `* Point group *` echoes the symbol as typed, and every
  order has its monomials, the closed space, the reducible characters, the
  decomposition and the functions of each irrep.
* The characters are exact: `tau` = (1 + sqrt(5))/2 = 1.618... and `1-tau` =
  -1/tau = -0.618... They are never rounded to decimals.
* `* Decomposition *` gives the multiplicity of every irrep (`1.0 [T2]`), and
  `* Irreducible representations for basis functions *` lists, for each irrep,
  a basis of its space: `T1: [x^3 + xy^2 + xz^2, ...]` is x, y, z times
  r^2 = x^2 + y^2 + z^2, written out. As for the 32 groups, every function has
  coprime integer coefficients P + Q tau, so a common factor is dropped: `xyz`
  is the first partner of G and `-x^2 - y^2 + 2 z^2` the dz2-type partner of H.
  A coefficient such as `(-3 + 3tau)` is -3 + 3 tau = 3/tau.
* The partners are listed in a fixed order: under the cubic subgroup 23 the
  three functions of a T1 or T2 go like x, y, z, the first function of G is
  invariant and the other three go like x, y, z, and the five functions of H
  follow the real d orbitals dxy, dyz, dz2, dxz, dx2-y2. Up to these common
  factors they transform with the fixed orthogonal matrices of the theory
  section; `crystod.group.icosahedral_partner_sets` gives the partners with
  their factors (`10 xyz`, `2 xy`, `(1/sqrt(3)) (-x^2 - y^2 + 2 z^2)`;
  02-22-F).
* An irrep list longer than 100 columns is printed with one function per line,
  aligned after the `[`; a function longer than one line continues before a
  ` + ` or ` - ` term. The `basis:` line of `* Closed basis-function space *`
  and, from order 4 on, the `* Input basis functions *` line of
  `--generate-basis` are filled up to 100 columns and broken after a comma:
  the `basis:` line continues aligned after the `[`, the input line with one
  blank. The input line of `--basis` is never wrapped (as for the 32 groups).
:::

### 02-22-A. Symbols and the setting

The table gives the accepted symbols; the setting is fixed: the twofold axes
along x, y and z, the threefold axes along <111>, and the fivefold axes along
(0, +-1, +-tau), (+-1, +-tau, 0) and (+-tau, 0, +-1).

| group | order | symbols accepted by `--pg` / `--point-group` | irreps |
|---|---|---|---|
| I (rotations only) | 60 | `235` (International Tables), `532`, `I`, `Y` | A, T1, T2, G, H |
| I_h = I x {E, i} | 120 | `m-3-5` (International Tables), `-5-3m`, `-5-32/m`, `2/m-3-5`, `532/m`, `53m`, `-53m`, `m35`, `m-5`, `Ih`, `I_h`, `Yh`, `Y_h` | Ag, T1g, T2g, Gg, Hg, Au, T1u, T2u, Gu, Hu |

:::{dropdown} Symbols, setting and classes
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
:::

### 02-22-B. Character tables (`--table`, `--spinor`)

`--table` prints the exact character table; `--spinor` adds the double group.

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

- The layout is that of `--table` for the 32 groups (section 02-01).
- The brackets hold the CrystOD labels GM1 ... GM5 of 02-22-F.
- `--pg 235` prints the first five columns with the rows A, T1, T2, G and H.

:::{dropdown} Details of the output
The layout is that of `--table` for the 32 groups (section 02-01): the classes
with their sizes in parentheses and one row per irrep, with the Mulliken name
and the Bethe notation in brackets (` T1g [GM2+]`).
The characters are exact: `tau` = 1.618..., `1-tau` = -1/tau = -0.618...,
`tau-1` = 1/tau and `-tau`. `--pg 235` prints the first five columns with the
rows A, T1, T2, G and H. The brackets hold the CrystOD labels GM1 ... GM5 of
02-22-F, which are also accepted as input; the other blocks print the Mulliken
names alone.
:::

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
([section 02-14](crystod-group.md#02-14-double-group-tables-of-the-point-groups---table---spinor)).
:::

### 02-22-C. Basis functions (`--generate-basis`, `--basis`)

`--order` takes the orders 1 to 15; from the 4th order on an irrep can occur
more than once in one order, and its list then holds all its functions:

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

- `2.0 [Hg]`: the list `Hg: [...]` holds both sets, five functions each,
  highest l first.
- Which l each set has is not printed (see the theory section).

:::{dropdown} Details of the output
The first function of `Gg` is the cubic invariant
x^4 + y^4 + z^4 - 3(x^2 y^2 + y^2 z^2 + z^2 x^2) (the first partner of G is
invariant under m-3). `2.0 [Hg]` means two sets of Hg, and the list `Hg: [...]`
holds both, five functions each: first the harmonics of degree l = 4, then
the d-type set of l = 2 times r^2 (`x^3 y + xy^3 + xyz^2` is xy r^2). Within
an irrep the sets come in the order highest l first. Which l each set has is
not printed; the theory section gives the l content of every order (the
harmonics of degree l = n, n-2, ... times powers of r^2) and the lowest degree
of each irrep.
:::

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

`--basis` classifies given functions in the same way:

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

:::{dropdown} Inputs accepted by `--basis`
`--basis` classifies given functions in the same way: polynomials of degree 1
to 15 in x, y, z with rational, tau or sqrt(5) coefficients (`sqrt(5)*x` is
read as `(-1 + 2tau) x`), and the axial-vector
components `Rx`, `Ry`, `Rz` (linear only). The closed space is the span of the
images of the input under the group; its basis and the functions of the irreps
follow the rules of `--generate-basis` above.
:::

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

The calculator modes print the blocks of the 32 groups, line for line, with
exact characters. The ligand-field splitting of an f shell:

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

- s, p, d and f give Ag, T1u, Hg and T2u + Gu (A, T1, H and T2 + G with
  `--pg 235`).
- `--spinor` and a J multiplet (`--ligand-field J=15/2`, `f9`): dropdown below.

:::{dropdown} Double group and J multiplets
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
:::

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
group to a subgroup H; the table has one column, valid for every conjugate
subgroup of the type:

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

- T1 and T2 both become T; G and H split into A + T and E + T.
- `--pg 235 --subgroup 23` gives the same rows without g and u.
- Other subgroup types and the pentagonal subgroups: dropdowns below.

:::{dropdown} Subgroup types, symbols and `--spinor`
`--correlate --pg ICO --subgroup H` restricts every irrep of the icosahedral
group to a subgroup H (with `--spinor` also the double-valued rows of the
double tables, [section 02-33](crystod-group.md#02-33-compatibility-relations-of-double-valued-irreps---correlate---correlate-kpath---spinor):
`--correlate --pg m-3-5 --subgroup m-3 --spinor` gives the splitting of the
spin-orbit levels in the cubic approximant). Every operation type of I and I_h forms one class, so
the class of an operation of H follows from its trace and determinant, and
the table has one column, valid for every conjugate subgroup of the type:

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

:::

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

:::{dropdown} Refused subgroup types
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
:::

### 02-22-F. Irrep labels and what is not available

The character tables add the Bethe notation of CrystOD in brackets (table
below), and these labels are accepted wherever an irrep is typed. Not
available: `--tensor` with `-c POSCAR` or `--sg`, spinor basis functions,
other settings and the MCP server.

| Mulliken (I) | Bethe notation | I_h | quasicrystal literature |
|---|---|---|---|
| A | GM1 | Ag = GM1+, Au = GM1- | Gamma1 |
| T1 (character tau at C5) | GM2 | T1g = GM2+ (axial vector), T1u = GM2- (polar vector) | Gamma3 (the phonon vector) |
| T2 | GM3 | T2g = GM3+, T2u = GM3- | Gamma3' (the phason) |
| G | GM4 | Gg = GM4+, Gu = GM4- | Gamma4 |
| H | GM5 | Hg = GM5+, Hu = GM5- | Gamma5 |
| E1/2, E7/2, G3/2, I5/2 (double group) | -GM6, -GM7, -GM8, -GM9 | g: +, u: - | (none) |

:::{dropdown} Label rules and error messages
The output names the irreps with their Mulliken symbols, as for the 32 groups;
the character tables add the Bethe notation in brackets. CrystOD writes the
Bethe notation of the two groups as labels GMn in the ISO-IR style; ISO-IR and
the Bilbao tables cover only the crystallographic groups, so these labels are
a convention of CrystOD. They are accepted wherever
an irrep is typed (`--product`, `--jahn-teller`, `--multiplet`):
`--product GM2- GM2- --pg m-3-5` is `--product T1u T1u`, as the Bethe notation of
the 32 crystallographic groups is read
([section 02-13](crystod-group.md#02-13-bethe-notation-for-point-group-irreps---pg)), and the
bracket form `'GM2- [T1u]'` is read as one irrep when its two parts agree. The dictionary, with
the labels of the quasicrystal literature (by dimension, for example
Bachteler and Trebin):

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

:::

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

:::{dropdown} Limits, `crystod-mol`, exactness and timings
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
:::

## 02-23. Pentagonal point groups (`--point-group 5`, `5m`, `52`, `-5m`, `-10m2`)

*Example directory: `example/02-23_pentagonal_point_groups` (testsuite section 02-23)*

`--table --point-group` prints the exact character tables of the seven
pentagonal point groups, those with one fivefold axis and no tenfold rotation
([Point groups](#point-groups)); `--spinor` adds the double group. The other
modes in the table below work on them as on the 32 crystallographic groups;
`--tensor` and `--coset` are in
[section 02-24](#02-24-tensors-and-cosets-of-the-point-groups-with-a-fivefold-axis---tensor---coset).

:::{dropdown} The groups and the modes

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
:::

```{seealso}
**Theory:** [Pentagonal point groups](theory-representations.md#pentagonal-point-groups):
the classes, the exact characters, the double groups, the basis functions and
the Bethe notation.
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

- **Columns**: the classes of D5d with their sizes in parentheses; S10 and
  S10^3 are the rotoreflections by +-36 and +-108 deg.
- **Entries**: exact, never decimals: `tau-1` = 2 cos 72 deg, `-tau` =
  2 cos 144 deg, with tau = (1 + sqrt(5))/2.
- **Rows**: A1, A2 one-dimensional, E1, E2 two-dimensional; the g rows first,
  then the u rows.
- **Brackets**: the Bethe notation GM1+ ... GM4-, a convention of CrystOD
  (dropdown "Bethe notation"); it is also read as input.
- The other six groups have the same kind of table (dropdown "The other six
  tables").

:::{dropdown} Details of the output

* `* Point group *` echoes the symbol as typed: `--pg D5d` and `--pg -52/m`
  print this table under `D5d` and `-52/m`.
* **Columns.** The classes of D5d with their sizes in parentheses: E; C5, the
  rotations by +-72 deg about the fivefold axis; C5^2, by +-144 deg; C2', the
  five twofold axes perpendicular to it; i; S10 = {i C5^2, i C5^-2}, the
  rotoreflections by +-36 deg; S10^3 = {i C5, i C5^-1}, by +-108 deg; sgd, the
  five mirror planes i C2'. S10 and S10^3 are the names that these classes
  carry in the table of m-3-5 (section 02-22-B), of which -5m is a subgroup.
* **Entries.** The characters are exact: `tau-1` = 2 cos 72 deg = 1/tau =
  0.618..., `-tau` = 2 cos 144 deg = -1.618..., and their negatives `1-tau` and
  `tau` on the improper classes of the u rows; never decimals.
* **Rows.** A1 and A2 are the one-dimensional irreps with the character +1 and
  -1 on C2'; E1 and E2 are two-dimensional, E1 with chi(C5) = tau-1 (the irrep
  of (x, y)) and E2 with chi(C5) = -tau; g and u give the sign under i. The g
  rows come first, then the u rows.
* **Bethe notation.** The brackets hold GM1+ ... GM4+ for the g rows and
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
:::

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
double-valued rows ([section 02-33](crystod-group.md#02-33-compatibility-relations-of-double-valued-irreps---correlate---correlate-kpath---spinor)). The generalized elasticity of `--tensor phason-elastic`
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
serve the point groups with a fivefold or tenfold axis
([Point groups](#point-groups)) and print exactly what they print for the 32
crystallographic groups ([section 02-21](crystod-group.md#02-21-property-tensors---tensor),
[section 02-19](crystod-group.md#02-19-coset-decomposition---coset)). For 235 and m-3-5,
`phason-elastic` and `phonon-phason` give the generalized elasticity of an
icosahedral quasicrystal.

:::{dropdown} Setting and the other point groups
The tensors are written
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
:::

| Input | Command | Output |
|---|---|---|
| a point group with a fivefold or tenfold axis | `crystod-group --tensor elastic --point-group m-3-5` | terminal: the blocks of `--tensor`, exact relations |
| 235 or m-3-5 | `crystod-group --tensor phason-elastic --point-group m-3-5` | terminal: the invariant quadratic forms of the phason strain |
| 235 or m-3-5 | `crystod-group --tensor phonon-phason --point-group 235` | terminal: the invariant bilinear form of the phonon and phason strains |
| a group and a subgroup type | `crystod-group --coset --point-group -10m2 --subgroup m` | terminal: the index and the cosets g H |

### 02-24-A. Property tensors

Every KIND of `--tensor` works with `--pg` alone. On the tensors up to rank 4
a fivefold axis acts as an axis of infinite order: 5m has the piezoelectric
form of 6mm.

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

:::{dropdown} Details of the output
Every KIND of `--tensor` works with `--pg` alone: `dielectric`,
`pyroelectric`, `piezoelectric`, `piezoelectric-e`, `elastic`, `compliance`,
`gyration`, `raman` and the Jahn symbols. The blocks are those of the 32
groups; the `* Point group *` block lists the axes exactly, as vectors with tau
for 235 and m-3-5 and by their azimuth in degrees, `(cos 36, sin 36, 0)`, in
the xy plane of a pentagonal group. On the tensors up to rank 4 a fivefold
axis acts as an axis of infinite order (transverse isotropy): the elastic
tensor has the 5 components of 6/mmm, and 5m has the piezoelectric form of 6mm,
52 that of 622 and 5 that of 6.
:::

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

- The `* Point group *` block lists the axes exactly, with tau for 235 and
  m-3-5.
- `* Relations *` gives every dependent component in terms of the
  independent ones.

:::{dropdown} Rank 6, counts of the components and Raman tensors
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
:::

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

`--tensor phason-elastic` and `--tensor phonon-phason` print the invariant
forms of the phason part and of the phonon-phason coupling of the elastic
energy: 2 + 2 + 1 constants together with `--tensor elastic`.

:::{dropdown} Theory: the energy and the number of constants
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
:::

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

- `* Invariant forms *`: a reduced echelon basis of the invariant forms,
  exact in tau; Q1 is the sum of the squares of the nine components.
- The index i of w_ij is in perpendicular space (T2u), whose axes x', y', z'
  are the conjugate of the physical-space setting.

The coupling:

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

:::{dropdown} Other point groups and the error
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
:::

### 02-24-C. Cosets

`--coset --pg G --subgroup H` takes every subgroup type that `--correlate`
serves for G; H is the representative that `--correlate` lists first:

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

- The operations are named by the classes of the table of G, numbered within
  a class in the order of the table.
- When H has several inequivalent orientations, the first is taken and the
  output says so.

:::{dropdown} Details, a long coset and an error
`--coset --pg G --subgroup H` takes every subgroup type that `--correlate`
serves for G (a type that is not a subgroup gets the message of
`--correlate`, with the list of the subgroup types). The operations are named
by the classes of the table of G, numbered within a class in the order of the
table; H is the representative that `--correlate` lists first. m in -10m2 has
two inequivalent orientations (the mirror sgh, m_z, and the five vertical
mirrors, m_y); the first is taken and the output says so:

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
:::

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

`--table --point-group` prints the exact character tables of the five
decagonal point groups, those with a tenfold rotation axis
([Point groups](#point-groups)). Every point-group mode of the pentagonal
point groups (section 02-23) serves them, with the same options and output.

:::{dropdown} The groups and the modes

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
:::

```{seealso}
**Theory:** [Decagonal point groups](theory-representations.md#decagonal-point-groups):
the setting, the names of the improper classes, the characters, the double
groups, the subgroups and the tensors.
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

- **Two parts**: the table of 10/mmm is printed in `proper classes:` and
  `improper classes:` (one piece would be wider than 100 columns).
- **Columns**: the 16 classes of D10h with their sizes; C2' and C2'' are the
  two sets of five in-plane twofold axes, sgv and sgd the vertical mirrors.
- **Entries**: exact, never decimals: `tau` = 2 cos 36 deg, `tau-1` =
  2 cos 72 deg, `1-tau` = 2 cos 108 deg, `-tau` = 2 cos 144 deg.
- **Rows**: A, B one-dimensional, E1 to E4 two-dimensional; g rows first.
  The brackets hold the Bethe notation GM1+ ... GM8- (dropdown "Bethe
  notation").
- The other four groups have the same kind of table (dropdown "The other four
  tables").

:::{dropdown} Details of the output

* `* Point group *` echoes the symbol as typed: `--pg D10h` and
  `--pg 10/m2/m2/m` print this table under `D10h` and `10/m2/m2/m`.
* **Two parts.** In one piece the table of 10/mmm would be wider than 100
  columns, so it is printed in the parts `proper classes:` and
  `improper classes:`, each with the row labels, as the wide double-group
  tables of section 02-14. 10/m is printed in the same two parts; 10, 1022 and
  10mm fit in one piece (dropdown "The other four tables").
* **Columns.** The 16 classes of D10h with their sizes: E; C10, C5, C10^3,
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
* **Entries.** The characters are exact: `tau` = 2 cos 36 deg = 1.618...,
  `tau-1` = 2 cos 72 deg = 0.618..., `1-tau` = 2 cos 108 deg and `-tau` =
  2 cos 144 deg; never decimals.
* **Rows.** A and B are the one-dimensional irreps with the character +1 and
  -1 on C10, the index 1 or 2 the sign on C2' (on sgv in 10mm); E1, E2, E3 and
  E4 are two-dimensional, Ek with the character 2 cos(36 k m deg) on C10^m, so
  E1 is the irrep of (x, y); g and u give the sign under i. The order is A1,
  A2, B1, B2, E1 to E4, the g rows first, then the u rows.
* **Bethe notation.** The brackets hold GM1+ ... GM8+ for the g rows and
  GM1- ... GM8- for the u rows, a convention of CrystOD by the rule of the
  pentagonal point groups (dropdown "Bethe notation"). `--product`,
  `--jahn-teller`, `--multiplet` and `--isotropy` read them as input:
  `--product GM5- GM5- --pg 10/mmm` is `--product E1u E1u`.

The other four groups have the same kind of table; in 10 and 10/m, E1 to E4
are each a pair of complex-conjugate one-dimensional irreps, written as one
row, as in 5, -5 and -10. A run takes about 0.2 s on an Apple M3 Ultra, as
`--table --pg -10m2` does.
:::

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
every point-group mode of `crystod-group` (sections 02-27, 02-29 and 02-37 to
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

The functions of `crystod.group` that serve the decagonal point groups take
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

`--table --point-group` prints the exact character tables of the seven
octagonal and the seven dodecagonal point groups, those with an eightfold or a
twelvefold axis ([Point groups](#point-groups)): the point symmetries of
octagonal and dodecagonal quasicrystals and of molecules and clusters with
such an axis. Each mode of this section is in a dropdown below.

```{seealso}
**Theory:** [Octagonal and dodecagonal point groups](theory-representations.md#octagonal-and-dodecagonal-point-groups):
the setting, the generators, the characters, the double groups and the tensor forms.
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

- `* Point group *` echoes the symbol as typed (`--pg D8h` prints `D8h`).
- **Two parts.** 8/mmm, 12/m and 12/mmm are printed in the parts
  `proper classes:` and `improper classes:`; the other tables in one piece.
- **Columns.** The 14 classes of D8h with their sizes; an improper class is
  named by the operation itself (sgv = i C2', sgd = i C2'').
- **Entries.** Exact: `sqrt(2)` = 2 cos 45 deg, `sqrt(3)` = 2 cos 30 deg,
  never decimals.
- **Rows.** A, B (+1, -1 on C8), E1 to E3 (E1 is (x, y)), g and u; the
  brackets hold the Bethe notation GM1+ ..., also read as irrep input.

:::{dropdown} Details of the output

* `* Point group *` echoes the symbol as typed: `--pg D8h` and
  `--pg 8/m2/m2/m` print this table under `D8h` and `8/m2/m2/m`.
* **Two parts.** In one piece the table of 8/mmm would be wider than 100
  columns, so it is printed in the parts `proper classes:` and
  `improper classes:`, each with the row labels, as the table of 10/mmm.
  12/m and 12/mmm are printed in the same two parts; the other eleven tables,
  8/m included, fit in one piece.
* **Columns.** The 14 classes of D8h with their sizes: E; C8, C4, C8^3, the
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
* **Entries.** The characters are exact: `sqrt(2)` = 2 cos 45 deg =
  1.414... and `-sqrt(2)` = 2 cos 135 deg; never decimals. The dodecagonal
  tables have `sqrt(3)` = 2 cos 30 deg, `-sqrt(3)` and integers.
* **Rows.** A and B are the one-dimensional irreps with the character +1 and
  -1 on C8, the index 1 or 2 the sign on C2' (on sgv in 8mm); E1, E2 and E3
  are two-dimensional, Ek with the character 2 cos(45 k m deg) on C8^m, so E1
  is the irrep of (x, y); g and u give the sign under i. The order is A1, A2,
  B1, B2, E1 to E3, the g rows first, then the u rows. B1g and B2g are +1 on
  sgh = i C2 (C2 = C8^4), where 10/mmm has -1.
* **Bethe notation.** The brackets hold GM1+ ... GM7+ for the g rows and
  GM1- ... GM7- for the u rows, by the rule of the pentagonal and decagonal
  point groups (dropdown "Bethe notation"). `--product`, `--jahn-teller` and
  `--multiplet` read them as input: `--product GM5- GM5- --pg 8/mmm` is
  `--product E1u E1u`.

The other thirteen groups have the same kind of table (dropdowns "The other
tables" and "The groups -8, -82m, -12 and -122m"); 12/mmm has 18 classes
and the rows A1, A2, B1, B2, E1 to E5 with g and u. A run takes about 0.2 s
on an Apple M3 Ultra, as `--table --pg 10/mmm` does.
:::

:::{dropdown} The engine and the modes served

Like the pentagonal and the decagonal point groups of sections 02-23 and
02-25 they are not crystallographic; CrystOD builds them with the same exact
engine and writes every character exactly, with `sqrt(2)` in the octagonal
and `sqrt(3)` in the dodecagonal point groups. The modes take the options
and print the display format of the decagonal point groups: `--table` (with
or without `--spinor`), `--basis` and `--generate-basis` (orders 1 to 15),
`--product`, `--ligand-field` (with `--spinor`, and the J multiplets
`J=15/2`, `f9`), `--jahn-teller`, `--decompose`, `--multiplet` and
`--tensor`, and `--isotropy` (with `--invariants`) gives the isotropy
subgroups of their irreps in the form of the fivefold groups (section
02-29). `--correlate` (with `--spinor`) and `--coset` serve them in the
format of the decagonal point groups, with every subgroup type in every
inequivalent orientation (section 02-35).
:::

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
mode of `crystod-group` (sections 02-27, 02-29 and 02-37 to 02-40). An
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

The functions of `crystod.group` that serve the octagonal and dodecagonal
point groups take the fourteen symbols and their aliases with the same return
shapes (dropdown "From Python" of section 02-25): `get_character_table`
(`"family": "pentagonal"`, the internal family name that these groups share
with the pentagonal and decagonal ones, the characters as floats),
`icosahedral_irreps`,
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

`--table --point-group` prints the exact character tables of 69 more axial
point groups, those with one principal axis of order 7, 9, 11 or 13 to 18,
and `-16`, `-162m`, `-20`, `-202m`, `-24`, `-242m`
([Point groups](#point-groups)). Every point-group mode of `crystod-group` serves
them.

```{seealso}
**Theory:** [Axial point groups with a principal axis of order 7 to 18](theory-representations.md#axial-point-groups-with-a-principal-axis-of-order-7-to-18):
the seven groups of an n-fold axis, the class names, the characters and the symbols ck.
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

- **Columns.** The five classes of D7 with their sizes: C7^m, the rotations
  about the sevenfold axis z; C2', the seven twofold axes in the xy plane.
- **Rows.** A1 and A2 differ in the sign on C2'; Ek (k = 1 to 3) has
  2 cos(2 pi k m / 7) on C7^m; E1 is the irrep of (x, y).
- **Legend.** `c1`, `c2`, `c3` stand for 2 cos(2 pi k / 7); the line under
  the last row defines them and gives their values. The table is exact.
- `* Point group *` prints the Hermann-Mauguin symbol whatever spelling was
  typed (`--pg D7` prints `72`).

:::{dropdown} Details of the output

* **Columns.** The five classes of D7 with their sizes: E; C7, C7^2 and
  C7^3, the rotations by +-360/7, +-2 x 360/7 and +-3 x 360/7 deg about the
  sevenfold axis z (two each); C2', the seven twofold axes in the xy plane, one
  of them along x.
* **Rows.** A1 and A2 are one-dimensional, the index 1 or 2 the sign on C2';
  E1, E2 and E3 are two-dimensional, Ek with the character 2 cos(2 pi k m / 7)
  on C7^m, so E1 is the irrep of (x, y). The Bethe notation in the brackets
  numbers the rows in printed order, as in the pentagonal point groups.
* **Symbols and legend.** The three values 2 cos(2 pi k / 7) have no short
  closed form, so they are printed as `c1`, `c2`, `c3`, and the line under the
  last row gives each symbol with its definition and its value to five
  decimals. The table is exact: `c1 + c2 + c3 = -1`, and the row E2 holds the
  same three numbers as E1 in another order (2 cos(4 pi m / 7) on C7^m).
  Integers and the values that already have a spelling in CrystOD (`tau`,
  `sqrt(2)`, `sqrt(3)`, ...) are written as such.
* `* Point group *` prints the Hermann-Mauguin symbol of the group whatever
  spelling was typed: `--pg D7` prints this table under `72`.

The other 68 groups have the same kind of table (dropdowns below). A run
takes about 0.3 to 0.4 s on an Apple M3 Ultra, as long as
`--table --pg 10/mmm`; the largest table, 18/mmm (order 72, 24 classes),
takes about 10 ms of that time.

Together with the pentagonal, decagonal, octagonal and dodecagonal point
groups of sections 02-23, 02-25 and 02-26 they complete the axial point
groups with a principal axis of order 5, 7 to 18. The tables have the layout
of those sections and are computed exactly; a character without a short
closed form is printed as a symbol `c1`, `c2`, ... that a legend under the
table defines.
:::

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

Every point-group mode of `crystod-group` takes the 69 groups as `--pg`,
`--basis` and `--generate-basis` included (section 02-40:
`crystod-group --basis x y z --pg D8d` gives `B2: [z]` and `E1: [x, y]`).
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

`--isotropy --point-group PG --irrep IR [--invariants]` gives the isotropy
subgroups of one irrep of the fourteen octagonal and dodecagonal point groups
and of the 69 axial point groups with a principal axis of order 7 to 18
([Point groups](#point-groups)): one row per conjugacy class of isotropy
subgroups, with the direction of the order parameter, the subgroup, its order
and its index.

```{seealso}
**Theory:** [Isotropy subgroups and invariants of the axial point groups with a principal axis of order 7 to 18](theory-representations.md#isotropy-subgroups-and-invariants-of-the-axial-point-groups-with-a-principal-axis-of-order-7-to-18-crystod-group---isotropy):
the image C_m' or D_m' of the group, the fixed lines, the directions with a tangent and the invariants.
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

How to read the output:

- `* Point group *` is the canonical symbol (`--pg D7` prints `72`);
  `* Irrep *` the Mulliken name and the dimension of the order parameter.
- **Basis.** The partner functions Re and Im of $w^j z^p$ ($w = x + iy$) of
  the lowest degree; E1 of 72 is the vector $(x, y)$.
- **Rows.** `E1(a,0)`: the vector along x, subgroup `2` (the axis C2' along
  x), index 7; `E1(a,b)`: the general direction, the kernel `1`, index 14.
- **Directions** lie in the plane of the order parameter, not along the x or
  y axis of space; a line without a rational member is written with a tangent.
- **Index** = the number of domains. An irrep of dimension 1 or 2 gives one,
  two or three rows.

:::{dropdown} Details of the output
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

* `* Point group *` is the canonical symbol of the group (`--pg D7` prints
  `72`), and `* Irrep *` the Mulliken name of the irrep, typed as a Mulliken
  name or in Bethe notation, with the dimension of the order parameter.
* **Basis of the order parameter.** With $w = x + iy$ the partner functions
  are $\mathrm{Re}\,(w^j z^p)/k_1$ and $\mathrm{Im}\,(w^j z^p)/k_2$
  ($p = 0$ or 1), each divided by the common factor of its integer
  coefficients, of the lowest degree $j + p$ that carries the irrep; a
  one-dimensional irrep has one of them, the identity irrep the constant `1`.
  They are written as `--generate-basis` writes them for the octagonal and
  dodecagonal point groups (section 02-26). E1 of 72 is the vector
  $(x, y)$ in the xy plane, A2 the component $z$, which the twofold axes
  C2' reverse.
* **Rows.** `E1(a,0)` is the vector along x, whose stabiliser is the
  subgroup `2` = {E, C2'} with the twofold axis C2' along x; the seven C2'
  axes of D7 give seven such directions (`index` 7). `E1(a,b)` is the general
  direction; its subgroup is the kernel of the irrep, here `1`, with
  $|G|/|K| = 14$ domains. For A2, `A2(a)` has the subgroup `7` (C7), the
  rotations about z, and two domains, $\pm a$.
* **Number of rows.** The identity irrep has one row, the group itself, with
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
* **Directions.** `(a,0)`, `(0,a)` and `(a,b)` are directions in the plane of
  the order parameter, with the components on the two printed functions,
  not the x or y axis of space: in -9m (D9d) the basis of E4u carries the
  factor z, and `E4u(0,a)` is the line of the twofold axis C2' along x
  (subgroup `2`), `E4u(a,0)` that of a mirror sgd (subgroup `m`).
* **Equal symbols.** Two rows with the same subgroup symbol (`m` and `m` in
  8mm E1, `mmm` and `mmm` in 16/mmm E2g below) are two different subgroups
  that are not conjugate in G: they hold elements of different classes, as
  the rule of the order of the rows below states (the twofold axes C2' or
  C2'', the planes sgv or sgd).
* **Domains.** The index is the number of domains in the orbit of the
  printed direction. When $m'$ is odd, the directions $a$ and $-a$ of a line
  are not equivalent (no element maps one onto the other), so the index
  $m'$ counts the domains of one sign: E1(a,0) of 72 has index 7, the
  vector along one of the seven axes C2' in one sense, and the seven domains
  of $-a$, the opposite senses, come in addition (14 in all, with the same
  seven subgroups). When
  $m'$ is even, $-a$ is in the orbit and is counted by the index.
* Every row is checked exactly: the character of the printed functions is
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

A run takes about 0.3 s on an Apple M3 Ultra, about as long as
`--isotropy --pg 10/mmm`; the 986 irreps of the 83 groups take about 2 s in
one Python process.
:::

:::{dropdown} Directions written with a tangent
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
:::

:::{dropdown} Two rows of the same index: the order of the rows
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
:::

:::{dropdown} Landau condition and invariants (`--invariants`)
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
:::

:::{dropdown} Pairs, ties and long functions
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
occur in 32 rows of the 95 axial point groups of `--isotropy` (the 83 of this
section, 27 rows, and the twelve pentagonal and decagonal groups of section
[02-12](#02-12-isotropy-subgroups-of-the-point-groups-with-a-fivefold-axis---isotropy),
5 rows): the one-dimensional B rows of C_n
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
:::

:::{dropdown} Groups served, how the program computes, and limits
Here, as in the title, the order n of the principal axis is the order of the
rotation axis of a family of seven groups C_n, S_2n, C_nh, D_n, C_nv, D_nd,
D_nh (dropdown "The 83 point groups"); `-8`, `-82m`, `-12` and `-122m` (S8,
D4d, S12, D6d), whose rotation axes have the order 4 and 6, belong to the
octagonal and dodecagonal point groups. The output has the form of section
02-12: the basis of the order parameter, then one row per conjugacy class of
isotropy subgroups with the direction, the subgroup type, its order and its
index (the number of domains); `--invariants` gives the Landau condition and
the invariant polynomials up to degree 4, or `--degree N` up to 6. The
irreps of these groups have the dimension 1 or 2, so a table has one, two or
three rows. Everything is exact: the module `crystod.axial_isotropy` works
in the model of the character tables of section 02-27 (integers and
fractions of a turn), and a direction that has no rational member is written
with a tangent, `(a,tan(pi/8) a)`.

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
:::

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

## 02-34. Point groups of linear molecules (C\*v, D\*h)

*Example directory: `example/02-34_linear_point_groups` (testsuite section 02-34; not in the pip package)*

`--table --point-group D_infh` and `--table --point-group C_infv` print the
Character Tables of D\*h and C\*v, the two continuous point groups of linear
molecules ([Point groups](#point-groups)). With them every decomposition that
`crystod-mol` prints (section 07-09) can be checked by hand
([02-34-C](#02-34-c-hand-check-the-vibrations-of-co2)).

:::{dropdown} The two groups and the link to `crystod-mol`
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
:::

```{seealso}
**Theory:** [Linear molecules: characters of C-infinity-v and D-infinity-h](theory-representations.md#linear-molecules-characters-of-c-infinity-v-and-d-infinity-h-crystod-mol) —
the classes and irreps of the two groups, the link to |m_l|, the characters
of an l shell and the faithful finite subgroup C18v / D18h.
```

| Input | Command | Output |
|---|---|---|
| D\*h (`D_infh`, `Dinfh` or `"D*h"`) | `crystod-group --table --point-group D_infh` | terminal: the Character Table of D\*h for Lambda = 0 to 3, the legend and three notes |
| C\*v (`C_infv`, `Cinfv` or `"C*v"`) | `crystod-group --table --point-group C_infv` | terminal: the same for C\*v |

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

- **Columns**: the six classes of D\*h, written as in `crystod-mol`; a column
  stands for a family of classes, and its characters are functions of phi.
- **Rows**: `Sigma`, `Pi`, `Delta`, `Phi` have Lambda = 0, 1, 2, 3; `_g` /
  `_u` is the parity under i, `+` / `-` the parity under sgv (Sigma only).
- **Characters**: `ck` = 2cos(k phi) (the legend line).
- **Notes**: the rows with Lambda = 4, 5, ... and the definitions of the
  classes and of the two parities.

:::{dropdown} Details of the output
* **Point group.** `D*h`, the name that `crystod-mol` prints, with the
  spelling that needs no quotes, whatever spelling was typed.
* **Columns.** The six classes of D\*h, written as in the class line of
  `crystod-mol`: E; `2C(phi)`, the rotations by +phi and -phi about the
  molecular axis z, one class for every angle 0 < phi < pi; `(inf)sgv`, the
  infinitely many mirror planes that contain z; i; `2S(phi)`, the
  rotoreflections sgh C(phi) by +phi and -phi; `(inf)C2'`, the twofold axes
  perpendicular to z. A column stands for a whole family of classes, so the
  table has no class sizes; the characters are functions of phi. The mirror
  sgh perpendicular to z is S(0), and the rotation by pi about z is C(pi):
  their characters are the columns `2S(phi)` and `2C(phi)` at phi = 0 and
  phi = pi (i = S(pi) has its own column).
* **Rows.** `Sigma`, `Pi`, `Delta`, `Phi` are the rows with Lambda = 0, 1, 2,
  3, the absolute value of the angular momentum about the axis; `_g` / `_u`
  is the parity under i and `+` / `-` the parity under sgv, which only the
  Sigma rows have ([02-34-A](#02-34-a-the-two-parities-g--u-and----)). The g
  rows come first, then the u rows. There is no Bethe notation for these
  groups and no T: no row has a dimension above 2.
* **Characters and legend.** `c1`, `c2`, `c3` are 2cos(phi), 2cos(2 phi),
  2cos(3 phi) (the legend line), so the row `Pi_u` reads chi(C(phi)) =
  2cos(phi) and chi(S(phi)) = 2cos(phi). The texts are exact for every
  angle; they are the texts of `crystod-mol` (`1+c1`, `c1-1`, ... in its
  reducible representations).
* **Notes.** The table is infinite, and the first note gives the rows with
  Lambda = 4, 5, ... in the order of the columns, `Lambda4_g`: 2, c4, 0, 2,
  c4, 0. The other notes define the classes and the two parities.
:::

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
of the rows of D\*h without the parity g / u.

:::{dropdown} Spellings, quoting in a shell and run time
The six spellings `D*h`, `D_infh`, `Dinfh`, `C*v`, `C_infv` and `Cinfv` are
accepted, in upper or lower case, as the other Schoenflies symbols
(`dinfh` prints the same table); `C_*v`, `Dooh` and other spellings get the
message of an unknown point group. `D*h` and `C*v` must be quoted in a
shell, because `*` is a file-name pattern: zsh stops with
`zsh: no matches found: D*h` before `crystod-group` starts, and bash passes
`D*h` unchanged only when no file of the current directory matches it (a
file `Dish` would be passed instead). `D_infh` and `Dinfh` need no quotes.

A run takes about 0.2 s on an Apple M3 Ultra.
:::

### 02-34-A. The two parities: g / u and + / -

A name such as `Sigma_u+` carries two parities: g / u under the inversion
$i$, and + / - under a vertical mirror $\sigma_v$, which only $\Sigma$
($\Lambda = 0$) has. Every row on $S(\varphi)$ and $C_2'$ follows from
$C_{\infty v}$ with $S(\varphi) = i\,C(\varphi + \pi)$ and $C_2' = i\,\sigma_v$.

:::{dropdown} Derivation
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
:::

### 02-34-B. The reduction formula of a continuous group

With $\chi(C(\varphi)) = a_0 + \sum_{k \ge 1} a_k c_k$, the coefficient of
$c_k$ counts the rows with $\Lambda = k$, the constant term $a_0$ counts the
$\Sigma$ rows, and $\chi(\sigma_v)$ separates $\Sigma^+$ from $\Sigma^-$. For
$D_{\infty h}$ the characters $\chi(i)$ and $\chi(S(\varphi))$ first separate
the g part from the u part.

:::{dropdown} Derivation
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
:::

### 02-34-C. Hand check: the vibrations of CO2

The rule of 02-34-B gives for the displacements of CO2
$\Gamma_{\mathrm{total}} = \Sigma_g^+ + 2\Sigma_u^+ + \Pi_g + 2\Pi_u$ and
$\Gamma_{\mathrm{vib}} = \Sigma_g^+ + \Sigma_u^+ + \Pi_u$, the decompositions
that `crystod-mol --vibration` prints.

:::{dropdown} Hand check step by step, and HCN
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
:::

### 02-34-D. How the program computes

`crystod-mol` decomposes in the finite subgroups $C_{18v}$ and $D_{18h}$,
which give the same decompositions for $\Lambda \le 8$.
`crystod-group --table` builds every printed row from the formulas of
02-34-A and compares it with the row of $D_{18h}$ / $C_{18v}$ before it
prints.

:::{dropdown} How the program computes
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
:::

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

`--correlate --pg G --subgroup H [--spinor]` tells which irreps of a subgroup
H each irrep of G becomes, one column per inequivalent orientation of H, and
`--coset --pg G --subgroup H` gives the cosets g H, for G one of the fourteen
octagonal and dodecagonal point groups ([Point groups](#point-groups)). Uses:

- **Quasicrystals and their approximants**: `--subgroup 4/mmm` of `8/mmm`
  and `--subgroup 6/mmm` of `12/mmm`.
- **Levels in a lowered symmetry**: E2g of D8h becomes B1g + B2g in D4h.
- **Molecules and clusters** of D8h, D4d and D6d
  ([07-07](crystod-mol.md#07-07-molecules-and-clusters-with-a-7--to-18-fold-axis)).

:::{dropdown} Subgroups H, uses and how the program finds them
H is any subgroup type of G: a group of the same
family, or a crystallographic point group (`4/mmm`, `422`, `4mm`, `-42m`,
`mmm`, ... below the octagonal groups; `6/mmm`, `-6m2`, `-3m`, `4/mmm`,
`mmm`, ... below the dodecagonal groups), 166 pairs (G, H) with 220
orientations in all. The output has the blocks and the layout of the
decagonal point groups (section 02-25, dropdown "Correlation to the
subgroups"): one column for every inequivalent orientation of H, with
`--spinor` also the double-valued rows (section 02-33), and with `--coset`
the cosets of the first orientation. The subgroups are found from the
elements of G with exact arithmetic, not read from a stored list. Uses:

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
:::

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

- **`* Subgroup *`**: order and index of H, the number of inequivalent
  orientations, one line per orientation with its label and its conjugates.
- **After `;`**: for a crystallographic H, which elements of G are its
  classes named after axes or planes; the rows B1, B2 (and B3) follow them.
- **Columns**: first the orientations about z, then those with the C2' axes
  or planes sgv of G, then those with C2'' or sgd.
- **Rows**: each row of `--table --pg G` restricted to H and decomposed into
  the rows of the table of H that the note names.

:::{dropdown} Details of the output
* **`* Subgroup *`** gives the order and the index of H and the number of its
  inequivalent orientations in G, then one line per orientation: its label
  ([02-35-A](#02-35-a-orientation-labels)), the number of conjugate
  subgroups, and, for a crystallographic H whose table names its classes
  after axes or planes (C2' and C2'' of 4/mmm, C2x and C2y of mmm, sgvxz and
  sgvyz of mm2), which elements of G these classes are. A line longer than
  100 columns continues after `; ` with four blanks.
* **Columns.** One per orientation: first the orientations made only of
  elements about z, then those with the C2' axes or the planes sgv of G,
  then those with the C2'' axes or the planes sgd. The 4/mmm of the first
  column holds the four C2' axes of 8/mmm (x, y, [110], [1-10]), that of the
  second column the four C2'' axes; they are normal subgroups of index 2 that
  conjugation in 8/mmm does not exchange, so each has one conjugate.
* **Rows.** The rows of `--table --pg G`, each restricted to H and decomposed
  into the rows of H: for a crystallographic H those of phonopy's table of
  H, with B1/B2/B3 fixed by the class statements of `* Subgroup *`; for an
  octagonal or dodecagonal H the rows of `--table --pg H` (the note says
  which). A complex pair of `8`, `-8`, `8/m`, `12`, `-12` and `12/m` is one
  row, as in their tables.
* **Note.** The axes are those of the table of G; the sentence on `(a)`
  appears whenever a label with an azimuth is printed.

The two columns differ only in the B rows: B1g is +1 on C2' and -1 on C2''
(section 02-26), so it is A1g where the twofold axes of 4/mmm are C2' axes
and A2g where they are C2'' axes. A run takes about 0.4 to 0.9 s on an Apple
M3 Ultra.
:::

### 02-35-A. Orientation labels

An orientation is named by the axis of H when that tells the orientations
apart (`8mm (8 || z)`, `mm2 (2 || x)`), and otherwise by the axis and one
element of H in the plane (`4/mmm (4 || z, 2_(22.5))`); a direction in the
plane at an azimuth a is written `(a)`, in degrees from x towards y.

:::{dropdown} Setting, label rules and examples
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
:::

### 02-35-B. Why the rows split: the restriction of 2cos(2 pi k m / n)

On the rotations of H, whose principal axis has the order n' = n / d, the
row E_k of G has the characters of E_{k'} of H with k' = +-k (mod n'); for
k' = n'/2 and k' = 0 it gives B1 + B2 and A1 + A2 (2 B and 2 A when H has no
twofold axes or mirrors in the plane).

:::{dropdown} Derivation and worked examples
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
:::

### 02-35-C. The subgroup types of the fourteen groups

The subgroup types of each of the fourteen groups and their numbers of
conjugate subgroups, one per orientation, are those that `* Subgroup *`
prints; all 70 subgroups of 8/mmm fall into 38 conjugacy classes, and all
124 of 12/mmm into 54.

:::{dropdown} Subgroup types and numbers of conjugates of each group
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
:::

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

- The double-valued rows fold as the single-valued ones: j' = +-j (mod n'),
  so in 8/mmm > 4/mmm E5/2g -> E3/2g and E7/2g -> E1/2g; the two
  orientations give the same columns.

:::{dropdown} Derivation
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
:::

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

- The operations are named by their classes in the table of G and numbered
  inside a class (`C2'#1`); the first coset is H itself.

:::{dropdown} Details of the output
The operations are named by their classes in the table of G and numbered
inside a class (`C2'#1`); the first coset is H itself, here the four C2'
axes, the four planes sgv and the elements about z of 4/mmm, and every other
coset is g H with g its first operation. `--coset --pg 12/mmm --subgroup
4/mmm` has the index 3 (one orientation; H holds two C2' and two C2'' axes),
and `--coset --pg -122m --subgroup 3m` the index 4.
:::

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

`--tensor phason-elastic` and `--tensor phonon-phason` give the generalized
elasticity of a quasicrystal with a quasiperiodic plane xy and a periodic axis
z (phason elastic constants and phonon-phason coupling), for the 26 point
groups of such quasicrystals ([Point groups](#point-groups)).

:::{dropdown} The 26 point groups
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
and the output has the same blocks.
:::

```{seealso}
**Theory:** [Tensors of the point groups with a fivefold axis and the elasticity of quasicrystals](theory-representations.md#tensors-of-the-point-groups-with-a-fivefold-axis-and-the-elasticity-of-quasicrystals);
the rule of perpendicular space is in [02-36-A](#02-36-a-the-energy-and-the-perpendicular-space).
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

- **`w_ij:`, `u_ij:`**: the phason and the phonon strain decomposed into the
  rows of `--table`; **`invariants:`** gives the number of forms.
- **`axes:`**: the rule of perpendicular space (02-36-A).
- **`* Invariant forms *`**: the forms Q1, Q2, ... (of w) or B1, B2, ... (of
  u and w); the energy density is $k_1 Q_1 + k_2 Q_2 + \dots$.

:::{dropdown} Details of the output
* **`* Point group *`** is the block that `--tensor elastic` prints for the
  group: the n-fold axis along z and the in-plane twofold axes and mirrors of
  the setting of `--table`, by their azimuths in degrees.
* **`kind:`** names the family of the quasicrystal, the family word of
  `* Point group *` (pentagonal, decagonal, octagonal or dodecagonal).
* **`w_ij:`, `u_ij:`, `invariants:`** decompose the strains into the rows of
  `--table`: the vector representation $V$ (here `A2u + E1u`), the
  representation $V_\perp$ of perpendicular space (here `E3u`), the phason
  strain $V_\perp \otimes V$ and the phonon strain $[V^2]$, and give how
  often the identity row occurs in the quadratic (or bilinear) form, the
  number of forms.
* **`axes:`** states the rule of perpendicular space (02-36-A); the
  components are $w_{ij} = \partial w_i / \partial x_j$ with $i = 1, 2$ and
  $j = 1, 2, 3$, and the six $u_{ij}$, all treated as independent variables
  ($u_{12}$ is the tensor component, not the engineering shear).
* **`* Invariant forms *`** is a reduced echelon basis over the monomials, Q1,
  Q2, ... (quadratic forms of w) or B1, B2, ... (bilinear forms of u and w),
  with exact rational coefficients; the energy density is
  $k_1 Q_1 + k_2 Q_2 + \dots$ with one free constant per form, and the last
  sentence gives the numbers of the three terms (5, n_K, n_R).

A run takes about 0.5 s on an Apple M3 Ultra.
:::

:::{dropdown} A vanishing term (12/mmm)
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
:::

### 02-36-A. The energy and the perpendicular space

The phason displacement $(w_1, w_2)$ follows the representation $V_\perp$ of
perpendicular space, in which a rotation by $\theta$ about z acts as the
rotation by $m\theta$, with $m = 3$ for the pentagonal, decagonal and
octagonal point groups and $m = 5$ for the dodecagonal ones. The number of
independent constants of each term is the multiplicity of the identity row in
its representation.

:::{dropdown} Derivation and worked example (10/mmm)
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
:::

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

All groups of a Laue class have the same numbers.

:::{dropdown} Why, and the source of the numbers
All groups of a Laue class have the same numbers: the inversion acts as $+1$
on both strains ($u_{ij}$ and $w_{ij}$ are each a product of two odd
factors), so an element g and the element $-g$ act alike. They are the
numbers of Table 2 of C. Hu, R. Wang and D.-H. Ding, *Rep. Prog. Phys.*
**63**, 1-39 (2000), doi:10.1088/0034-4885/63/1/201, for these eight Laue
classes. The program computes the forms from the invariance equations,
exactly, and checks their number against the character sums of 02-36-A.
:::

### 02-36-C. The forms with named constants (the highest Laue classes)

With the constants named as they are usually written ($K_1, K_2, \dots$,
$R_1, \dots$; the numbering differs between authors), the energies of the
highest Laue class of each system are the following combinations of the
printed forms:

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

:::{dropdown} 8/mmm, 12/mmm and -5m, and how the forms were checked
The combinations are exact; checked by solving for the coefficients and by a
rank check, the forms of the literature and the printed forms spanning the
same space.

* **8/mmm** and **12/mmm**:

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

* **-5m**: in the setting of the program (a twofold axis along x, the mirror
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
:::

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
and `--table --spinor` take as `--pg` the 69 axial point groups with a
principal axis of order 7 to 18 ([Point groups](#point-groups)). Every value
is exact; a value without a short closed form is printed with the symbols ck
of the Character Table and their legend
([02-37-A](#02-37-a-the-spelling-of-the-values)).

:::{dropdown} Scope and uses
The output has the blocks
and the layout of the octagonal and dodecagonal point groups (section 02-26)
in every mode: the products with `--symmetric` and `--antisymmetric` and with
double-valued factors (section 02-31), the pseudo-Jahn-Teller form with two
irreps, the shells s to i with and without `--spinor`, the J tokens
(`J=7/2`, `J=4u`) and the configurations l^n (`f3`).
Uses:

* **Selection rules** of molecules of D7h (the tropylium cation C7H7+), D8d
  (a sandwich of two staggered eight-membered rings) and D9h (C9H9-): the
  product of two levels and the dipole vector
  ([02-37-C](#02-37-c-selection-rules-and-level-splitting-in-d7h-d8d-and-d9h)).
* **Level splitting**: the d and f shells, a J multiplet of a rare-earth ion
  and, with `--spinor`, the levels with spin-orbit coupling in the double
  group ([02-37-B](#02-37-b-double-groups---table---spinor)).
* **Hand checks of `crystod-mol`**, which classifies the orbitals of these
  molecules with the same tables and prints the same characters
  ([07-07](crystod-mol.md#07-07-molecules-and-clusters-with-a-7--to-18-fold-axis)).
:::

```{seealso}
**Theory:** [Axial point groups with a principal axis of order 7 to 18](theory-representations.md#axial-point-groups-with-a-principal-axis-of-order-7-to-18);
the double groups are derived in [02-37-B](#02-37-b-double-groups---table---spinor).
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

- **Products.** $E_a \otimes E_b = E_{a+b} \oplus E_{|a-b|}$ in 72, an index
  k above 7/2 read as 7 - k and $E_0$ as $A_1 \oplus A_2$.
- **Squares.** `[E1 x E1]` is the symmetric and `{E1 x E1}` the
  antisymmetric square; the Jahn-Teller active modes of E1 are the
  non-totally-symmetric part of the symmetric square, E2.

:::{dropdown} Details of the output
* **Products.** E1 of D7 is the irrep of (x, y). The row Ek has the
  character $2\cos(2\pi k m / 7)$ on C7^m and 0 on C2', so
  $2\cos a \cdot 2\cos b = 2\cos(a + b) + 2\cos(a - b)$ gives
  $E_a \otimes E_b = E_{a+b} \oplus E_{|a-b|}$, an index k above 7/2 read as
  7 - k and $E_0$ as $A_1 \oplus A_2$ (the two rows that the character 2 on
  every rotation about z splits into on C2'): $E_1 \otimes E_1 = A_1 \oplus
  A_2 \oplus E_2$, $E_1 \otimes E_2 = E_1 \oplus E_3$,
  $E_3 \otimes E_3 = A_1 \oplus A_2 \oplus E_1$ ($E_6$ read as $E_1$).
* **Squares.** The symmetric square $[E_1 \otimes E_1]$, of dimension
  2 x 3 / 2 = 3, holds A1 and E2 (the quadratic forms $x^2 + y^2$ and
  $(x^2 - y^2, xy)$), the antisymmetric square $\{E_1 \otimes E_1\}$ holds A2
  (the rotation about z). The Jahn-Teller active modes of an E1 level are
  the non-totally-symmetric part of the symmetric square, E2.
* The output of every mode is that of the older axial groups: the blocks,
  their titles and the wording of the notes do not depend on the group.
:::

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

:::{dropdown} Hand check: the vector (x, y, z) in 72
The characters $3$, $1 + 2\cos(2\pi m / 7)$ and $-1$ are the traces of the
3 x 3 matrices of the operations, so the vector (x, y, z) is A2 + E1: z is A2
and (x, y) is E1. They are the row `chi(p)` that `crystod-mol` prints for the
C atoms of C7H7+ (D7h), restricted to D7 (example of section 07-07).
:::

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

:::{dropdown} Hand check: the d and f shells in -14m2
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
:::

### 02-37-A. The spelling of the values

A character of one row is written as in `--table` of section 02-27 (an
integer, `tau`, `sqrt(2)`, ..., otherwise `ck` or `-ck` with
$c_k = 2\cos(2\pi k / M)$), and a sum of such values as `crystod-mol` writes
it (`1+c1`, `c1-1`, `3+3c1`). `--decompose --characters` reads every spelling
that `--table`, `--ligand-field` and `crystod-mol` print for the group.

:::{dropdown} The rule in full, decimals and more examples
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
:::

### 02-37-B. Double groups (`--table --spinor`)

`--table --pg PG --spinor` prints the Character Table of section 02-27 and
then `* Double-group Character Table *`:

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

- `...` stands for the blocks `* Point group *` and `* Character Table *` of
  `--table`.
- A column `-X` is X followed by the rotation by $2\pi$; a double-valued row
  $E_j$ has $2\cos j\theta$ on X and $-2\cos j\theta$ on -X.
- A column of twice the size (`C2'(14)`) holds X and -X; every printed
  double-valued row is 0 there.

:::{dropdown} Layout, columns and the values 2 cos j theta
The double-group table is in the layout of the octagonal and
dodecagonal point groups, split by the width rule of section 02-27
(`proper classes:` and `improper classes:`, then blocks of columns; the
S-type groups `-16`, ..., `-362m` in blocks only).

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
:::

:::{dropdown} Why these rows, and the products with the spin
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
:::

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

:::{dropdown} More: D7h, and the d shell and a J multiplet in D8d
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
:::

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
- `--generate-basis` and `--basis x` on 72, -16, D9h, 18/mmm and C17i: 10
  runs with exit status 0, no stderr and the blocks of the mode, and
  `--basis x --pg 72` as a process (`E1: [x, y]`).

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

`--correlate --pg G --subgroup H [--spinor]` tells which irreps of a subgroup
H each irrep of G becomes, one column per inequivalent orientation of H, and
`--coset --pg G --subgroup H` gives the cosets g H, for G one of the 69 axial
point groups with a principal axis of order 7 to 18
([Point groups](#point-groups)). Uses:

- **Lowered symmetry of molecules and rings** (D7h, D8d, D9h): `--subgroup
  7m`, `mm2` or `m` gives the irreps of the lower group
  ([02-38-B](#02-38-b-why-the-rows-split-the-restriction-of-2cos2-pi-k-m--n)).
- **Hand checks of `crystod-mol`**
  ([07-07](crystod-mol.md#07-07-molecules-and-clusters-with-a-7--to-18-fold-axis)).
- **Approximants:** `--subgroup 6/mmm` of `18/mmm` or `--subgroup 4/mmm` of
  `16/mmm`.

:::{dropdown} Subgroups H, uses and how the program finds them
H is any subgroup type of G: one of the 69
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
The Schoenflies aliases are read (`--pg D7h`).

Uses:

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
:::

```{seealso}
**Theory:** [Axial point groups with a principal axis of order 7 to 18](theory-representations.md#axial-point-groups-with-a-principal-axis-of-order-7-to-18):
the characters 2 cos(2 pi k m / n), whose restriction is derived in [02-38-B](#02-38-b-why-the-rows-split-the-restriction-of-2cos2-pi-k-m--n).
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

- **`* Subgroup *`**: order and index of H, the number of inequivalent
  orientations, one line per orientation with its label and its conjugates.
- **After `;`**: which elements of G are in the classes of H with its in-plane
  twofold axes (else mirrors); the rows B1, B2 (and B3) of H follow them.
- **Columns**: first the orientations about z, then those with the C2' axes
  or planes sgv of G, then those with C2'' or sgd.
- **Rows**: each row of `--table --pg G` restricted to H and decomposed into
  the rows of the table of H that the note names.

:::{dropdown} Details of the output
* **`* Subgroup *`** gives the order and the index of H, the number of its
  inequivalent orientations in G and one line per orientation: its label
  ([02-38-A](#02-38-a-orientation-labels)), the number of conjugate
  subgroups and, after `;`, which elements of G are in the classes of H
  that hold its twofold axes off its principal axis (else its mirrors that
  contain that axis); the rows B1, B2 (and B3) of H follow these classes.
  The list is printed for every crystallographic H that has such classes
  (222, mm2, mmm, 32, 3m, -3m, 422, 4mm, -42m, 4/mmm, 622, 6mm, -6m2,
  6/mmm: `mm2 (2 || x): 7 conjugate subgroups; sgvxz = m_z; sgvyz = m_y`),
  and for an axial H (one of the 95 axial groups of sections 02-23, 02-25,
  02-26 and 02-27) only when its two classes of
  in-plane axes (or mirrors) are not the classes of G with the same names
  (`--pg -282m --subgroup 1422`: `C2' = 2_x, 2_(180/7), ...; C2'' = 2_y,
  ...`). It is not printed when the table of an axial H, in the axes of G,
  names these classes as the table of G does (`--pg 14/mmm --subgroup
  1422`: the C2' axes of 1422 are the C2' axes of 14/mmm), nor for an H
  without such classes (1, -1, 2, m, 2/m, the cyclic groups). A line longer
  than 100 columns continues with four blanks.
* **Columns.** One per orientation: first the orientations made only of
  elements about z, then those with the C2' axes or the planes sgv of G,
  then those with the C2'' axes or the planes sgd.
* **Rows.** The rows of `--table --pg G`, each restricted to H and
  decomposed into the rows of H: for one of the 95 axial groups of sections
  02-23, 02-25, 02-26 and 02-27 the rows of `--table --pg H` (the note names
  that table), for a crystallographic H those
  of phonopy's table of H. A complex-conjugate pair of C_n, S_2n and C_nh is
  one row, as in their tables (`--pg 15 --subgroup 5`: `E5 -> 2 A`).
* **Note.** The axes are those of the table of G; the sentence on `(a)`
  appears exactly when an azimuth is printed, in the label of an orientation
  or in a list of classes under `* Subgroup *`, with the clause on fractions
  when one of these azimuths is not a finite decimal.

Here 7m holds the rotations about z of -14m2 and its seven planes sgv: the E
rows keep their index, and A1'' and A2'' exchange the indices 1 and 2
(02-38-B). A run takes about 0.2 to 0.7 s on an Apple M3 Ultra.
:::

### 02-38-A. Orientation labels

An orientation is named by the axis of H when that tells the orientations
apart (`7m (7 || z)`, `mm2 (2 || x)`), and otherwise by the axis and one
element of H in the plane (`8/mmm (8 || z, 2_(11.25))`); a direction in the
plane at an azimuth a is written `(a)`, in degrees from x towards y.

:::{dropdown} Setting, label rules, examples and the number of orientations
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
:::

### 02-38-B. Why the rows split: the restriction of 2cos(2 pi k m / n)

On the rotations of H, whose principal axis has the order n' = n / d, the
row E_k of G has the characters of E_{k'} of H with k' = +-k (mod n'); for
k' = n'/2 and k' = 0 it gives B1 + B2 and A1 + A2 (2 B and 2 A when H has no
twofold axes or mirrors in the plane).

:::{dropdown} Derivation and worked examples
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
:::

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

- The double-valued rows fold as the single-valued ones: j' = +-j (mod n'),
  so in 18/mmm > 6/mmm E7/2g -> E5/2g, E11/2g -> E1/2g, E13/2g -> E1/2g.

:::{dropdown} Derivation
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
:::

### 02-38-D. Cosets (`--coset`)

`--coset --pg G --subgroup H` takes every subgroup type of `--correlate`;
with several orientations H is the first column of `--correlate`. With one
orientation:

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

- The operations are named by their classes in the table of G and numbered
  inside a class (`C2'#4`); the first coset is H itself.

:::{dropdown} Details of the output
With several orientations `* Groups *` says which one H is
(`--coset --pg 16/mmm --subgroup 8/mmm`: `H is 8/mmm
(8 || z, 2_x), the first of the 2 inequivalent orientations of
--correlate`).

The operations are named by their classes in the table of G and numbered
inside a class (`C2'#4`); the first coset is H itself, here the rotations
about z by multiples of 60 deg, the C2' axes 1, 4, 7 and the C2'' axes 2, 5,
8 of 18/mmm and their products with i, and every other coset is g H with g
its first operation. C18#1, the rotation by 20 deg about z, times the
twofold axis at the azimuth phi is the twofold axis at phi + 10 deg, so the
second coset holds C2'' axes where H holds C2' axes, and the reverse. The
index is |G| / |H| = 72 / 24 = 3.
:::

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
unknown point group of `--table`. `--basis` and `--generate-basis` serve the
69 groups (section 02-40; `crystod-group --basis x --pg 72` gives
`E1: [x, y]`).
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
  `--basis x --pg 72`, exit status 0 and its blocks),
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

`--tensor KIND --pg PG` gives the form of a property tensor and
`--multiplet CONFIG --pg PG` the terms of a configuration for the 69 axial
point groups with a principal axis of order 7 to 18
([Point groups](#point-groups)). Every tensor form is that of a cylindrical
limit group
([02-39-A](#02-39-a-why-every-form-is-that-of-a-cylindrical-limit-group)).

:::{dropdown} Kinds, options and uses
`--tensor` takes every
KIND (dielectric, pyroelectric, piezoelectric, piezoelectric-e, elastic,
compliance, gyration, raman) and every Jahn symbol of rank at most 6, as for
the older axial groups (section 02-24); `--multiplet` takes one or several
shells, `--orbital` and `--visualize`. The output has the blocks and the
layout of the octagonal and dodecagonal point groups (section 02-26) in both
modes. Uses:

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
:::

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

- **`* Point group *`**: symbol, order, `axial`, Laue class and nature, then
  the elements, in-plane directions by their azimuth
  ([02-39-B](#02-39-b-the-block--point-group-)).
- **`* Tensor *` to `* Relations *`**: five elastic constants with
  c66 = (c11 - c12)/2, the form of a transversely isotropic medium.

:::{dropdown} Details of the output
* **`* Point group *`** gives the symbol, the Schoenflies symbol, the order,
  the word `axial`, the Laue class and whether the group is
  centrosymmetric, polar or chiral, then the elements: the principal axis
  (`7 || z`), the twofold axes and the normals of the mirror planes, with
  every direction in the xy plane written by its azimuth
  ([02-39-B](#02-39-b-the-block--point-group-)).
* **`* Tensor *` to `* Relations *`** give five elastic constants, c11,
  c12, c13, c33, c44, with c66 = (c11 - c12)/2, the form of a transversely
  isotropic medium. They are byte for byte the blocks of
  `--tensor elastic --pg 1222`, the older group of the same limit type
  (02-39-A).
:::

:::{dropdown} More `--tensor` examples: no piezoelectric tensor in -16, Raman tensors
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
:::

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

:::{dropdown} More `--multiplet` examples, `--orbital f`, `--visualize` and run times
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
:::

### 02-39-A. Why every form is that of a cylindrical limit group

Only the components with azimuthal number m = 0 can be nonzero, since the
ranks are at most 6 and n >= 7, and on them every element acts as the element
of a cylindrical limit group. The form of every tensor is therefore that of
the limit group of this table, and it does not depend on the azimuths of the
axes in the plane:

| groups | limit group | older group with the same blocks |
|---|---|---|
| C_n (`7`, `14`, ...) | $C_\infty$ | `12` |
| C_nh, S_2n (`-14`, `14/m`, `-7`, `-28`, `-16`, ...) | $C_{\infty h}$ | `12/m` |
| D_n (`72`, `1422`, ...) | $D_\infty$ | `1222` |
| C_nv (`7m`, `14mm`, ...) | $C_{\infty v}$ | `12mm` |
| D_nh, D_nd (`-14m2`, `14/mmm`, `-7m`, `-162m`, ...) | $D_{\infty h}$ | `12/mmm` |

:::{dropdown} Derivation, numbers of components and how the form is computed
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
$S_{2n} = \sigma_h C_{2n}$ as $\sigma_h$.

The same holds for 8, 8/m, 822, 8mm, 8/mmm, the decagonal point groups 10,
10/m, 1022, 10mm, 10/mmm and 12, 12/m, 1222, 12mm, 12/mmm (section 02-26),
so for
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
:::

### 02-39-B. The block `* Point group *`

The first line is `PG (Schoenflies), order |G|, axial, Laue class L,
NATURE`; the element lines follow, a direction in the xy plane written by its
azimuth (`(cos 180/7, sin 180/7, 0)` in 72).

:::{dropdown} Details of the block, the Laue classes and an example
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
:::

### 02-39-C. Terms from the exterior powers

The multiplicity of a term ${}^{2S+1}\Gamma$ is that of $\Gamma$ in the sector
$M_S = S$ of $\Lambda^{N_\uparrow} R \otimes \Lambda^{N_\downarrow} R$ minus
that in the sector $M_S = S + 1$, reduced in exact arithmetic. With
`--orbital`, the Coulomb energies are those of the cylindrical limit.

:::{dropdown} Derivation, $(E_1)^2$ in D7 by hand and `--orbital`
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
:::

### 02-39-D. The configuration and the two readings of a token

A token without `^` can have two readings in the groups with rows E10 and
higher next to E1 (`-28`, `-282m`, `-32`, `-322m`, `-36`, `-362m`, `-24`,
`-242m`) and in Bethe notation (`E12` in -36: the row E12 with one electron
or E1 with two). Of several readings, those whose occupation is 0 or larger
than the capacity of the shell are dropped; one reading left is taken, and
several are refused (exit status 1).

:::{dropdown} Token rules and examples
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
:::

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
`icosahedral_degree_decomposition`, serve the 69 groups (section 02-40), and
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
  `phonon-phason`, `--basis x` and `--generate-basis` on each of the 69
  groups (exit status 0, no stderr, their blocks), and the transcripts of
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

`--generate-basis [--order N ...] --pg PG` lists the polynomial functions of
every row, order by order, and `--basis FUNC [FUNC ...] --pg PG` the rows of
given polynomials, for the 69 axial point groups with a principal axis of
order 7 to 18 ([Point groups](#point-groups)). `--order` takes the orders 1
to 19.

:::{dropdown} Output layout, orders and uses
The output has the blocks, titles, indentation and wrapping of the
octagonal and dodecagonal point groups (section 02-26, dropdown "Basis
functions"), with one line more: the legend of the symbols `c1`, `c2`, ...
under `* Reducible characters *`, as under the table of `--table`. `--order`
takes the orders 1 to 19 (the older groups 1 to 15), and `--basis`
polynomials in x, y, z with rational coefficients up to degree 19. Uses:

- **The functions of every row**, order by order: the angular functions of
  the orbitals and of the ligand combinations of molecules and clusters with
  such an axis (D7h, D8d, D9h, ...), and hand checks of the rows that
  `crystod-mol` prints for them (section 07-07).
- **The rows of given functions** (`--basis`): which rows a polynomial and
  its images under the group span, for example a term of a crystal-field or
  Landau expansion written in x, y, z.
:::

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

- **`* Reducible characters *`**: the character of the polynomials of degree
  d on each class, exact (`1+c1`), with the legend of the `ck` below
  ([02-40-C](#02-40-c-the-reducible-characters)).
- **`* Decomposition *`**: the multiplicity of every row that occurs.
- **`* Irreducible representations for basis functions *`**: the functions
  $(x^2+y^2)^b z^c\,\mathrm{Re}/\mathrm{Im}\,(x+iy)^k$ of every row, a
  two-dimensional row as pairs (Re, Im)
  ([02-40-A](#02-40-a-the-functions-and-the-row-of-a-function)).

:::{dropdown} Details of the output
* **`* Point group *`** shows the symbol as it was typed (`--pg C17v` prints
  `C17v`), as the older axial groups do in these two modes and as
  `--product`, `--ligand-field`, `--multiplet` and `--correlate` do for these
  groups; `--table`, `--tensor`, `--isotropy` and `--coset` print the
  canonical symbol. The error messages name the canonical symbol.
* **`* Input basis functions *` and `* Closed basis-function space *`** list
  the monomials of the order and their number, $\binom{d+2}{2}$ (210 at the
  19th order). They do not depend on the group: for the orders 1 to 15 they
  are those of `--pg 12mm`.
* **`* Reducible characters *`** has one line per class of the table of
  `--table`, in its order, with the class label without the number of
  elements. The values are exact, in the spelling of section 02-37
  (`1+c1`, `2+c1+c2`): the character of the polynomials of degree d
  ([02-40-C](#02-40-c-the-reducible-characters)). The legend of the symbols
  that occur follows directly under the block.
* **`* Decomposition *`** gives the multiplicity of every row that occurs,
  in the order of the table. A line longer than 100 columns continues before
  a ` + ` on a line indented by three columns, as for -10m2 at the orders 13
  to 15 (18/mmm at the 19th order below).
* **`* Irreducible representations for basis functions *`** lists the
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
:::

:::{dropdown} More examples: a cyclic group, S16 and the 19th order; run times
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
:::

### 02-40-A. The functions and the row of a function

Every function is $\phi^C$ or $\phi^S$, $(x^2+y^2)^b z^c$ times
$\mathrm{Re}$ or $\mathrm{Im}\, w^k$ with $w = x + iy$, and every operation
of the 69 groups acts on it by a phase or a sign. So every row follows from
k, c and the type C or S:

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

:::{dropdown} Derivation, exact computation and checks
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
the type C or S, by the table above.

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
:::

### 02-40-B. First occurrences and the limit 19

A row appears for the first time at the smallest degree of its functions. The
largest first degree of the 69 groups is $n + 1 = 19$, for A1u of 18/mmm and
A2 of -362m, so 19 is the smallest limit with which every row has a function.

:::{dropdown} Last rows of each family and the rows of degree 16 or higher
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
:::

### 02-40-C. The reducible characters

The character of the polynomials of degree d on g is the complete homogeneous
symmetric polynomial $h_d$ of the eigenvalues of g, written as a sum of the
values $T_m = 2\cos m\theta$ of the Character Table.

:::{dropdown} Derivation and the first A2 function of 7m by hand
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
:::

### 02-40-D. Closed spaces (`--basis`) and rational coefficients

`--basis` reads polynomials in x, y, z with rational coefficients, up to
degree 19, and prints the closed space, the span of the images of the inputs
under the group, resolved into the rows:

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

- **`basis:`**: the reduced row echelon form over the monomials, or the
  functions of the rows when an integer of that form exceeds 1000.
- The characters are the sums of the characters of the rows of the closed
  space.

:::{dropdown} How the closed space is computed, more inputs and limits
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
:::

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
