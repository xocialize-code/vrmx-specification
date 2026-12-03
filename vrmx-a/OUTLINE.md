## VRMX-A

VRMX-A is our specification that provides a container for extending basic information for a single base VRM model by using zip to store models, a structured folder setup with a JSON document for each section, and an SQLite DB for the persona and any fields outside of the VRM standard.  VRM models are fitted with a singular configuration and a VRMX-A compliant application allows for customization by creating models off of a common spec.vrm and tracking the delta's between spec and the working vrm model.

The spec.vrm is a gender neutral baseline for measurements.  It ships with apps and with this specification, not inside the VRMX-A.  Today the base is human and that stays our focus, but the specification is open to other humanoids like elves, goblins and orcs.  Each will get a similar base of its own, and every VRMX-A and VRMX-W records its type (species) so the specification can key off of it when it is extended.  Each VRMX-A carries the last configured vrm so any VRM capable app can use it.

A VRMX-A is the blank character: a body, equipment, a voice and a basic persona.  Apps bring the character to life and keep what they add, including memory, internal to the app and linked by the VRMX-A id.

## Animations
Animation sets that can be swappable are stored and made available to apps and consist of vrma compatible animations.  Common animations would be idle, walk, run etc... and there may be multiple sets for different closet and accesory items that are equiped.

## Personality
Details about the model that gives it a personality that contain appropriate items needed for a persona.

## Memory
Memory does not travel with a VRMX-A.  What a model remembers about a person (manually entered user data, short term recent conversations and important historical references from interactions) is too sensitive to move with a file, so it is kept internal to each app and never stored in the VRMX-A.  Apps link their memory to the model by the VRMX-A id, so when a model is selected again in an app its own experiences are restored.

## Closet
Tops, Bottoms, Shoes and other accessories like swords, staffs are stored as VRMX-W items.  Closet items are always VRMX-W, never a bare model.  A VRMX-W is always based on spec.vrm and is never changed by being worn.  Optional fine tune settings for how an item sits on this body are specific to the vrm, so they are stored in the VRMX-A.

Items can have states (a sword held or stowed) and can bring animationSets appropriate to an equipped state.  Items can be grouped into outfits: presets that put a whole group on in one step.  After an outfit is applied, items can still be added and removed without changing the preset.

Changing what a model wears requires an app that follows the fitting implementation, game engines included.  That is the closet protocol (CLOSET.md).


## Appearance
Hair, eyes, head and additionally the  body shape metrics from the diff from spec are stored for utilization for measurments of Closet accessories.

## Voice
Sound files and associated metaData are stored so the avatars voice can be provided via clone by models that support it.  We should also store any origin information for voices that were created by voice design by the model that created it and the prompt that described the clip and the seed used by the model.

### VRM Import
The current web app allows for vrm models to be directly dropped on the viewport and starts the import.  In our new VRMXA Avatar Studio we want to take a more deliberate approach with a dedicated importer UI so we can manage how items come into the system.  

1. We want to make sure that imported items carry their origin licensing into extracted items
2. Body/Head shapes should not be directly imported.  Instead we want to measure the head shape and clone
3. Items internal objects can sometimes be grouped incorrectly and we want a method to clean up a group prior to importing an object
4. We want the ability to classify the item as a top, bottom, hair etc...
5. Many vrm models outfits exist as textures directly on the body and not objects so we may want to use our generative ai to extract an image and create a real object from via trellis or similar.
6. Our editor should be a side by side that allows us to view the original on the left and a focused item on the right.  The orignal item shouldn't be imported until it's been viewed and approved and categorizedin the right side panel.
7. Items should allow for fitting on to the spec.vrm model in the right panel and gizmos for rotate, scale and position should be present with appropriate fine-tune values available in a panel
8. The UI should appear as 4 panels with the left being the import and object grouper the left center panel a preview of the original vrm the right center panel the vrmxa spec preview and fitting panel and the right panel showing fine-tune and import options.

### MCP
We want to enable our tools to be easily utilized with help from agents like claude so lets design a robust set of tools to work with our app as we build it.

