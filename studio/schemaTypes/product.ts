import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'product',
  title: 'Products',
  type: 'document',
  fields: [
    defineField({name: 'name', title: 'Product name', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'slug', title: 'URL slug', type: 'slug', options: {source: 'name', maxLength: 96}, validation: (Rule) => Rule.required()}),
    defineField({name: 'brand', title: 'Brand name', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({
      name: 'category',
      title: 'Product category',
      type: 'string',
      options: {list: [
        {title: 'Waterproofing Solutions', value: 'Waterproofing Solutions'},
        {title: 'Concrete Admixtures', value: 'Concrete Admixtures'},
        {title: 'Gypsum Products', value: 'Gypsum Products'},
        {title: 'Adhesives & Bonding', value: 'Adhesives & Bonding'},
        {title: 'Paints & Textures', value: 'Paints & Textures'},
        {title: 'Building Materials', value: 'Building Materials'},
        {title: 'Other', value: 'Other'},
      ]},
      validation: (Rule) => Rule.required(),
    }),
    defineField({name: 'mainImage', title: 'Main product photo', type: 'image', options: {hotspot: true}, validation: (Rule) => Rule.required()}),
    defineField({name: 'gallery', title: 'Additional product photos', type: 'array', of: [{type: 'image', options: {hotspot: true}}]}),
    defineField({name: 'description', title: 'Product description', type: 'text', rows: 4}),
    defineField({name: 'technicalSpecifications', title: 'Technical specifications / features', type: 'text', rows: 5}),
    defineField({name: 'applications', title: 'Applications', type: 'text', rows: 4}),
    defineField({name: 'dosage', title: 'Dosage / usage instructions', type: 'text', rows: 3}),
    defineField({name: 'tds', title: 'TDS PDF', type: 'file', options: {accept: 'application/pdf'}}),
    defineField({name: 'packingSize', title: 'Packing size', type: 'string', description: 'Example: 1 kg, 5 kg, 20 kg, 50 kg'}),
    defineField({name: 'isActive', title: 'Show on website', type: 'boolean', initialValue: true, description: 'Turn off to hide this product from the public website.'}),
  ],
  preview: {
    select: {title: 'name', subtitle: 'brand', media: 'mainImage'},
  },
})
