import express from "express";
import type { Request, Response } from "express";
import prisma from "./config/prisma.ts";

const router = express.Router();

// Create a new property listing
router.post("/properties", async (req: Request, res: Response) => {
  try {
    const {
      title,
      description,
      monthly_price,
      city,
      barangay,
      contact_phone,
      propertyType,
      images,
      amenities,
      amenitiesOther,
    } = req.body;

    // Save property
    const property = await prisma.properties.create({
      data: {
        title,
        description,
        monthly_price,
        city,
        barangay,
        contact_phone,
        property_type: propertyType,
        // status, owner_id, etc. can be set here if needed
      },
    });

    // Save images (if any)
    if (images && images.length > 0) {
      await Promise.all(
        images.map((image_url: string) =>
          prisma.property_images.create({
            data: { property_id: property.id, image_url },
          }),
        ),
      );
    }

    // Save amenities (checkboxes + other)
    if (amenities && amenities.length > 0) {
      // Fetch all amenities from DB
      const allAmenities = await prisma.amenities.findMany();
      await Promise.all(
        amenities.map((amenityName: string) => {
          const foundAmenity = allAmenities.find((a) => a.name === amenityName);
          if (!foundAmenity) {
            // Optionally, create the amenity if not found
            return prisma.amenities
              .create({ data: { name: amenityName } })
              .then((newAmenity) =>
                prisma.property_amenities.create({
                  data: { property_id: property.id, amenity_id: newAmenity.id },
                }),
              );
          }
          return prisma.property_amenities.create({
            data: { property_id: property.id, amenity_id: foundAmenity.id },
          });
        }),
      );
    }
    // Optionally save amenitiesOther as a note or custom amenity

    res.status(201).json({ message: "Property created", property });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create property" });
  }
});

export default router;
