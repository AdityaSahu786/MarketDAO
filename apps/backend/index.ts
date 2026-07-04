import express from "express";
import cors from "cors";
import { middleware } from "./middleware";
import { prisma } from "db";

const app = express();

app.use(express.json());

app.use(cors());

app.post("/buy", middleware, async (req, res) => {
   const { marketId } = req.body;
   await prisma.$transaction(async tx => {
      await tx.$queryRaw`SELECT * FROM "Market" WHERE id=${marketId} FOR UPDATE;`;
      await new Promise(r => setTimeout(r, 3000))
      tx.market.update({
         data: {
            title: "new title"
         },
         where: {
            id: marketId
         }
      })
   })
   res.json({
      message: "Hi"
   })

   //prisma.market.findFirst();
   // console.log("Reached buy route");
     res.json({
        message: "Hi"
     })
})

app.get("/market", async (req, res) => {
   const marketId = req.query.marketId as string;
   const market = await prisma.market.update({
      data: {
         title: "!3123"
      },
      where: {
          id: marketId
      }
   });

   res.json({
      market
   })
})

app.post("/sell", middleware, (req, res) => {
    
})

app.post("/split", middleware, (req, res) => {  
})

app.post("/merge", middleware, (req, res) => {
    
})

app.get("/positions", middleware, (req, res) => {
    
})

app.get("/balance", middleware,  (req, res) => {
    
})

app.post("/history", middleware, (req, res) => {

})

app.listen(3000);