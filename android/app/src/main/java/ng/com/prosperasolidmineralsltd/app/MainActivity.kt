package ng.com.prosperasolidmineralsltd.app

import android.app.Activity
import android.content.ActivityNotFoundException
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.Button
import android.widget.EditText
import android.widget.ScrollView
import android.widget.TextView
import android.widget.Toast

class MainActivity : Activity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        fillList(R.id.services, R.array.service_names, R.array.service_texts)
        fillList(R.id.minerals, R.array.mineral_groups, R.array.mineral_items)

        findViewById<Button>(R.id.enquire).setOnClickListener {
            val contact = findViewById<View>(R.id.contact)
            findViewById<ScrollView>(R.id.scroll).smoothScrollTo(0, contact.top)
        }
        findViewById<Button>(R.id.send).setOnClickListener { sendEnquiry() }
    }

    private fun fillList(listId: Int, titlesId: Int, textsId: Int) {
        val list = findViewById<ViewGroup>(listId)
        val texts = resources.getStringArray(textsId)
        resources.getStringArray(titlesId).forEachIndexed { i, title ->
            val row = LayoutInflater.from(this).inflate(R.layout.item, list, false)
            row.findViewById<TextView>(R.id.title).text = title
            row.findViewById<TextView>(R.id.text).text = texts[i]
            list.addView(row)
        }
    }

    // Opens the phone's email app with the enquiry already written.
    private fun sendEnquiry() {
        val fields = listOf(R.id.name, R.id.reply, R.id.message).map { findViewById<EditText>(it) }
        val empty = fields.firstOrNull { it.text.isBlank() }
        if (empty != null) {
            empty.error = getString(R.string.required)
            empty.requestFocus()
            return
        }
        val (name, reply, message) = fields.map { it.text.toString().trim() }
        val subject = Uri.encode(getString(R.string.email_subject))
        val body = Uri.encode("$message\n\nFrom: $name\nReply to: $reply")
        val email = getString(R.string.email)
        try {
            startActivity(Intent(Intent.ACTION_SENDTO, Uri.parse("mailto:$email?subject=$subject&body=$body")))
        } catch (e: ActivityNotFoundException) {
            Toast.makeText(this, getString(R.string.no_email_app, email), Toast.LENGTH_LONG).show()
        }
    }
}
