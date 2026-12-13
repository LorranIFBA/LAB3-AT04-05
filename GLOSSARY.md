# LAB3 - AT04/05

Offline-first product catalog application for registering, browsing, searching, filtering, inspecting, and removing products on mobile devices.

## Language

**Product**:
A cataloged item with a required name, **ProductCategory**, price, and quantity, plus optional description, brand, and **Product Image**.
_Avoid_: Item (when referring to the domain entity in specs), Entry, Goods

**ProductCategory**:
A fixed classification assigned to every **Product** (`Eletrônicos`, `Alimentos`, `Roupas`, `Casa`, `Outros`).
_Avoid_: Tag, Group, Type

**Catalog**:
The main screen where users register a new **Product** and browse the filtered list of existing **Product** records.
_Avoid_: Feed, Dashboard, List page

**Search Query**:
Case-insensitive text matched against a **Product**'s name inside the **Catalog**.
_Avoid_: Keyword filter, Lookup

**Category Filter**:
Active **ProductCategory** selection (or `Todos`) applied simultaneously with the **Search Query** in the **Catalog**.
_Avoid_: Tab, Status filter

**Product Image**:
An optional photograph selected from the device library and stored persistently alongside a **Product** so it remains available across app restarts.
_Avoid_: Attachment, Thumbnail (when referring to the persisted asset itself)
