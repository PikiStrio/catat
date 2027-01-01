CREATE TABLE "debts" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "debts_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"personName" varchar(255) NOT NULL,
	"amount" integer NOT NULL,
	"description" varchar(255),
	"type" varchar(20) NOT NULL,
	"status" varchar(20) DEFAULT 'unpaid' NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL
);
